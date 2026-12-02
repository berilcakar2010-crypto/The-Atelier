import type { Enrichment } from './kit';

const r = String.raw;

/** Philosophy: Units 5–9 (modern movements, core problems, ethics, logic and beyond, reference). */
export const philEnrichB: Record<string, Enrichment> = {
  'phil-u5-5-1': {
    x: ['Dialectic, simplified', 'Hegel’s dialectic is often summarised as thesis, antithesis, synthesis, though he rarely used those words. The core idea is that a position develops through its own tensions into a richer one that preserves and transforms what came before (Aufhebung).'],
    steps: [['For Marx, the economic "base" includes…', 'Means and relations of production.', ['Factories, tools and class relations', 'Law and religion', 'Art and philosophy'], 'Those belong to the superstructure.']],
    qs: [
      { stem: 'A factory worker repeats one tiny task and never sees the finished product. Marx would call this…', skill: 'application', opts: [['Alienation', 'Correct.'], ['Ideology', 'Beliefs that justify power.'], ['Dialectic', 'No.'], ['Utility', 'No.']], sol: 'Alienation from the product and the process of labour.', concept: 'Alienation' },
      { stem: 'An advert suggests that anyone who works hard enough becomes rich, so poverty is personal failure. A Marxist reading would call this…', skill: 'transfer', opts: [['Ideology that hides structural causes of inequality', 'Correct.'], ['Objective economic science', 'Not for Marx.'], ['Alienation', 'Different concept.'], ['Master-slave dialectic', 'No.']], sol: 'Ideology makes existing power relations seem natural.', concept: 'Ideology' },
    ],
  },
  'phil-u5-5-2': {
    x: ['Act and rule utilitarianism', 'Act utilitarians judge each act by its consequences. Rule utilitarians judge acts by rules whose general acceptance would maximise well-being, such as "keep promises". Rule versions avoid some counterintuitive verdicts but risk "rule worship" when breaking a rule would clearly help.'],
    steps: [['"The greatest happiness of the greatest number" is the slogan of…', 'Bentham.', ['Utilitarianism', 'Deontology', 'Virtue ethics'], 'Utilitarianism.']],
    qs: [
      { stem: 'Mill’s harm principle permits society to restrict a person’s liberty only…', skill: 'application', opts: [['To prevent harm to others', 'Correct.'], ['For their own good', 'Mill rejects paternalism.'], ['When most people disapprove', 'No.'], ['Never', 'No.']], sol: 'On Liberty (1859).', concept: 'Harm principle' },
      { stem: 'Should adults be free to do a dangerous sport that risks only their own safety? What would Mill say?', skill: 'transfer', opts: [['Yes: self-regarding risks are their own business', 'Correct.'], ['No: society must protect them', 'Paternalism.'], ['Only if it makes the majority happy', 'Not the harm principle.'], ['Only with a priest’s permission', 'No.']], sol: 'Mill defends liberty over self-regarding actions.', concept: 'Applying the harm principle' },
    ],
  },
  'phil-u5-5-3': {
    x: ['Nietzsche misread', 'Nietzsche’s sister edited his notes after his death to fit German nationalism and antisemitism, which he had despised. Modern scholars use his own published works and notebooks to separate his ideas from that distortion.'],
    steps: [['Kierkegaard’s "leap of faith" means…', 'Beyond reason.', ['Committing to faith without rational proof', 'Proving God by logic', 'Rejecting religion'], 'Faith requires commitment beyond evidence.']],
    qs: [
      { stem: 'Schopenhauer thought art, especially music, offers…', skill: 'application', opts: [['Temporary release from the striving of the will', 'Correct.'], ['Proof of God', 'No.'], ['Political power', 'No.'], ['Nothing of value', 'He valued it highly.']], sol: 'Aesthetic contemplation quiets desire.', concept: 'Schopenhauer on art' },
      { stem: 'Nietzsche traces the word "good" back to its historical uses to question morality. What is this method called?', skill: 'transfer', opts: [['Genealogy', 'Correct.'], ['Phenomenology', 'Husserl.'], ['Dialectic', 'Hegel.'], ['Induction', 'No.']], sol: 'On the Genealogy of Morals (1887).', concept: 'Genealogy' },
    ],
  },
  'phil-u5-5-4': {
    x: ['Beauvoir’s ethics of ambiguity', 'Beauvoir argued that freedom is only meaningful when we also will the freedom of others. Her analysis of how women are made "the Other" in The Second Sex applies existentialist freedom to social and historical situations.'],
    steps: [['"Existence precedes essence" means…', 'No fixed human nature.', ['We first exist, then define ourselves by choices', 'Our nature is fixed at birth', 'God gives each person a purpose'], 'Sartre.']],
    qs: [
      { stem: 'A waiter acts as if he were nothing but a waiter, denying he could choose otherwise. Sartre calls this…', skill: 'application', opts: [['Bad faith', 'Correct.'], ['Authenticity', 'Opposite.'], ['The absurd', 'Camus.'], ['Revolt', 'Camus.']], sol: 'Denying one’s freedom.', concept: 'Bad faith' },
      { stem: 'A student says "I have no choice but to study medicine; my family expects it." How would Sartre respond?', skill: 'transfer', opts: [['You do choose: obeying is also a choice you are responsible for', 'Correct.'], ['Family duty removes choice', 'No.'], ['Choice is an illusion', 'No.'], ['Only God decides', 'No.']], sol: 'We are "condemned to be free".', concept: 'Sartre' },
    ],
  },
  'phil-u5-5-5': {
    x: ['Phenomenology beyond philosophy', 'Phenomenology shaped psychiatry, nursing and design research by asking how things are actually experienced, not only how they are measured. Merleau-Ponty stressed the lived body: we know a staircase through our legs before we think about it.'],
    steps: [['Husserl’s "epoché" means…', 'Bracketing.', ['Setting aside assumptions about whether the world exists to describe experience', 'Doubting everything like Descartes', 'Measuring the brain'], 'Bracketing.']],
    qs: [
      { stem: 'Heidegger says a hammer is "ready-to-hand" until it breaks. What does he mean?', skill: 'application', opts: [['In use, tools disappear into the task; we notice them as objects only when they fail', 'Correct.'], ['Hammers are always conscious', 'No.'], ['Tools are illusions', 'No.'], ['Only broken tools exist', 'No.']], sol: 'Ready-to-hand vs present-at-hand.', concept: 'Heidegger on tools' },
      { stem: 'A designer studies how people actually feel using an app, not just click counts. Which tradition is this closest to?', skill: 'transfer', opts: [['Phenomenology', 'Correct.'], ['Logical positivism', 'Verification.'], ['Utilitarianism', 'No.'], ['Structuralism', 'No.']], sol: 'Describing lived experience.', concept: 'Phenomenology and AI' },
    ],
  },
  'phil-u5-5-6': {
    x: ['Two Wittgensteins', 'In the Tractatus (1921) Wittgenstein saw language as picturing facts. In the Philosophical Investigations (1953) he rejected this: meaning is use within "language games" and forms of life. Few philosophers have so thoroughly criticised their own earlier work.'],
    steps: [['"The present king of France is bald." Russell analysed this as…', 'Theory of descriptions.', ['False, because it claims there is exactly one king of France', 'True', 'Meaningless'], 'There is no such king.']],
    qs: [
      { stem: 'Frege’s distinction: "the morning star" and "the evening star" have different…', skill: 'application', opts: [['Senses but the same reference (Venus)', 'Correct.'], ['References but the same sense', 'Reversed.'], ['Neither', 'No.'], ['Truth values', 'No.']], sol: 'Sense and reference.', concept: 'Theory of descriptions' },
      { stem: 'The verification principle says a statement is meaningful only if it can be verified by experience. What is the classic objection?', skill: 'transfer', opts: [['The principle itself cannot be verified by experience, so it undermines itself', 'Correct.'], ['It is too generous', 'No.'], ['Science cannot be verified', 'Not the classic point.'], ['There is no objection', 'There is.']], sol: 'Self-refutation.', concept: 'Self-refutation' },
    ],
  },
  'phil-u5-5-7': {
    x: ['Truth as what works?', 'James said true ideas are those we can verify and that "work". Critics replied that a belief can be useful but false. Peirce, wary of this, renamed his view "pragmaticism" and defined truth as what inquiry would agree on in the long run.'],
    steps: [['Dewey’s ideal classroom emphasises…', 'Learning by doing.', ['Active problem-solving and experience', 'Memorising texts', 'Silent obedience'], 'Experience and inquiry.']],
    qs: [
      { stem: 'The pragmatic maxim says the meaning of a concept lies in…', skill: 'application', opts: [['Its practical consequences', 'Correct.'], ['Its dictionary definition', 'No.'], ['Its origin', 'No.'], ['A Platonic Form', 'No.']], sol: 'Peirce: consider the practical effects of the object of our conception.', concept: 'Pragmatic maxim' },
      { stem: 'Two people argue whether a squirrel running round a tree trunk "goes round" the man on the other side. How would James resolve it?', skill: 'transfer', opts: [['Clarify what practical difference each meaning of "go round" makes; then the dispute dissolves', 'Correct.'], ['Measure the angles', 'Not the method.'], ['Declare one side correct', 'No.'], ['Leave it unsolvable', 'No.']], sol: 'The pragmatic method.', concept: 'Pragmatic method' },
    ],
  },
  'phil-u5-5-8': {
    x: ['Panopticon', 'Foucault used Bentham’s design for a prison where inmates might always be watched. Because they cannot tell when they are observed, they watch themselves. Foucault saw this self-discipline throughout schools, hospitals and workplaces.'],
    steps: [['Saussure: the link between a word and its meaning is…', 'Why "tree" means tree.', ['Arbitrary, fixed by differences within the language', 'Natural', 'Divine'], 'The sign is arbitrary.']],
    qs: [
      { stem: 'Adorno and Horkheimer’s "culture industry" refers to…', skill: 'application', opts: [['Mass-produced culture that encourages conformity', 'Correct.'], ['Folk art', 'No.'], ['Museums only', 'No.'], ['Free creativity', 'Opposite.']], sol: 'Dialectic of Enlightenment.', concept: 'Culture industry' },
      { stem: 'Employees work harder when they know their screens might be monitored at any time. Which idea explains this?', skill: 'transfer', opts: [['Foucault’s panopticism: possible observation produces self-discipline', 'Correct.'], ['Hegel’s dialectic', 'No.'], ['Mill’s harm principle', 'No.'], ['Kant’s categorical imperative', 'No.']], sol: 'Power works through the internalised gaze.', concept: 'Foucault today' },
    ],
  },
  'phil-u6-6-1': {
    x: ['Is time real?', 'In physics, relativity suggests there is no universal "now". This supports eternalism (past, present and future are equally real, a "block universe"). Presentists reply that only the present exists and our experience of passage is real.'],
    steps: [['The view that only present things exist is…', 'Time.', ['Presentism', 'Eternalism', 'Nominalism'], 'Presentism.']],
    qs: [
      { stem: 'A ship has every plank replaced over time. Is it the same ship? This puzzle is called…', skill: 'application', opts: [['The Ship of Theseus', 'Correct.'], ['Zeno’s paradox', 'No.'], ['The trolley problem', 'No.'], ['Gettier case', 'No.']], sol: 'A puzzle about persistence.', concept: 'Persistence' },
      { stem: 'Many different red things share "redness". A realist about universals says…', skill: 'transfer', opts: [['Redness is a real thing wholly present in each red object', 'Correct.'], ['Only individual red things exist', 'Nominalism.'], ['Nothing is red', 'No.'], ['Redness is only a word', 'Nominalism.']], sol: 'Realists posit universals.', concept: 'Universals' },
    ],
  },
  'phil-u6-6-2': {
    x: ['Libet’s experiment', 'In the 1980s Libet found brain activity ("readiness potential") before people reported deciding to move. Some claimed this disproves free will. Critics note the tasks were trivial, timing reports are unreliable, and later studies suggest the signal may be background noise rather than a hidden decision.'],
    steps: [['Free will and determinism are compatible: this view is…', 'Compatible.', ['Compatibilism', 'Hard determinism', 'Libertarianism'], 'Compatibilism.']],
    qs: [
      { stem: 'A libertarian about free will holds that…', skill: 'application', opts: [['Determinism is false and we have free will', 'Correct.'], ['Determinism is true and we lack free will', 'Hard determinism.'], ['Free will and determinism are compatible', 'Compatibilism.'], ['Politics should be minimal', 'Different sense.']], sol: 'Metaphysical libertarianism.', concept: 'Positions on free will' },
      { stem: 'Jones decides to vote for X. Unknown to him, a neuroscientist would have forced that choice if he had wavered, but never had to. Is Jones responsible?', skill: 'transfer', opts: [['Frankfurt says yes: he acted on his own reasons, though he could not have done otherwise', 'Correct.'], ['No, he had no alternatives', 'That is the principle Frankfurt challenges.'], ['Only the neuroscientist is', 'He did nothing.'], ['Responsibility is impossible', 'No.']], sol: 'Frankfurt cases challenge the principle of alternative possibilities.', concept: 'Frankfurt cases' },
    ],
  },
  'phil-u6-6-3': {
    x: ['Does identity matter?', 'Parfit argued that in puzzle cases (splitting, teleporting) what matters is psychological continuity, not whether "I" survive. He found this liberating: the boundary between himself and others seemed less sharp, and death less frightening.'],
    steps: [['Locke ties personal identity to…', 'Consciousness extending backwards.', ['Memory', 'The same body', 'The same soul'], 'Memory/psychological continuity.']],
    qs: [
      { stem: 'Reid’s brave officer: the general remembers being the officer, the officer remembered being flogged as a boy, but the general does not remember the flogging. What does this show about the memory theory?', skill: 'application', opts: [['It breaks transitivity: the general is and is not the boy', 'Correct.'], ['It is confirmed', 'No.'], ['The body theory fails', 'Not here.'], ['Memory is perfect', 'No.']], sol: 'Identity must be transitive.', concept: 'Brave officer' },
      { stem: 'A patient loses all memories in an accident but has the same body and character. On a strict memory theory, is she the same person?', skill: 'transfer', opts: [['No, which many find counterintuitive', 'Correct.'], ['Yes, on the memory theory', 'Memory is gone.'], ['She never existed', 'No.'], ['Only if her name is the same', 'No.']], sol: 'Cases like this push toward psychological or bodily continuity views.', concept: 'Applying the memory theory' },
    ],
  },
  'phil-u6-6-4': {
    x: ['Virtue epistemology', 'Some philosophers now define knowledge as true belief that is true because of the knower’s intellectual skill, as an archer’s hit counts as skilful only if it hits because of skill, not luck. This aims to solve Gettier cases.'],
    steps: [['"Justified true belief" was challenged by…', '1963, three pages.', ['Gettier', 'Plato', 'Hume'], 'Edmund Gettier.']],
    qs: [
      { stem: 'You look at a stopped clock that happens to show the right time. You believe it is 3:00, which is true and justified. Do you know?', skill: 'application', opts: [['No: a Gettier case, true by luck', 'Correct.'], ['Yes: JTB is satisfied', 'That is the problem.'], ['It is false', 'It is true.'], ['It is not justified', 'Clocks usually work.']], sol: 'Luck undermines knowledge.', concept: 'Gettier problem' },
      { stem: 'In fake-barn county, you see the one real barn among many facades. Reliabilists say you do not know it is a barn. Why?', skill: 'transfer', opts: [['Your process would easily have produced a false belief in that area', 'Correct.'], ['You have no evidence', 'You do.'], ['Barns do not exist', 'No.'], ['Vision is never reliable', 'No.']], sol: 'Knowledge needs a reliable process in the environment.', concept: 'Fake barns' },
    ],
  },
  'phil-u6-6-5': {
    x: ['Trusting testimony', 'Most of what we know (history, geography, science) comes from others. Reductionists say we must check a source’s reliability; anti-reductionists say we are entitled to accept testimony unless we have reason to doubt it. The debate matters for misinformation online.'],
    steps: [['The "brain in a vat" scenario is a modern version of…', 'Descartes.', ['The evil demon', 'The cave', 'The ship of Theseus'], 'Global scepticism.']],
    qs: [
      { stem: 'Which is an example of knowledge by testimony?', skill: 'application', opts: [['Knowing Ankara is the capital of Türkiye from a teacher', 'Correct.'], ['Seeing rain', 'Perception.'], ['Knowing 2 + 2 = 4', 'Reason.'], ['Remembering breakfast', 'Memory.']], sol: 'Testimony is learning from others.', concept: 'Testimony' },
      { stem: 'A viral post cites "experts" without names. Applying the epistemology of testimony, what is the best response?', skill: 'transfer', opts: [['Check the source’s reliability and look for independent confirmation', 'Correct.'], ['Accept it: testimony is always reliable', 'Not without defeaters.'], ['Reject all testimony', 'Unliveable.'], ['Share it first', 'No.']], sol: 'Testimony is defeasible.', concept: 'Scepticism today' },
    ],
  },
  'phil-u6-6-6': {
    x: ['The hard problem', 'Chalmers distinguished "easy" problems (explaining functions such as attention and memory) from the "hard problem": why any physical processing is accompanied by experience at all. Some think it will dissolve as neuroscience advances; others think it reveals a limit of physicalism.'],
    steps: [['Mental states defined by their causal roles, not what they are made of: this view is…', 'Function.', ['Functionalism', 'Identity theory', 'Behaviourism'], 'Functionalism.']],
    qs: [
      { stem: 'Pain could be realised in humans, octopuses and perhaps robots. This argument against identity theory is…', skill: 'application', opts: [['Multiple realisability', 'Correct.'], ['The knowledge argument', 'Mary.'], ['The Chinese room', 'Searle.'], ['Zombie argument', 'Chalmers.']], sol: 'One mental state, many physical bases.', concept: 'Multiple realisability' },
      { stem: 'Mary knows every physical fact about colour but has lived in a black-and-white room. When she first sees red, does she learn something?', skill: 'transfer', opts: [['Jackson says yes, so not all facts are physical facts', 'Correct.'], ['No, she knew everything', 'Physicalist reply, but not Jackson’s point.'], ['She cannot see red', 'She can.'], ['The question is meaningless', 'No.']], sol: 'The knowledge argument.', concept: 'Qualia and AI' },
    ],
  },
  'phil-u6-6-7': {
    x: ['Pascal’s wager', 'Pascal argued that believing in God costs little if God does not exist and gains infinitely if God does, so belief is the rational bet. Critics ask which God to bet on, and whether belief can be chosen like a bet.'],
    steps: [['An argument for God from the existence of the universe needing a cause is…', 'Cause.', ['Cosmological', 'Ontological', 'Teleological'], 'Cosmological.']],
    qs: [
      { stem: 'Anselm’s argument that God, "that than which nothing greater can be conceived", must exist is…', skill: 'application', opts: [['Ontological', 'Correct.'], ['Cosmological', 'No.'], ['Design', 'No.'], ['Moral', 'No.']], sol: 'From the concept of God alone.', concept: 'Ontological argument' },
      { stem: 'A fawn burns slowly in a forest fire no one sees. Why is this used against soul-making theodicy?', skill: 'transfer', opts: [['Its suffering builds no one’s character, so it seems pointless', 'Correct: Rowe’s evidential argument.'], ['Animals do not suffer', 'They do.'], ['Fires are rare', 'Irrelevant.'], ['It proves God exists', 'No.']], sol: 'Gratuitous suffering is evidence against an all-good God.', concept: 'Evidential problem of evil' },
    ],
  },
  'phil-u7-7-1': {
    x: ['Effective altruism', 'Inspired partly by Singer, effective altruism asks how to do the most good with limited resources, using evidence to compare charities. Critics worry it neglects justice, relationships and systemic change.'],
    steps: [['Consequentialism judges acts by…', 'Outcomes.', ['Their consequences', 'Their motives only', 'Rules from God'], 'Consequences.']],
    qs: [
      { stem: 'Singer’s drowning child case argues that…', skill: 'application', opts: [['If we can prevent great harm at small cost, we ought to, even for distant strangers', 'Correct.'], ['Saving children is optional', 'No.'], ['Distance cancels duty', 'He denies this.'], ['Only family counts', 'No.']], sol: 'Famine, Affluence and Morality (1972).', concept: 'Singer' },
      { stem: 'Williams’ Jim is told he can kill one villager to save nineteen. What is Williams’ "integrity objection"?', skill: 'transfer', opts: [['Utilitarianism ignores the moral importance of what I do versus what others do', 'Correct.'], ['Jim should save no one', 'Not the point.'], ['The numbers are wrong', 'No.'], ['Killing is always fine', 'No.']], sol: 'Agents are not mere channels for outcomes.', concept: 'Integrity objection' },
    ],
  },
  'phil-u7-7-2': {
    x: ['The murderer at the door', 'Kant notoriously held that lying is wrong even to a murderer asking where your friend is hiding. Many Kantians argue the categorical imperative can allow refusing to answer or deceiving a wrongdoer, debating how strict Kant’s ethics must be.'],
    steps: [['"Act only on a maxim you could will as a universal law" is…', 'Kant.', ['The first formulation of the categorical imperative', 'A hypothetical imperative', 'The harm principle'], 'Universal law.']],
    qs: [
      { stem: '"If you want to pass, study" is a…', skill: 'application', opts: [['Hypothetical imperative', 'Correct: depends on a goal.'], ['Categorical imperative', 'Unconditional.'], ['Prima facie duty', 'Ross.'], ['Utility principle', 'No.']], sol: 'Conditional on a desire.', concept: 'Imperatives' },
      { stem: 'A company uses dark patterns to trick users into subscriptions. Which Kantian principle does this most clearly violate?', skill: 'transfer', opts: [['Treat people never merely as means', 'Correct.'], ['Maximise utility', 'Not Kantian.'], ['Act from virtue', 'Aristotle.'], ['Follow the law', 'Not the principle.']], sol: 'Deception bypasses rational agency.', concept: 'Formula of humanity' },
    ],
  },
  'phil-u7-7-3': {
    x: ['Situationism', 'Psychology experiments suggest small factors (being in a hurry, finding a coin) strongly affect whether people help. Situationists argue stable character traits are rarer than virtue ethics assumes. Virtue ethicists reply that full virtue is rare, which is why it must be cultivated.'],
    steps: [['The ethics of care emphasises…', 'Gilligan, Noddings.', ['Relationships and responsiveness to needs', 'Universal rules', 'Maximising pleasure'], 'Care.']],
    qs: [
      { stem: 'Virtue ethics asks mainly…', skill: 'application', opts: [['What would a virtuous person do, and what kind of person should I be?', 'Correct.'], ['Which act maximises happiness?', 'Consequentialism.'], ['Which rule applies?', 'Deontology.'], ['What does the law say?', 'No.']], sol: 'Character is central.', concept: 'Virtue ethics' },
      { stem: 'A nurse bends a hospital rule to stay with a frightened patient. Which theory most naturally praises this?', skill: 'transfer', opts: [['Ethics of care', 'Correct.'], ['Strict deontology', 'Rule-breaking.'], ['Egoism', 'No.'], ['Error theory', 'No.']], sol: 'Care responds to particular needs.', concept: 'Ethics of care' },
    ],
  },
  'phil-u7-7-4': {
    x: ['Moral realism and disagreement', 'Anti-realists point to deep moral disagreement across cultures. Realists reply that disagreement also exists in science and history without showing there is no fact; and on core matters (gratuitous cruelty) agreement is wide.'],
    steps: [['"Is euthanasia wrong?" is…', 'Levels.', ['Applied ethics', 'Metaethics', 'Normative theory'], 'A concrete issue.']],
    qs: [
      { stem: '"What does ‘good’ mean, and are moral facts real?" belongs to…', skill: 'application', opts: [['Metaethics', 'Correct.'], ['Applied ethics', 'No.'], ['Normative ethics', 'No.'], ['Aesthetics', 'No.']], sol: 'Metaethics studies the nature of morality.', concept: 'Levels of ethics' },
      { stem: 'If moral relativism were true, what would follow for a reformer who opposed slavery in a slave-owning society?', skill: 'transfer', opts: [['They would be wrong by their society’s standards, which seems absurd', 'Correct: the reformer objection.'], ['They were obviously right by relativism', 'No.'], ['Nothing follows', 'Something does.'], ['Slavery was good everywhere', 'No.']], sol: 'Relativism struggles to explain moral progress.', concept: 'Relativism and reform' },
    ],
  },
  'phil-u7-7-5': {
    x: ['Doing and allowing in medicine', 'Many legal systems allow withdrawing treatment (letting die) but not active euthanasia (killing). Rachels argued the distinction has no moral weight in itself; others defend it by appeal to intention and causation.'],
    steps: [['Singer’s term for unjustified discrimination by species is…', 'Like racism.', ['Speciesism', 'Paternalism', 'Ageism'], 'Speciesism.']],
    qs: [
      { stem: 'Shared grazing land is overgrazed because each herder gains from adding cows. This is…', skill: 'application', opts: [['The tragedy of the commons', 'Correct.'], ['The trolley problem', 'No.'], ['Speciesism', 'No.'], ['Double effect', 'No.']], sol: 'Hardin (1968).', concept: 'Tragedy of the commons' },
      { stem: 'How does the tragedy of the commons apply to climate change?', skill: 'transfer', opts: [['Each country gains from emitting while costs are shared, so cooperation is needed', 'Correct.'], ['It does not apply', 'It does.'], ['Only individuals matter', 'No.'], ['Emissions have no costs', 'No.']], sol: 'Collective action problems need agreements or rules.', concept: 'Tragedy of the commons' },
    ],
  },
  'phil-u7-7-6': {
    x: ['Nozick’s challenge', 'Nozick argued that if holdings were justly acquired and transferred, any resulting distribution is just, even if unequal. His Wilt Chamberlain example asks: if fans freely pay to watch a star, what wrong has been done?'],
    steps: [['Behind Rawls’ "veil of ignorance" you do not know…', 'Your position.', ['Your place in society', 'Basic facts about economics', 'That society exists'], 'Your class, talents, etc.']],
    qs: [
      { stem: 'Freedom from interference by others is…', skill: 'application', opts: [['Negative liberty', 'Correct: Berlin.'], ['Positive liberty', 'Self-mastery.'], ['Equality', 'No.'], ['Utility', 'No.']], sol: 'Isaiah Berlin’s distinction.', concept: 'Negative liberty' },
      { stem: 'Two people have the same income, but one uses a wheelchair in a city without ramps. Which theory best captures the injustice?', skill: 'transfer', opts: [['The capabilities approach (Sen, Nussbaum)', 'Correct: what people can actually do and be.'], ['Pure income equality', 'Misses it.'], ['Libertarianism', 'No.'], ['Hobbes', 'No.']], sol: 'Capabilities look at real freedoms.', concept: 'Capabilities' },
    ],
  },
  'phil-u7-7-7': {
    x: ['Is beauty in the eye of the beholder?', 'Hume argued that taste varies but some judges are better: those with practice, delicacy and freedom from prejudice. Their joint verdict, and works that please across ages, give a "standard of taste" without making beauty an objective property.'],
    steps: [['Aristotle’s "catharsis" is…', 'Tragedy.', ['The release of pity and fear through tragedy', 'An imitation of Forms', 'The sublime'], 'Catharsis.']],
    qs: [
      { stem: 'Plato distrusted art because it is…', skill: 'application', opts: [['An imitation of an imitation, two steps from the Forms', 'Correct.'], ['Too expensive', 'No.'], ['Too logical', 'No.'], ['Always true', 'No.']], sol: 'Republic, Book X.', concept: 'Plato on art' },
      { stem: 'Duchamp exhibited a urinal as "Fountain". Which theory best explains how it can be art?', skill: 'transfer', opts: [['The institutional theory: the art world confers art status', 'Correct.'], ['Mimesis', 'It imitates nothing.'], ['Beauty', 'Not chosen for beauty.'], ['Expression of emotion only', 'Weak fit.']], sol: 'Dickie’s institutional theory.', concept: 'Art theories applied' },
    ],
  },
  'phil-u8-8-1': {
    x: ['Truth tables', r`A conditional $P\to Q$ is false only when $P$ is true and $Q$ is false. Truth tables check validity mechanically: an argument is valid if no row makes all premises true and the conclusion false. Computers use the same logic in circuits and code.`],
    steps: [[r`If $P\to Q$ and $\neg Q$, what follows?`, 'Modus tollens.', [r`$\neg P$`, '$P$', '$Q$'], 'Denying the consequent.']],
    qs: [
      { stem: r`By De Morgan’s law, $\neg(P\land Q)$ is equivalent to…`, skill: 'application', opts: [[r`$\neg P\lor\neg Q$`, 'Correct.'], [r`$\neg P\land\neg Q$`, 'That is ¬(P ∨ Q).'], [r`$P\lor Q$`, 'No.'], [r`$P\to Q$`, 'No.']], sol: 'Not both = at least one is not.', concept: 'De Morgan in code' },
      { stem: 'Rule: "If a card has a vowel on one side, it has an even number on the other." Cards show E, K, 4, 7. Which must you turn over to test the rule?', skill: 'transfer', opts: [['E and 7', 'Correct: P and ¬Q.'], ['E and 4', 'The common error.'], ['Only E', 'Misses 7.'], ['All four', 'Unnecessary.']], sol: 'The Wason selection task: check P and not-Q.', concept: 'Logic and psychology' },
    ],
  },
  'phil-u8-8-2': {
    x: ['Underdetermination', 'Any body of evidence can be explained by more than one theory (Duhem–Quine). When a prediction fails, we can blame the theory or an auxiliary assumption. This makes falsification less clean than Popper hoped.'],
    steps: [['Popper’s criterion for science is…', 'Could it be shown false?', ['Falsifiability', 'Verifiability', 'Popularity'], 'Falsifiability.']],
    qs: [
      { stem: 'Kuhn called a period when scientists solve puzzles within an accepted framework…', skill: 'application', opts: [['Normal science', 'Correct.'], ['Revolution', 'Paradigm shift.'], ['Crisis', 'Before revolution.'], ['Falsification', 'Popper.']], sol: 'Within a paradigm.', concept: 'Kuhn' },
      { stem: 'An astrologer explains every outcome after the fact. What would Popper say?', skill: 'transfer', opts: [['It is not scientific because no outcome could refute it', 'Correct.'], ['It is well confirmed', 'Confirmations are cheap.'], ['It is a paradigm', 'No.'], ['It is falsified', 'It avoids risk.']], sol: 'Unfalsifiable theories are not scientific.', concept: 'Falsifiability' },
    ],
  },
  'phil-u8-8-3': {
    x: ['Speech acts', 'Austin noticed that some sentences do things rather than describe them: "I promise", "I resign", "I name this ship…". These performatives can be "infelicitous" rather than false, for example if the speaker has no authority.'],
    steps: [['"Can you pass the salt?" is a request, not a question about ability. This is explained by…', 'Implicature.', ['Grice’s conversational implicature', 'Frege’s sense', 'Kripke’s rigid designation'], 'Grice.']],
    qs: [
      { stem: 'Kripke argued proper names like "Aristotle" are…', skill: 'application', opts: [['Rigid designators referring to the same person in every possible world', 'Correct.'], ['Short descriptions', 'Russell/Frege.'], ['Meaningless', 'No.'], ['Changeable by context', 'No.']], sol: 'Naming and Necessity (1970).', concept: 'Kripke on names' },
      { stem: 'A reference letter says only "He has good handwriting." What does the reader infer, and why?', skill: 'transfer', opts: [['That he is weak, because the writer flouts the maxim of quantity', 'Correct.'], ['That he is brilliant', 'No.'], ['Nothing', 'Something is implied.'], ['That the writer lied', 'No lie.']], sol: 'Grice’s implicature.', concept: 'Grice' },
    ],
  },
  'phil-u8-8-4': {
    x: ['Alignment as a philosophical problem', 'Building AI that acts on human values requires saying what those values are, how to weigh them, and whose count. Questions from ethics, decision theory and philosophy of mind have become engineering questions.'],
    steps: [['Searle’s Chinese room argues that…', 'Syntax and semantics.', ['Symbol manipulation alone does not give understanding', 'Computers can think', 'Chinese is hard'], 'Syntax is not sufficient for semantics.']],
    qs: [
      { stem: 'Turing proposed replacing "Can machines think?" with…', skill: 'application', opts: [['Whether a machine can pass as human in conversation', 'Correct.'], ['Whether it has a brain', 'No.'], ['Whether it feels pain', 'No.'], ['Whether it can calculate', 'No.']], sol: 'The imitation game.', concept: 'Turing test' },
      { stem: 'The "systems reply" to the Chinese room says…', skill: 'transfer', opts: [['The whole system (person, rules, papers) understands, even if the person does not', 'Correct.'], ['The person secretly understands', 'No.'], ['Understanding is impossible', 'No.'], ['Chinese is not a language', 'No.']], sol: 'Searle answered by having the person memorise the rules.', concept: 'Replies to Searle' },
    ],
  },
  'phil-u8-8-5': {
    x: ['Nāgārjuna and emptiness', 'The Madhyamaka philosopher Nāgārjuna (c. 150 CE) argued that all things are "empty" (śūnyatā) of independent existence: they arise only in dependence on causes, parts and concepts. This middle way avoids both eternalism and nihilism.'],
    steps: [['Mencius held that human nature is…', 'Child at the well.', ['Good, with sprouts of virtue', 'Evil', 'Blank'], 'Xunzi said evil.']],
    qs: [
      { stem: 'The Buddhist doctrine of anattā holds that…', skill: 'application', opts: [['There is no permanent, unchanging self', 'Correct.'], ['The soul is eternal', 'Opposite.'], ['God is the self', 'No.'], ['Only the body exists', 'No.']], sol: 'Non-self.', concept: 'Anattā' },
      { stem: 'The Jain parable of blind men touching an elephant illustrates…', skill: 'transfer', opts: [['Many-sidedness (anekāntavāda): each view grasps part of the truth', 'Correct.'], ['That truth does not exist', 'No.'], ['That elephants are dangerous', 'No.'], ['That one view is complete', 'Opposite.']], sol: 'Partial perspectives.', concept: 'Jain many-sidedness' },
    ],
  },
  'phil-u9-9-1': {
    x: ['Words that changed meaning', '"Cynic" first named a school (Diogenes) that lived simply to follow nature; "stoic" and "epicure" also drifted from their philosophical senses. Using terms in their technical sense avoids confusing the theory with the everyday word.'],
    steps: [['"A priori" means…', 'Before experience.', ['Knowable independently of experience', 'Known by observation', 'False'], 'A priori.']],
    qs: [
      { stem: 'A deductive argument whose conclusion follows necessarily from its premises is…', skill: 'application', opts: [['Valid', 'Correct.'], ['Sound', 'Valid + true premises.'], ['Inductive', 'No.'], ['Cogent', 'Inductive term.']], sol: 'Validity is about form.', concept: 'Lexicon: argument forms' },
      { stem: 'Someone calls a friend "very stoic" for not complaining about pain. How does this differ from Stoicism the philosophy?', skill: 'transfer', opts: [['Stoicism is a whole theory of virtue, reason and nature, not just enduring pain', 'Correct.'], ['They are identical', 'No.'], ['Stoics loved complaining', 'No.'], ['Stoicism is about pleasure', 'Epicurean.']], sol: 'Technical vs everyday senses.', concept: 'Lexicon: technical senses' },
    ],
  },
  'phil-u9-9-2': {
    x: ['The Axial Age', 'Between about 800 and 200 BCE, philosophical traditions arose at nearly the same time in Greece, India, China and Persia: Socrates, the Buddha, Confucius, Laozi. Karl Jaspers called this the Axial Age; historians still debate whether it is one phenomenon.'],
    steps: [['Who lived earliest?', 'Order: Socrates, Aquinas, Kant.', ['Socrates', 'Aquinas', 'Kant'], 'Socrates (5th century BCE).']],
    qs: [
      { stem: 'Which order is correct, earliest first?', skill: 'application', opts: [['Plato, Avicenna, Descartes, Nietzsche', 'Correct.'], ['Avicenna, Plato, Nietzsche, Descartes', 'No.'], ['Descartes, Plato, Avicenna, Nietzsche', 'No.'], ['Nietzsche, Descartes, Avicenna, Plato', 'Reversed.']], sol: '4th c. BCE, 11th c., 17th c., 19th c.', concept: 'Timeline: the great chain' },
      { stem: 'Confucius and Socrates were near contemporaries. What does this suggest for studying philosophy?', skill: 'transfer', opts: [['Philosophy has several independent origins worth comparing', 'Correct.'], ['They must have met', 'No evidence.'], ['Only Greek thought counts', 'No.'], ['Dates do not matter', 'They help comparison.']], sol: 'Comparative history.', concept: 'Timeline: comparative' },
    ],
  },
};
