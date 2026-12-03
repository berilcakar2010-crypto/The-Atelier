import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * History of Philosophy Units 7–8: Enlightenment and German Idealism.
 * Every date and number in a numeric answer is listed and recomputed in
 * docs/verification/history_of_philosophy_check.py.
 */
export const hpD: NoteSpec[] = [
  /* ---------------- Unit 7: Enlightenment ---------------- */
  {
    id: 'hp-u7-7-1',
    title: 'Social contract theory',
    core: r`Social contract theorists ask what would justify political authority, by imagining people in a “state of nature” without government and asking what they would agree to. Thomas Hobbes (1588–1679) and John Locke (1632–1704) gave the classic answers.

**Context.** Hobbes wrote during and after the English Civil War; Locke wrote around the crisis that led to the revolution of 1688–89. Both rejected the divine right of kings as the ground of authority.

**Central question.** Why should anyone obey the state, and what are the limits of its power?

**Key ideas.** Hobbes: in the state of nature, rough equality, scarcity and distrust produce a war of all against all, where life is “solitary, poor, nasty, brutish, and short”; rational people transfer their right to an absolute sovereign who keeps the peace. Locke: the state of nature has a natural law; people have rights to life, liberty and property (acquired by mixing labour with unowned things); they consent to a limited government to protect those rights; a government that violates them may be resisted. The modern prisoner’s dilemma models Hobbes’ problem: each does better by defecting, but all do worse if all defect.

**An argument.** Hobbes: (1) without a common power, each must strike first to be safe; (2) so the state of nature is a state of war, which is worse for everyone than peace; (3) peace requires a power strong enough to enforce agreements; (4) so rational people would authorise a sovereign.

**Primary texts.** Hobbes, *Leviathan*; Locke, *Second Treatise of Government*.

**Objections and debates.** Did anyone actually consent? Hume called the contract a fiction. Feminist critics (Carole Pateman) argue the contract assumed a prior “sexual contract”; Charles Mills argued many versions excluded non-white people.

**Connections.** Rousseau (7.2); the prisoner’s dilemma and game theory; Rawls’ contractualism (12.4).`,
    terms: [
      ['State of nature', 'Human life imagined without political authority.'],
      ['Social contract', 'An agreement that grounds political authority.'],
      ['Sovereign', 'The person or body holding supreme power.'],
      ['Natural rights', 'Rights people have independently of government.'],
      ['Consent', 'Agreement, express or tacit, that legitimises authority.'],
      ['Prisoner’s dilemma', 'A game where individual rationality leads to a worse joint outcome.'],
    ],
    math: [[r`T > R > P > S`, 'Prisoner’s dilemma payoffs: temptation, reward, punishment, sucker.']],
    example: {
      title: 'Two farmers',
      q: 'Two neighbours could each steal the other’s harvest. Stealing while the other does not pays 5; both honest pays 3 each; both steal pays 1 each; being robbed while honest pays 0. What does each do without enforcement?',
      a: 'Whatever the other does, stealing pays more (5 > 3 and 1 > 0), so both steal and get 1 each, though both would prefer 3. Hobbes’ sovereign changes the payoffs by punishing theft.',
    },
    pitfall: ['Hobbes thought people are naturally evil.', 'He thought they are rational and fearful; conflict comes from their situation, not wickedness.'],
    extension: ['Tacit consent', 'Locke said that using a country’s roads is tacit consent. Is that convincing?'],
    checks: [
      { p: r`Hobbes lived 1588–1679. How many years did he live?`, hint: 'Subtract.', num: 91, tol: 0, why: '1679 − 1588 = 91 years.' },
      { p: r`In the farmers’ game, both honest pays 3 each. What is the total payoff to the pair?`, hint: 'Add.', num: 6, tol: 0, why: '3 + 3 = 6 (both stealing gives only 2).' },
    ],
    qs: [
      nq('application', r`Locke’s Two Treatises appeared in 1689. How many years after Hobbes’ death (1679)?`, 10, 0, '1689 − 1679 = 10 years.', 'Chronology'),
      nq('application', r`Rousseau’s Social Contract appeared in 1762. How many years after Locke’s Two Treatises (1689)?`, 73, 0, '1762 − 1689 = 73 years.', 'Chronology'),
      nq('application', r`In the prisoner’s dilemma with T = 5 and R = 3, how much does a player gain by defecting against a cooperator?`, 2, 0, '5 − 3 = 2.', 'Game theory'),
      mc('concept', 'Why does Hobbes think rational people would accept an absolute sovereign?', [
        ['Because only a common power can end the war of all against all', 'Correct.'],
        ['Because God appointed kings', 'He rejects divine right as the ground.'],
        ['Because people are naturally obedient', 'They are not.'],
        ['Because property needs protection only', 'That is Locke’s emphasis.'],
      ], 'Security first.', 'Hobbes'),
      mc('transfer', 'Fishing crews overfish a shared lake because each fears others will take the fish anyway. Which model fits?', [
        ['A prisoner’s dilemma (collective action problem)', 'Correct.'],
        ['The ontological argument', 'About God.'],
        ['The categorical imperative', 'Ethics, not a game model.'],
        ['The general will', 'Rousseau.'],
      ], 'Individual versus collective rationality.', 'Game theory'),
      mc('interpretation', 'Charles Mills argued that many contract theories rested on a “racial contract”. How should a student weigh this?', [
        ['As a serious historical critique of who was counted as a party, which some argue the theory can be revised to answer', 'Correct.'],
        ['As irrelevant to political philosophy', 'It concerns its foundations.'],
        ['As proof that contract theory is worthless', 'Too strong.'],
        ['As a claim about Hobbes only', 'It is broader.'],
      ], 'Critique and revision.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u7-7-2',
    title: 'Rousseau',
    core: r`Jean-Jacques Rousseau (1712–1778) argued that civilisation had corrupted human beings and that legitimate government must express the “general will” of free and equal citizens.

**Context.** Born in Geneva, Rousseau moved to France and wrote prize essays, novels, music and political theory. *The Social Contract* (1762) was banned in Paris and Geneva. His ideas were invoked during the French Revolution, which began eleven years after his death.

**Central question.** How can people live under laws and still be free?

**Key ideas.** Natural human beings are guided by self-love (*amour de soi*) and pity; society introduces *amour-propre*, the craving for others’ esteem, along with inequality and dependence. “Man is born free, and everywhere he is in chains.” The social contract: each gives himself wholly to the community and receives back equal citizenship; the general will aims at the common good and differs from the “will of all”, a sum of private interests. Freedom is obedience to a law one has prescribed for oneself. Education (*Emile*) should follow the child’s natural development.

**An argument.** (1) Force cannot create right, so authority must rest on agreement; (2) an agreement in which each gives all rights to all on equal terms burdens no one more than others; (3) then obeying the general will is obeying oneself as a citizen; (4) so citizens remain free under the law.

**Primary texts.** *Discourse on the Origin of Inequality*; *The Social Contract*; *Emile*.

**Objections and debates.** “Forced to be free” has been read as authoritarian. Wollstonecraft criticised his separate, subordinate education for Sophie (7.4). Condorcet’s jury theorem shows when majority voting tracks the common good.

**Connections.** Hobbes and Locke (7.1); Kant’s autonomy (7.3); democratic theory.`,
    terms: [
      ['General will', 'The will of the people as a body aiming at the common good.'],
      ['Will of all', 'The sum of private wills.'],
      ['Amour-propre', 'Self-love that depends on others’ opinion.'],
      ['Amour de soi', 'Natural self-preservation.'],
      ['Moral freedom', 'Obeying a law one gives oneself.'],
      ['Condorcet jury theorem', 'Majorities of competent voters are more reliable than individuals.'],
    ],
    math: [[r`P_3 = p^3 + 3p^2(1-p)`, 'Probability a majority of 3 independent voters is right.']],
    example: {
      title: 'General will versus will of all',
      q: 'Every resident votes for a tax cut that benefits each of them but ruins the town’s water system. Is this the general will?',
      a: 'For Rousseau, no: it is the will of all, a sum of private interests. The general will asks what is good for the community as a whole, which here includes safe water.',
    },
    pitfall: ['The general will is whatever the majority wants.', 'Majorities can err; the general will aims at the common good, and votes are evidence of it only under good conditions.'],
    extension: ['Forced to be free', 'What could Rousseau mean? Is there a non-authoritarian reading?'],
    checks: [
      { p: r`Rousseau lived 1712–1778. How many years did he live?`, hint: 'Subtract.', num: 66, tol: 0, why: '1778 − 1712 = 66 years.' },
      { p: r`Three independent voters are each right with probability 0.6. What is the probability the majority is right?`, hint: 'p³ + 3p²(1 − p).', num: 0.648, tol: 0.001, why: '0.216 + 3(0.36)(0.4) = 0.216 + 0.432 = 0.648.' },
    ],
    qs: [
      nq('application', r`How old was Rousseau (born 1712) when The Social Contract appeared (1762)?`, 50, 0, '1762 − 1712 = 50.', 'Chronology'),
      nq('application', r`The storming of the Bastille was in 1789. How many years after Rousseau’s death (1778)?`, 11, 0, '1789 − 1778 = 11 years.', 'Chronology'),
      nq('application', r`Five independent voters are each right with probability 0.6. What is the probability the majority is right (three decimals)?`, 0.683, 0.001, 'Sum of P(3), P(4), P(5) = 0.3456 + 0.2592 + 0.07776 = 0.68256.', 'Jury theorem'),
      mc('concept', 'What makes a person free under Rousseau’s social contract?', [
        ['Obeying laws that he, as a citizen, has given himself', 'Correct.'],
        ['Having no laws', 'That is natural freedom, which is lost.'],
        ['Obeying an absolute monarch', 'Hobbes.'],
        ['Owning property', 'Locke’s emphasis.'],
      ], 'Moral freedom as self-legislation.', 'Freedom'),
      mc('transfer', 'A social media user changes opinions to win likes. Which Rousseauian concept fits?', [
        ['Amour-propre', 'Correct.'],
        ['Amour de soi', 'Self-preservation.'],
        ['General will', 'Political.'],
        ['Pity', 'Natural compassion.'],
      ], 'Esteem-seeking self-love.', 'Psychology'),
      mc('interpretation', 'Is Rousseau a democrat or a precursor of totalitarianism?', [
        ['Both readings exist; the text supports popular sovereignty, while phrases like “forced to be free” worry critics', 'Correct.'],
        ['Only a democrat', 'Ignores the worries.'],
        ['Only a totalitarian', 'Ignores his stress on equality and law.'],
        ['He had no political views', 'He wrote The Social Contract.'],
      ], 'Contested legacy.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u7-7-3',
    title: 'Kant’s critical philosophy',
    core: r`Immanuel Kant (1724–1804) said Hume woke him from his “dogmatic slumber”. His critical philosophy asks what reason can know, what we ought to do, and what we may hope.

**Context.** Kant spent his life in Königsberg in Prussia. He accepted Newtonian science but saw that Hume’s critique of causation threatened it, while rationalist metaphysics produced endless disputes.

**Central question.** How is knowledge that is both necessary and about the world (synthetic a priori) possible?

**Key ideas.** The Copernican turn: instead of our knowledge conforming to objects, objects as we experience them conform to the forms of our mind. Space and time are forms of intuition; the twelve categories (in four groups of three, including causality) are concepts of the understanding. We know appearances (phenomena), not things in themselves (noumena). When reason goes beyond experience it falls into antinomies, pairs of opposed arguments (four in all). Ethics: the categorical imperative, “act only on that maxim through which you can at the same time will that it should become a universal law”, and “treat humanity always as an end, never merely as a means”. Autonomy is the source of moral worth.

**An argument.** (1) Experience is ordered by causality; (2) Hume showed causal necessity cannot be learned from experience; (3) so it must be contributed by the mind as a condition of having experience at all; (4) so we know a priori that every event we experience has a cause, though only for appearances.

**Primary texts.** *Critique of Pure Reason*; *Groundwork of the Metaphysics of Morals*; *Critique of Practical Reason*; *What Is Enlightenment?*

**Objections and debates.** Is the thing in itself coherent? Non-Euclidean geometry challenged the claim that spatial knowledge is a priori. Is the categorical imperative too rigid (the lie to the murderer at the door)?

**Connections.** Hume (6.3); German idealism (unit 8); Anselm (5.3), since Kant argued existence is not a real predicate; Rawls (12.4).`,
    terms: [
      ['Synthetic a priori', 'Informative judgements known independently of experience.'],
      ['Copernican turn', 'Objects conform to our cognition, not the reverse.'],
      ['Phenomena / noumena', 'Things as they appear / things in themselves.'],
      ['Categories', 'Pure concepts of the understanding.'],
      ['Categorical imperative', 'The unconditional moral law.'],
      ['Autonomy', 'Self-legislation by reason.'],
    ],
    math: [[r`12 = 4 \times 3`, 'The table of categories: four groups of three.']],
    example: {
      title: 'Universalising a maxim',
      q: 'Test the maxim “I will make a false promise to get money when I need it.”',
      a: 'If everyone did this, promises would no longer be believed, so the maxim could not even be acted on. It contradicts itself when universalised, so it is forbidden.',
    },
    pitfall: ['Kant’s test asks whether the consequences of everyone doing it would be bad.', 'It asks whether the maxim can be willed as a universal law without contradiction, not about bad outcomes.'],
    extension: ['The murderer at the door', 'Kant says you may not lie even to a murderer asking where your friend is. Is there a Kantian way out?'],
    checks: [
      { p: r`Kant lived 1724–1804. How many years did he live?`, hint: 'Subtract.', num: 80, tol: 0, why: '1804 − 1724 = 80 years.' },
      { p: r`Hume died in 1776. How many years before Kant’s death (1804)?`, hint: 'Subtract.', num: 28, tol: 0, why: '1804 − 1776 = 28 years.' },
    ],
    qs: [
      nq('application', r`How many years older was Hume (born 1711) than Kant (born 1724)?`, 13, 0, '1724 − 1711 = 13 years.', 'Chronology'),
      nq('application', r`Kant’s table has four groups of three categories. How many categories?`, 12, 0, '4 × 3 = 12.', 'Categories'),
      nq('application', r`Each of Kant’s four antinomies has a thesis and an antithesis. How many claims in all?`, 8, 0, '4 × 2 = 8.', 'Antinomies'),
      mc('concept', 'What is Kant’s Copernican turn?', [
        ['Objects of experience conform to the mind’s forms, rather than the mind to objects', 'Correct.'],
        ['The earth moves around the sun', 'Astronomy, used as an analogy.'],
        ['All knowledge comes from the senses', 'Empiricism.'],
        ['God guarantees our ideas', 'Descartes.'],
      ], 'The mind shapes experience.', 'Epistemology'),
      mc('transfer', 'A company uses workers as disposable tools with no regard for their wellbeing. Which formulation does this violate most directly?', [
        ['Treat humanity never merely as a means', 'Correct.'],
        ['The principle of utility', 'Mill.'],
        ['The general will', 'Rousseau.'],
        ['The razor', 'Ockham.'],
      ], 'Humanity formula.', 'Ethics'),
      mc('interpretation', 'Kant says one may not lie even to save a friend from a murderer. How do Kantians usually respond?', [
        ['Many accept the case is hard and argue for readings that allow resisting wrongdoers, while others defend Kant’s strict view', 'Correct.'],
        ['They agree it refutes Kant', 'Few do.'],
        ['They deny Kant wrote it', 'He did.'],
        ['They say lying is always required', 'The opposite.'],
      ], 'Hard case, varied responses.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u7-7-4',
    title: 'Mary Wollstonecraft',
    core: r`Mary Wollstonecraft (1759–1797) argued in *A Vindication of the Rights of Woman* (1792) that women are rational beings who must be educated as such, and that the Enlightenment’s ideals of reason and rights apply to them.

**Context.** Wollstonecraft was a teacher, translator and writer in London’s radical circles. She answered Edmund Burke in *A Vindication of the Rights of Men* (1790) and lived in Paris during the Revolution. She died after the birth of her daughter, the future Mary Shelley.

**Central question.** If virtue rests on reason, why are women denied the education that develops it?

**Key ideas.** Virtue has no sex: it is the same for men and women because it springs from reason. Women seem weak and frivolous because they are trained to please; their “artificial” character is the product of education and dependence. Rousseau’s plan for Sophie in *Emile*, educated to please Emile, is her main target. Co-educational national schools. Marriage should be companionship between equals; dependence corrupts both sexes, as hereditary privilege corrupts aristocrats.

**An argument.** (1) Virtue is the exercise of reason; (2) women have reason; (3) so women are capable of virtue in the same sense as men; (4) but they are denied the education that develops reason; (5) so that denial blocks their virtue, harms society and is unjust.

**Primary texts.** *A Vindication of the Rights of Woman*; *A Vindication of the Rights of Men*; *Maria, or the Wrongs of Woman*.

**Objections and debates.** Some readers find her harsh towards women as they were; others see a strategic argument. Did she accept too much of the domestic role? How far did she extend her argument across class and race?

**Connections.** Rousseau (7.2); Olympe de Gouges; Beauvoir (9.3); feminist philosophy (12.2).`,
    terms: [
      ['Vindication', 'A defence or justification.'],
      ['Sexless virtue', 'Virtue as the same for both sexes because it rests on reason.'],
      ['Artificial character', 'Traits produced by education and circumstance, not nature.'],
      ['Companionate marriage', 'Marriage as friendship between equals.'],
      ['Co-education', 'Educating boys and girls together.'],
      ['Dependence', 'Reliance on others that undermines character.'],
    ],
    math: [[r`\text{age} = \text{event year} - \text{birth year}`, 'Age at an event.']],
    example: {
      title: 'Sophie and Emile',
      q: 'Rousseau said a woman’s education should be relative to men, to please and be useful to them. How does Wollstonecraft answer?',
      a: 'If women are rational, their education should aim at their own reason and virtue. An education to please produces the very weakness then used to justify subordination.',
    },
    pitfall: ['Wollstonecraft simply wanted women to be like men.', 'She wanted both sexes to pursue the same human virtues through reason, and criticised many male habits too.'],
    extension: ['Education today', 'Find a modern example of an “artificial” difference produced by upbringing. What would Wollstonecraft say?'],
    checks: [
      { p: r`Wollstonecraft lived 1759–1797. How many years did she live?`, hint: 'Subtract.', num: 38, tol: 0, why: '1797 − 1759 = 38 years.' },
      { p: r`How old was she when the Vindication of the Rights of Woman appeared (1792)?`, hint: 'Subtract.', num: 33, tol: 0, why: '1792 − 1759 = 33.' },
    ],
    qs: [
      nq('application', r`How many years after the storming of the Bastille (1789) did the Vindication appear (1792)?`, 3, 0, '1792 − 1789 = 3 years.', 'Chronology'),
      nq('application', r`How many years after the Vindication (1792) did Wollstonecraft die (1797)?`, 5, 0, '1797 − 1792 = 5 years.', 'Chronology'),
      nq('application', r`Rousseau’s Social Contract appeared in 1762. How many years before the Vindication (1792)?`, 30, 0, '1792 − 1762 = 30 years.', 'Chronology'),
      mc('concept', 'Why does Wollstonecraft say virtue has no sex?', [
        ['Because virtue springs from reason, which women and men share', 'Correct.'],
        ['Because men and women are identical in every way', 'Not her claim.'],
        ['Because virtue is a social convention', 'She grounds it in reason.'],
        ['Because God made virtue arbitrary', 'No.'],
      ], 'Reason grounds virtue.', 'Virtue'),
      mc('transfer', 'A school offers girls only etiquette classes and boys science. Which argument of Wollstonecraft applies?', [
        ['Denying rational education produces the weakness later blamed on women', 'Correct.'],
        ['The general will', 'Rousseau.'],
        ['The categorical imperative', 'Kant.'],
        ['The state of nature', 'Hobbes.'],
      ], 'Artificial character.', 'Education'),
      mc('interpretation', 'Some read Wollstonecraft as harsh on women of her time. What is a fair reading?', [
        ['Her criticism targets the education that formed them, and is part of an argument for change', 'Correct.'],
        ['She despised women', 'She argued for their rights.'],
        ['She had no criticism of men', 'She criticised soldiers and aristocrats.'],
        ['She opposed education', 'The reverse.'],
      ], 'Critique of formation, not nature.', 'Interpretation', 3),
    ],
  },

  /* ---------------- Unit 8: German Idealism ---------------- */
  {
    id: 'hp-u8-8-1',
    title: 'Fichte and Schelling',
    core: r`Johann Gottlieb Fichte (1762–1814) and Friedrich Wilhelm Joseph Schelling (1775–1854) tried to complete Kant by deriving the whole system of knowledge from a single principle, abolishing the unknowable thing in itself.

**Context.** Kant’s philosophy dominated German universities in the 1790s, and the French Revolution made freedom the burning question. Fichte taught at Jena until accused of atheism; the young Schelling joined him there, where Hegel and the Romantic poets also gathered.

**Central question.** Can philosophy begin from freedom and self-consciousness and explain both the knowing subject and the known world?

**Key ideas.** Fichte: the I “posits itself”; it also posits a not-I that limits it; their interaction generates experience. The movement of positing, counter-positing and limiting later became the textbook triad thesis–antithesis–synthesis. Recognition: I become a free self only when another free being summons me. Schelling: nature is “visible spirit” and spirit “invisible nature”; nature philosophy shows nature striving towards consciousness; art unites conscious and unconscious production and is the organ of philosophy; the absolute is the identity of subject and object.

**An argument.** Fichte: (1) every act of consciousness involves the I’s awareness of itself; (2) this self-awareness cannot be derived from anything else without regress; (3) so it is the first principle; (4) everything else must be derived as conditions of the I’s activity.

**Primary texts.** Fichte, *Foundations of the Entire Science of Knowledge*; *Foundations of Natural Right*; *Addresses to the German Nation*. Schelling, *Ideas for a Philosophy of Nature*; *System of Transcendental Idealism*.

**Objections and debates.** Is Fichte’s I a person or a structure? Does Schelling’s identity become, in Hegel’s phrase, “the night in which all cows are black”?

**Connections.** Kant (7.3); Hegel (8.2); Romanticism; recognition theory in social philosophy.`,
    terms: [
      ['The I (das Ich)', 'Self-positing consciousness, Fichte’s first principle.'],
      ['Not-I', 'What the I posits as limiting it.'],
      ['Recognition', 'Being acknowledged as free by another.'],
      ['Nature philosophy', 'Schelling’s view of nature as developing towards spirit.'],
      ['Identity philosophy', 'The absolute as identity of subject and object.'],
      ['Absolute', 'The unconditioned whole.'],
    ],
    math: [[r`\text{span} = \text{later year} - \text{earlier year}`, 'Years between two events.']],
    example: {
      title: 'The summons',
      q: 'Fichte argues that a child becomes aware of itself as free only when addressed by others. What follows for rights?',
      a: 'Self-consciousness is social, so free beings must recognise each other’s spheres of freedom. That mutual recognition is the basis of right and law.',
    },
    pitfall: ['Hegel invented thesis–antithesis–synthesis.', 'The triad is closer to Fichte’s language; Hegel rarely used it.'],
    extension: ['Visible spirit', 'What could it mean for nature to be “visible spirit”? Give an example from biology Schelling might use.'],
    checks: [
      { p: r`Fichte lived 1762–1814. How many years did he live?`, hint: 'Subtract.', num: 52, tol: 0, why: '1814 − 1762 = 52 years.' },
      { p: r`Schelling lived 1775–1854. How many years did he live?`, hint: 'Subtract.', num: 79, tol: 0, why: '1854 − 1775 = 79 years.' },
    ],
    qs: [
      nq('application', r`How many years older was Fichte (born 1762) than Schelling (born 1775)?`, 13, 0, '1775 − 1762 = 13 years.', 'Chronology'),
      nq('application', r`How many years younger was Fichte (born 1762) than Kant (born 1724)?`, 38, 0, '1762 − 1724 = 38 years.', 'Chronology'),
      nq('application', r`How many years did Schelling (died 1854) outlive Fichte (died 1814)?`, 40, 0, '1854 − 1814 = 40 years.', 'Chronology'),
      mc('concept', 'What did Fichte and Schelling want to remove from Kant’s system?', [
        ['The unknowable thing in itself', 'Correct.'],
        ['The categorical imperative', 'They kept freedom central.'],
        ['Space and time', 'Not their target.'],
        ['Freedom', 'Freedom is their starting point.'],
      ], 'Overcoming the thing in itself.', 'Idealism'),
      mc('transfer', 'A psychologist argues that infants develop a sense of self through being responded to by caregivers. Which idea does this echo?', [
        ['Fichte’s summons and recognition', 'Correct.'],
        ['Schelling’s nature philosophy', 'About nature.'],
        ['Kant’s antinomies', 'About reason’s limits.'],
        ['Hobbes’ state of nature', 'Political.'],
      ], 'Social self-consciousness.', 'Recognition'),
      mc('interpretation', 'Hegel mocked an absolute in which all differences vanish as “the night in which all cows are black”. What is a balanced view?', [
        ['It pinpoints a real risk in identity philosophy, though Schelling’s later work tried to address difference', 'Correct.'],
        ['It refuted Schelling forever', 'Schelling kept developing.'],
        ['It was a compliment', 'It was a criticism.'],
        ['It concerns Fichte only', 'It targets Schelling.'],
      ], 'Fair critique, ongoing response.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u8-8-2',
    title: 'Hegel',
    core: r`Georg Wilhelm Friedrich Hegel (1770–1831) saw reality as spirit coming to know itself through history. His dialectic shows how ideas and institutions develop through their own contradictions.

**Context.** Hegel was born in Stuttgart, studied with Schelling and the poet Hölderlin at Tübingen, watched the French Revolution and Napoleon, and became the leading philosopher in Berlin.

**Central question.** How can philosophy grasp the whole of reality, including its history, as rational?

**Key ideas.** Dialectic: a position, thought through, reveals its own limits and passes into its opposite; the result “sublates” (*aufheben*: cancels, preserves and lifts up) both. The master–slave dialectic: two consciousnesses struggle for recognition; the master wins but depends on a slave whose work transforms the world and so gains a deeper freedom. Spirit (*Geist*) is the self-developing life of a community. History is the progress of the consciousness of freedom. Ethical life (*Sittlichkeit*): freedom is realised in family, civil society and the state. “What is rational is actual, and what is actual is rational.”

**An argument.** The master–slave: (1) self-consciousness needs recognition from another; (2) in a struggle, one submits and becomes slave; (3) the master’s recognition is hollow, because it comes from someone he does not recognise; (4) the slave, through disciplined work, sees himself in the world he shapes; (5) so the path to freedom runs through labour and mutual recognition.

**Primary texts.** *Phenomenology of Spirit*; *Science of Logic*; *Elements of the Philosophy of Right*; *Lectures on the Philosophy of History*.

**Objections and debates.** Right Hegelians read him as justifying the Prussian state; Left Hegelians (Marx among them) took his dialectic in a revolutionary direction. Kierkegaard objected that the system forgets the existing individual. His remarks on Africa in the history lectures are now widely criticised as Eurocentric.

**Connections.** Fichte (8.1); Marx (8.4); Kierkegaard (9.1); Beauvoir and Fanon use the master–slave dialectic (9.3, 12.3).`,
    terms: [
      ['Dialectic', 'Development through internal contradiction and resolution.'],
      ['Aufheben (sublation)', 'To cancel, preserve and raise to a higher level.'],
      ['Geist (spirit)', 'The self-developing life of mind and community.'],
      ['Master–slave dialectic', 'The struggle for recognition and its reversal.'],
      ['Sittlichkeit', 'Ethical life embodied in institutions.'],
      ['Absolute knowing', 'Spirit’s full comprehension of itself.'],
    ],
    math: [[r`\text{age} = \text{event year} - \text{birth year}`, 'Age at an event.']],
    example: {
      title: 'Sublation',
      q: 'A child learns that “being good” means obeying rules, then discovers rules can conflict, and finally learns to judge which rule serves its purpose. How is this dialectical?',
      a: 'The first view generates its own problem (conflict), which pushes beyond it; the final view keeps the rules but understands them through their purposes. The earlier stage is cancelled, preserved and raised.',
    },
    pitfall: ['Hegel’s method is thesis–antithesis–synthesis.', 'He rarely used that formula; his dialectic follows the specific internal tensions of each concept.'],
    extension: ['Master and slave today', 'Apply the master–slave dialectic to a workplace or colonial relation. What does it reveal?'],
    checks: [
      { p: r`Hegel lived 1770–1831. How many years did he live?`, hint: 'Subtract.', num: 61, tol: 0, why: '1831 − 1770 = 61 years.' },
      { p: r`Kant died in 1804. How many years before Hegel’s death (1831)?`, hint: 'Subtract.', num: 27, tol: 0, why: '1831 − 1804 = 27 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Hegel (born 1770) than Fichte (born 1762)?`, 8, 0, '1770 − 1762 = 8 years.', 'Chronology'),
      nq('application', r`How many years older was Hegel (born 1770) than Schelling (born 1775)?`, 5, 0, '1775 − 1770 = 5 years.', 'Chronology'),
      nq('application', r`How old was Hegel (born 1770) at the storming of the Bastille (1789)?`, 19, 0, '1789 − 1770 = 19.', 'Chronology'),
      mc('concept', 'What happens in Hegel’s master–slave dialectic?', [
        ['The master’s victory proves hollow, while the slave gains self-consciousness through work', 'Correct.'],
        ['The master and slave sign a contract', 'Hobbes.'],
        ['The slave becomes a master by force', 'Not the point.'],
        ['Both remain unchanged', 'The relation transforms.'],
      ], 'Reversal through labour.', 'Recognition'),
      mc('transfer', 'A historian describes a reform movement whose success created new problems that led to a more balanced settlement. Which concept fits?', [
        ['Dialectical development', 'Correct.'],
        ['Ockham’s razor', 'Parsimony.'],
        ['The categorical imperative', 'Ethics.'],
        ['Constant conjunction', 'Hume on causation.'],
      ], 'Development through contradiction.', 'Dialectic'),
      mc('interpretation', 'Was Hegel a conservative defender of the Prussian state?', [
        ['His followers split on this; his texts support both reformist and conservative readings', 'Correct.'],
        ['Yes, without qualification', 'Ignores Left Hegelians.'],
        ['No, he was a revolutionary', 'Too strong.'],
        ['He never wrote about the state', 'Philosophy of Right does.'],
      ], 'Contested politics.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u8-8-3',
    title: 'Schopenhauer',
    core: r`Arthur Schopenhauer (1788–1860) accepted Kant’s distinction between appearance and thing in itself, and identified the thing in itself as a blind, striving will. He was one of the first Western philosophers to engage seriously with Indian thought.

**Context.** Son of a Danzig merchant, Schopenhauer lectured in Berlin at the same hour as Hegel, whom he despised, and drew almost no students. His fame came only late in life.

**Central question.** What is the inner nature of the world, and how can suffering be overcome?

**Key ideas.** The world is my representation, ordered by space, time and causality. Through my body I know the world from inside as will: endless striving without final purpose. Life swings like a pendulum between the pain of unsatisfied desire and boredom when desire is satisfied. Relief comes through aesthetic contemplation (especially music, which expresses the will directly), compassion (recognising the same will in all beings) and, finally, denial of the will in asceticism. He compared these ideas with the Upanishads and Buddhism.

**An argument.** (1) I experience my body in two ways: as an object among objects and, from inside, as willing; (2) the inner side is the only access I have to what something is in itself; (3) by analogy, the inner nature of all things is will; (4) since will is endless striving, life is essentially suffering.

**Primary texts.** *The World as Will and Representation*; *On the Basis of Morality*; *Parerga and Paralipomena*.

**Objections and debates.** Is pessimism a conclusion or a temperament? Is the step from my body to all things justified? Did he understand Buddhism and Vedānta accurately with the translations then available?

**Connections.** Kant (7.3); Vedānta and Buddhism (2.2, 2.5); Nietzsche (9.2); Freud’s unconscious.`,
    terms: [
      ['Will', 'Blind, purposeless striving: the thing in itself.'],
      ['Representation', 'The world as it appears to a subject.'],
      ['Pessimism', 'The view that suffering outweighs satisfaction.'],
      ['Compassion', 'Recognising the same will in others; the basis of ethics.'],
      ['Aesthetic contemplation', 'Will-less perception that brings temporary peace.'],
      ['Denial of the will', 'Ascetic release from striving.'],
    ],
    math: [[r`\text{age} = \text{event year} - \text{birth year}`, 'Age at an event.']],
    example: {
      title: 'The pendulum',
      q: 'You long for a new phone, get it, and a week later feel bored. How does Schopenhauer explain this?',
      a: 'Desire is pain from lack; satisfaction removes the pain only briefly, and then emptiness or boredom follows until a new desire arises. The will cannot find lasting satisfaction in objects.',
    },
    pitfall: ['Schopenhauer recommended suicide.', 'He argued suicide affirms the will (wanting life to be different) and does not deny it.'],
    extension: ['Music and will', 'Why does Schopenhauer give music a special place among the arts?'],
    checks: [
      { p: r`Schopenhauer lived 1788–1860. How many years did he live?`, hint: 'Subtract.', num: 72, tol: 0, why: '1860 − 1788 = 72 years.' },
      { p: r`Hegel died in 1831. How many years did Schopenhauer outlive him (1860)?`, hint: 'Subtract.', num: 29, tol: 0, why: '1860 − 1831 = 29 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Schopenhauer (born 1788) than Kant (born 1724)?`, 64, 0, '1788 − 1724 = 64 years.', 'Chronology'),
      nq('application', r`How old was Schopenhauer (born 1788) when Kant died (1804)?`, 16, 0, '1804 − 1788 = 16.', 'Chronology'),
      nq('application', r`Nietzsche was born in 1844. How old was he when Schopenhauer died (1860)?`, 16, 0, '1860 − 1844 = 16.', 'Chronology'),
      mc('concept', 'What is the thing in itself for Schopenhauer?', [
        ['A blind, purposeless will', 'Correct.'],
        ['God’s reason', 'Hegel’s view is closer.'],
        ['Matter in motion', 'Materialism.'],
        ['Nothing at all', 'He thinks we can name it.'],
      ], 'Will.', 'Metaphysics'),
      mc('transfer', 'A person feels another’s pain as if it were their own and helps without thinking of reward. What does Schopenhauer call this basis of ethics?', [
        ['Compassion', 'Correct.'],
        ['Duty', 'Kant.'],
        ['Utility', 'Mill.'],
        ['Recognition', 'Fichte and Hegel.'],
      ], 'Ethics of compassion.', 'Ethics'),
      mc('interpretation', 'How accurately did Schopenhauer understand Indian philosophy?', [
        ['He engaged sincerely but through limited early translations, so scholars find both real parallels and misreadings', 'Correct.'],
        ['Perfectly', 'Sources were limited.'],
        ['Not at all', 'There are real parallels.'],
        ['He never read Indian texts', 'He read the Upanishads in translation.'],
      ], 'Engagement with limits.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u8-8-4',
    title: 'Marx',
    core: r`Karl Marx (1818–1883) turned Hegel’s dialectic towards material life: how people produce their means of living shapes their ideas, their politics and their history.

**Context.** Marx studied law and philosophy among the Young Hegelians, worked as a journalist, and after the revolutions of 1848 lived in exile in London, where he wrote *Capital* in the British Museum reading room, supported by Friedrich Engels.

**Central question.** Why are people unfree in modern society, and how could that change?

**Key ideas.** Historical materialism: the economic base (forces and relations of production) conditions the legal, political and ideological superstructure. History is a history of class struggles. Alienation: under capitalism workers are estranged from their product, their activity, their species-being and one another. Surplus value: workers produce more value than the wage they receive; the difference is the source of profit; the rate of surplus value is surplus labour divided by necessary labour. Ideology: the ruling ideas of an age are the ideas of its ruling class. Commodity fetishism: relations between people appear as relations between things.

**An argument.** (1) Profit cannot come from buying and selling at value alone; (2) labour power is a commodity whose use creates more value than its own cost; (3) the capitalist pays the value of labour power but keeps the whole product; (4) so profit comes from unpaid surplus labour, which Marx calls exploitation.

**Primary texts.** *Economic and Philosophic Manuscripts* (1844); *The German Ideology*; *The Communist Manifesto* (with Engels); *Capital*, Volume I.

**Objections and debates.** Is the labour theory of value sound? Do the twentieth-century regimes that claimed Marx refute him, or betray him? Many find his analysis of alienation and ideology useful apart from his predictions.

**Connections.** Hegel (8.2); critical theory; Fanon and decolonial thought (12.3); social and political philosophy today.`,
    terms: [
      ['Historical materialism', 'Material production conditions social and intellectual life.'],
      ['Base and superstructure', 'Economy versus law, politics and ideas.'],
      ['Alienation', 'Estrangement of workers from product, activity, species and others.'],
      ['Surplus value', 'Value produced beyond the cost of labour power.'],
      ['Ideology', 'Ideas that serve and disguise class interests.'],
      ['Commodity fetishism', 'Social relations appearing as relations between things.'],
    ],
    math: [[r`e = \frac{s}{v} = \frac{\text{surplus labour}}{\text{necessary labour}}`, 'The rate of surplus value.']],
    example: {
      title: 'The working day',
      q: 'A worker produces the value of her wage in 4 hours but works 10. What is the rate of surplus value?',
      a: 'Surplus labour is 10 − 4 = 6 hours; necessary labour is 4 hours; the rate is 6 / 4 = 1.5, or 150%. In Marx’s terms, she works 6 hours unpaid.',
    },
    pitfall: ['Marx said ideas have no effect on history.', 'He said material conditions set the frame; ideas, politics and struggle act within it.'],
    extension: ['Alienation today', 'Pick a modern job and analyse the four kinds of alienation in it.'],
    checks: [
      { p: r`Marx lived 1818–1883. How many years did he live?`, hint: 'Subtract.', num: 65, tol: 0, why: '1883 − 1818 = 65 years.' },
      { p: r`A worker produces the value of her wage in 4 hours of a 10-hour day. What is the rate of surplus value (decimal)?`, hint: 'Surplus / necessary.', num: 1.5, tol: 0.001, why: '(10 − 4) / 4 = 1.5.' },
    ],
    qs: [
      nq('application', r`In an 8-hour day, necessary labour is 5 hours. What is the rate of surplus value (decimal)?`, 0.6, 0.001, '(8 − 5) / 5 = 0.6.', 'Surplus value'),
      nq('application', r`How old was Marx (born 1818) when Hegel died (1831)?`, 13, 0, '1831 − 1818 = 13.', 'Chronology'),
      nq('application', r`How many years did Marx (died 1883) outlive Hegel (died 1831)?`, 52, 0, '1883 − 1831 = 52 years.', 'Chronology'),
      mc('concept', 'What is alienation in Marx’s sense?', [
        ['Workers’ estrangement from their product, activity, human nature and each other', 'Correct.'],
        ['Feeling lonely for personal reasons', 'Too psychological.'],
        ['Being a foreigner', 'Different sense.'],
        ['Owning too much property', 'Not his concept.'],
      ], 'Four kinds of estrangement.', 'Alienation'),
      mc('transfer', 'A brand sells trainers as if their value came from the logo, hiding the labour that made them. Which concept fits?', [
        ['Commodity fetishism', 'Correct.'],
        ['Historical materialism', 'Broader.'],
        ['The general will', 'Rousseau.'],
        ['Sublation', 'Hegel.'],
      ], 'Things hiding social relations.', 'Capitalism'),
      mc('interpretation', 'Do twentieth-century communist states refute Marx?', [
        ['This is debated: critics see the outcome as built into his views, defenders see a betrayal, and many separate his analysis from his politics', 'Correct.'],
        ['They prove him right', 'Too strong.'],
        ['They have nothing to do with him', 'They claimed his name.'],
        ['Marx designed them', 'He died long before.'],
      ], 'Contested legacy.', 'Debate', 3),
    ],
  },
];
