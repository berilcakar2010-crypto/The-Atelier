import type { BenchSpec } from '../types';
import { curve, match, order, pick, sort, tune } from './helpers';

/** One bench per Philosophy topic, Units 6–9 (reality, knowledge, mind; value; logic, science, language, world traditions; reference room). */
export const PHIL_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'phil-u6-6-1',
    title: 'Ontology Bench',
    intro: 'Decide what exists, and how necessarily.',
    rounds: [
      sort('Which view of reality?', ['Physicalism', 'Idealism', 'Dualism'], [
        ['Only what physics describes exists', 0], ['Thoughts are brain processes', 0], ['Objects are collections of ideas', 1], ['To be is to be perceived', 1], ['Mind and matter are two kinds of substance', 2], ['The soul survives the body because it is not physical', 2],
      ], 'Three classic answers to “what is reality made of?”.'),
      sort('Necessary, contingent or impossible?', ['Necessary (true in every possible world)', 'Contingent', 'Impossible'], [
        ['2 + 2 = 4', 0], ['All bachelors are unmarried', 0], ['Ankara is Turkey’s capital', 1], ['It rained in Izmir yesterday', 1], ['A square circle exists', 2], ['Something is both red all over and green all over', 2],
      ], 'Possible-worlds talk: necessary truths hold everywhere, contingent ones somewhere, impossible ones nowhere.'),
      match('Match each view of universals to its claim.', [
        ['Platonic realism', 'Redness exists outside space and time'],
        ['Aristotelian realism', 'Redness exists only in red things'],
        ['Nominalism', 'There are only red things'],
        ['Trope theory', 'Each apple has its own particular redness'],
      ], 'What, if anything, two red apples share.'),
    ],
  },
  {
    id: 'phil-u6-6-2',
    title: 'Free Will Bench',
    intro: 'Place each view in the free-will map and judge who acted freely.',
    rounds: [
      match('Match each position to its answers.', [
        ['Hard determinism', 'Determinism true; no free will'],
        ['Libertarianism', 'Determinism false; free will exists'],
        ['Compatibilism', 'Free will exists even if determinism is true'],
        ['Fatalism', 'The outcome will happen whatever you do'],
      ], 'Hard determinists and libertarians are both incompatibilists; fatalism is a different (and weaker) thesis.'),
      sort('Is this act free, by a compatibilist test?', ['Free', 'Not free'], [
        ['Choosing tea because you prefer it', 0], ['Giving to charity because you care', 0], ['Handing over your wallet at gunpoint', 1], ['Moving because someone pushed you', 1], ['Acting under hypnosis', 1], ['Studying because you want to pass', 0],
      ], 'Compatibilists ask whether the act flowed from your own desires and reasoning without coercion or bypass.'),
      pick('Which are standard objections to libertarian free will?', [
        ['If a choice is undetermined, it seems random rather than controlled (luck objection)', true], ['It conflicts with the success of deterministic science at large scales', true], ['It makes fatalism true', false], ['It requires that nothing is ever caused', false],
      ], 'The luck objection is the central one; libertarians answer with agent causation or reasons-based control.'),
    ],
  },
  {
    id: 'phil-u6-6-3',
    title: 'Ship of Theseus Bench',
    intro: 'Replace the planks and decide which ship, and which person, survives.',
    rounds: [
      tune({
        prompt: 'The ship has **100 planks**. Replace planks until **exactly half** are original. (Then ask: is it still the same ship?)',
        control: { label: 'Planks replaced', min: 0, max: 100, step: 1, start: 10 },
        value: (n) => 100 - n,
        target: 50,
        tolerance: 1,
        readout: (n) => `Original planks remaining: ${100 - n} of 100`,
        reveal: (n) => `${n} planks replaced leaves ${100 - n} original. Most people still call it the same ship at 50, and even at 0, if the change was gradual. But if the old planks are reassembled, there are two candidates.`,
        why: 'Gradual replacement preserves continuity of form and function; material identity goes with the reassembled ship. Identity criteria conflict, which is the puzzle.',
        plot: {
          x: [0, 100],
          y: [0, 100],
          xLabel: 'planks replaced',
          yLabel: 'original planks',
          series: () => [curve((n) => 100 - n, 0, 100)],
          dots: (n) => [[n, 100 - n]],
          guides: [50],
        },
      }),
      match('Match each theory of personal identity to what carries the person.', [
        ['Soul theory', 'The same immaterial soul'],
        ['Animalism', 'The same living organism'],
        ['Brain theory', 'The same brain'],
        ['Psychological continuity', 'Overlapping chains of memory and character'],
        ['Bundle / no-self', 'Nothing enduring: a stream of perceptions'],
      ], 'Locke, Olson, the brain-transplant view, Parfit and Hume/the Buddha.'),
      sort('In the teleporter case, which theory says you travelled, and which says you died?', ['You travelled', 'You died; a copy lives'], [
        ['Psychological continuity', 0], ['Animalism (same organism)', 1], ['Brain theory (same brain matter)', 1], ['Parfit: what matters survived', 0],
      ], 'The teleporter separates psychological from physical continuity.'),
    ],
  },
  {
    id: 'phil-u6-6-4',
    title: 'Gettier Bench',
    intro: 'Check each belief against the three conditions, and spot the Gettier cases.',
    rounds: [
      sort('Which condition fails?', ['Not true', 'Not believed', 'Not justified', 'All three met'], [
        ['You believe the train leaves at 9 because the timetable says so; it leaves at 10', 0], ['You suspect it will rain but don’t believe it; it rains', 1], ['You believe your number will win the lottery; it does', 2], ['You see your friend in the café and believe she is there; she is', 3],
      ], 'Knowledge needs truth, belief and justification, and (as Gettier showed) more.'),
      sort('Knowledge or a Gettier case?', ['Knowledge', 'Gettier case (luck)'], [
        ['Reading the right time from a stopped clock', 1], ['Seeing a sheep-shaped dog while a real sheep hides behind a rock', 1], ['Seeing the one real barn in fake-barn county', 1], ['Reading the time from a working clock', 0], ['Seeing a real sheep in plain view', 0],
      ], 'In Gettier cases the belief is true and justified, but what makes it true is disconnected from what justified it.'),
      match('Match the response to the Gettier problem.', [
        ['No false lemmas', 'Not inferred from any false belief'],
        ['Reliabilism', 'Produced by a reliable process'],
        ['Virtue epistemology', 'True because of the knower’s competence'],
        ['Knowledge-first', 'Knowledge cannot be analysed'],
        ['Infallibilism', 'Justification must guarantee truth'],
      ], 'Sixty years of repairs; none is universally accepted.'),
    ],
  },
  {
    id: 'phil-u6-6-5',
    title: 'Sceptic’s Bench',
    intro: 'Rebuild the brain-in-a-vat argument, then answer it.',
    rounds: [
      order('Put the sceptical argument in order.', ['If I know I have hands, I know I am not a handless brain in a vat', 'I cannot know I am not a brain in a vat', 'So I do not know I have hands'], 'Valid (modus tollens). To resist, deny a premise.'),
      match('Match each reply to the sceptic.', [
        ['Moore', 'I know I have hands, so I know I’m not a BIV'],
        ['Contextualism', '“Know” sets higher standards in the philosophy room'],
        ['Reliabilism', 'If perception is reliable, I know without proving it'],
        ['Putnam', 'A BIV could not even refer to real vats'],
        ['Descartes', 'Find the cogito, then God guarantees the rest'],
      ], 'Each reply denies a different premise or changes what “know” means.'),
      sort('Source of knowledge?', ['Perception', 'Memory', 'Testimony', 'Reason'], [
        ['Seeing that the cup is full', 0], ['Remembering your first school day', 1], ['Knowing the Earth is 4.5 billion years old from geologists', 2], ['Knowing 17 is prime', 3], ['Reading a news report', 2], ['Hearing a dog bark', 0],
      ], 'Most of what we know comes by testimony, which raises its own questions about trust.'),
    ],
  },
  {
    id: 'phil-u6-6-6',
    title: 'Mind–Body Bench',
    intro: 'Sort the theories of mind and run the famous thought experiments.',
    rounds: [
      match('Match the theory to its claim about pain.', [
        ['Substance dualism', 'A state of a non-physical mind'],
        ['Behaviourism', 'A disposition to wince, cry and avoid'],
        ['Identity theory', 'A specific brain state (e.g. C-fibres firing)'],
        ['Functionalism', 'Whatever plays the pain role, in any hardware'],
        ['Eliminativism', 'A folk notion to be replaced by neuroscience'],
      ], 'Five answers to the same question.'),
      match('Match the thought experiment to its target.', [
        ['Mary’s room', 'Physicalism (are there non-physical facts?)'],
        ['What is it like to be a bat?', 'Reductive explanation of subjectivity'],
        ['Philosophical zombie', 'Physicalism (is consciousness extra?)'],
        ['Octopus pain', 'Identity theory (multiple realisability)'],
        ['Ghost in the machine', 'Cartesian dualism'],
      ], 'Each case attacks a specific theory.'),
      pick('Which are “easy problems” (in Chalmers’s sense)?', [
        ['How the brain discriminates colours', true], ['How attention focuses on a sound', true], ['Why there is something it is like to see red', false], ['How we report our mental states', true], ['Why experience exists at all', false],
      ], 'Easy problems are about functions and mechanisms; the hard problem is why any of it is experienced.'),
    ],
  },
  {
    id: 'phil-u6-6-7',
    title: 'Philosophy of Religion Bench',
    intro: 'Sort arguments for God, match the objections, and work through the problem of evil.',
    rounds: [
      sort('Which kind of argument?', ['Ontological', 'Cosmological', 'Design', 'Other'], [
        ['God is the greatest conceivable being, so exists', 0], ['The universe began, so it has a cause', 1], ['Contingent things need a necessary being', 1], ['A watch implies a watchmaker', 2], ['The constants of physics are fine-tuned for life', 2], ['Bet on God: infinite gain, finite loss', 3],
      ], 'Pascal’s wager argues it is rational to believe, not that God exists.'),
      match('Match each argument to a classic objection.', [
        ['Ontological argument', 'Existence is not a predicate (Kant)'],
        ['Design argument', 'Natural selection explains apparent design (Darwin)'],
        ['Cosmological argument', 'Why must the first cause be God? (Hume)'],
        ['Pascal’s wager', 'Which of many gods should you bet on?'],
      ], 'Each argument has a standard reply; each reply has a rejoinder.'),
      sort('Moral or natural evil?', ['Moral evil (from free choices)', 'Natural evil'], [
        ['A theft', 0], ['A war of conquest', 0], ['An earthquake', 1], ['A childhood cancer', 1], ['Cruelty to an animal', 0], ['A fawn burned in a lightning fire', 1],
      ], 'The free-will defence answers moral evil; natural evil needs soul-making or other theodicies.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'phil-u7-7-1',
    title: 'Trolley Bench',
    intro: 'Run the trolley cases and count the consequences.',
    rounds: [
      sort('What does an act utilitarian say?', ['Permitted or required', 'Forbidden'], [
        ['Switch the trolley to kill one instead of five', 0], ['Push the man off the bridge to stop the trolley (if it works)', 0], ['Let five die rather than switch', 1], ['Lie to a murderer to save a life', 0],
      ], 'Act utilitarianism counts lives; the footbridge and transplant cases are where its verdicts clash with common intuition.'),
      tune({
        prompt: 'Singer’s challenge: a charity can save a life for about **€5,000**. Set how much a family earning **€60,000** gives so it saves **2 lives** a year.',
        control: { label: 'Donation per year (€)', min: 0, max: 20000, step: 500, start: 1000, unit: '€' },
        value: (d) => d / 5000,
        target: 2,
        tolerance: 0.05,
        readout: (d) => `Lives saved: ${(d / 5000).toFixed(1)}  ·  share of income: ${((d / 60000) * 100).toFixed(1)}%`,
        reveal: (d) => `€${d} saves ${(d / 5000).toFixed(1)} lives (${((d / 60000) * 100).toFixed(1)}% of income). Two lives need €10,000, about 17%. Is giving that much a duty or generosity?`,
        why: 'Singer: if you can prevent something very bad without sacrificing anything comparably important, you ought to. Critics say this is too demanding. (Cost-per-life figures are rough estimates of the kind charity evaluators publish.)',
      }),
      match('Match the objection to consequentialism.', [
        ['Transplant surgeon', 'Justice and rights'],
        ['Drowning child, applied globally', 'Demandingness'],
        ['George and the weapons lab', 'Integrity'],
        ['Adding up welfare across people', 'Separateness of persons'],
        ['Unknowable long-term effects', 'Calculation'],
      ], 'Williams, Singer, Rawls and others.'),
    ],
  },
  {
    id: 'phil-u7-7-2',
    title: 'Universalisability Bench',
    intro: 'Run maxims through Kant’s test.',
    rounds: [
      sort('Does the maxim pass the universal-law test?', ['Passes', 'Fails'], [
        ['Make false promises when I need money', 1], ['Skip the bus fare when I want a free ride', 1], ['Keep my promises', 0], ['Help others in need sometimes', 0], ['Never develop any of my talents', 1], ['Tell the truth', 0],
      ], 'False promising and free-riding contradict themselves when universalised; neglecting talents or never helping could exist but cannot be willed.'),
      sort('Treating as a means, or merely as a means?', ['Acceptable (also as an end)', 'Merely as a means (wrong)'], [
        ['Paying a taxi driver to take you home', 0], ['Asking a teacher for help', 0], ['Lying to a friend to borrow money', 1], ['Secretly selling users’ data after promising privacy', 1], ['Blackmailing a colleague', 1], ['Hiring a plumber at a fair price', 0],
      ], 'Using people is fine if they could consent and are respected; deception and coercion bypass their reason.'),
      order('Order the steps of applying the universal-law formula.', ['State your maxim (“When I…, I will…”)', 'Imagine everyone acting on it as a law of nature', 'Ask: could this world exist?', 'Ask: could I consistently will it?', 'If either fails, the act is forbidden'], 'Contradiction in conception → perfect duty; contradiction in will → imperfect duty.'),
    ],
  },
  {
    id: 'phil-u7-7-3',
    title: 'Character Bench',
    intro: 'Find the virtue, the vices around it, and the care in a relationship.',
    rounds: [
      sort('Virtue, vice of excess, or vice of deficiency?', ['Virtue', 'Excess', 'Deficiency'], [
        ['Courage', 0], ['Rashness', 1], ['Cowardice', 2], ['Generosity', 0], ['Wastefulness', 1], ['Stinginess', 2], ['Proper pride', 0], ['Vanity', 1],
      ], 'Aristotle: the mean is relative to us and found by practical wisdom.'),
      sort('Which approach does each remark express?', ['Consequentialism', 'Deontology', 'Virtue ethics', 'Ethics of care'], [
        ['“Which option helps the most people?”', 0], ['“I promised, so I must.”', 1], ['“What would an honest, kind person do?”', 2], ['“She depends on me; I must attend to her needs.”', 3], ['“Don’t use him merely as a tool.”', 1], ['“I want to become more patient.”', 2],
      ], 'Outcomes, duties, character and relationships: four lenses on one choice.'),
      pick('Which are features of virtue ethics?', [
        ['Focus on character over single acts', true], ['Practical wisdom instead of a decision formula', true], ['Morality learned by habit and role models', true], ['Rightness fixed purely by outcomes', false], ['Emotions irrelevant to morality', false],
      ], 'Aristotle, Anscombe, Foot, Hursthouse.'),
    ],
  },
  {
    id: 'phil-u7-7-4',
    title: 'Metaethics Bench',
    intro: 'Sort views about what moral claims are.',
    rounds: [
      sort('Cognitivist or non-cognitivist?', ['Cognitivist (moral claims can be true or false)', 'Non-cognitivist'], [
        ['Moral realism', 0], ['Error theory', 0], ['Cultural relativism', 0], ['Emotivism', 1], ['Prescriptivism', 1], ['Expressivism', 1],
      ], 'Error theorists are cognitivists: moral claims try to state facts, but all fail.'),
      match('Match the thinker to the metaethical view.', [
        ['G. E. Moore', 'Good is a simple, non-natural property'],
        ['A. J. Ayer', 'Moral claims express feelings'],
        ['J. L. Mackie', 'Moral claims are all false'],
        ['R. M. Hare', 'Moral claims are universal prescriptions'],
        ['Protagoras', 'Moral truth is relative'],
      ], 'Realism, emotivism, error theory, prescriptivism, relativism.'),
      pick('Which are good objections to cultural relativism?', [
        ['It makes moral reformers wrong by definition', true], ['Disagreement does not show there is no fact of the matter', true], ['“Everyone should be tolerant” is itself a universal claim', true], ['Cultures really do disagree', false],
      ], 'That cultures disagree is a fact; it does not by itself establish relativism.'),
    ],
  },
  {
    id: 'phil-u7-7-5',
    title: 'Ethics Committee Bench',
    intro: 'Sit on an ethics committee and apply the principles.',
    rounds: [
      match('Which bioethical principle is at stake?', [
        ['A competent adult refuses treatment', 'Autonomy'],
        ['Choosing the treatment that helps the patient most', 'Beneficence'],
        ['Avoiding an unnecessary risky surgery', 'Non-maleficence'],
        ['Allocating scarce ICU beds fairly', 'Justice'],
      ], 'Beauchamp and Childress’s four principles.'),
      sort('Doing or allowing?', ['Doing (killing)', 'Allowing (letting die)'], [
        ['Giving a lethal injection', 0], ['Withholding a life-saving operation', 1], ['Switching off a ventilator at the patient’s request', 1], ['Poisoning someone’s drink', 0], ['Not donating to famine relief', 1],
      ], 'Many deontologists treat doing harm as worse than allowing it; Rachels argued the bare difference does not matter. (Switching off is classified as allowing in most medical law.)'),
      sort('Which environmental view?', ['Anthropocentrism', 'Biocentrism', 'Ecocentrism'], [
        ['Protect forests because people need clean air', 0], ['Every living organism has its own good', 1], ['The land is a community; preserve its integrity', 2], ['Save whales for tourism income', 0], ['A tree has interests to grow and flourish', 1], ['Wetlands matter as whole ecosystems', 2],
      ], 'Who has moral status: humans only, all living things, or whole ecosystems?'),
    ],
  },
  {
    id: 'phil-u7-7-6',
    title: 'Veil of Ignorance Bench',
    intro: 'Choose a society without knowing your place in it.',
    rounds: [
      tune({
        prompt: 'Behind the veil, you set a bonus **b** for the most productive. Bonuses grow the economy but take a share: in this model the worst-off income is **10 + 2b − 0.2b²**. Set b to **maximise the worst-off’s income** (Rawls’s difference principle).',
        control: { label: 'Bonus to the rich (b)', min: 0, max: 10, step: 0.5, start: 1 },
        value: (b) => 10 + 2 * b - 0.2 * b * b,
        target: 15,
        tolerance: 0.15,
        readout: (b) => `Worst-off income: ${(10 + 2 * b - 0.2 * b * b).toFixed(2)}`,
        reveal: (b) => `At b = ${b} the worst-off get ${(10 + 2 * b - 0.2 * b * b).toFixed(2)}. The maximum, 15, is at b = 5: some inequality helps the worst-off, more hurts them.`,
        why: 'The difference principle permits inequality only so far as it benefits the least advantaged. Beyond the peak, extra rewards for the rich make the poor worse off.',
        plot: {
          x: [0, 10],
          y: [8, 16],
          xLabel: 'bonus to the rich',
          yLabel: 'worst-off income',
          series: () => [curve((b) => 10 + 2 * b - 0.2 * b * b, 0, 10)],
          dots: (b) => [[b, 10 + 2 * b - 0.2 * b * b]],
        },
      }),
      sort('Rawls or Nozick?', ['Rawls', 'Nozick'], [
        ['Veil of ignorance', 0], ['Difference principle', 0], ['Natural talents are morally arbitrary', 0], ['Entitlement theory', 1], ['Wilt Chamberlain argument', 1], ['Taxation of earnings is like forced labour', 1], ['Minimal state', 1],
      ], 'Justice as fairness against justice in holdings.'),
      sort('Negative or positive liberty?', ['Negative (freedom from)', 'Positive (freedom to)'], [
        ['No one censors what you publish', 0], ['No one stops you travelling', 0], ['Access to education so you can choose your life', 1], ['Self-mastery over your impulses', 1], ['Free from arbitrary arrest', 0], ['Real capability to take part in politics', 1],
      ], 'Berlin’s two concepts; capabilities theorists extend positive liberty.'),
    ],
  },
  {
    id: 'phil-u7-7-7',
    title: 'Gallery Bench',
    intro: 'Walk through a gallery with four theories of art.',
    rounds: [
      match('Which theory best explains why each counts as art?', [
        ['A realistic portrait', 'Mimesis (imitation)'],
        ['An abstract Mondrian grid', 'Formalism (significant form)'],
        ['A howl of grief in music', 'Expression theory'],
        ['Duchamp’s *Fountain*', 'Institutional theory'],
      ], 'Each theory fits some cases well and struggles with others.'),
      match('Match the thinker to the aesthetic idea.', [
        ['Plato', 'Art is three removes from truth'],
        ['Aristotle', 'Tragedy produces catharsis'],
        ['Hume', 'The standard of taste: true judges'],
        ['Kant', 'Beauty is disinterested yet claims universality'],
        ['Burke', 'The sublime mixes terror and delight'],
      ], 'From imitation to taste to the sublime.'),
      sort('Beautiful or sublime (Kant/Burke)?', ['Beautiful', 'Sublime'], [
        ['A rose in bloom', 0], ['A storm at sea', 1], ['A delicate melody', 0], ['The starry sky over a mountain', 1], ['A well-proportioned vase', 0], ['A vast waterfall', 1],
      ], 'Beauty is harmony and form; the sublime overwhelms our power to take it in.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'phil-u8-8-1',
    title: 'Truth-Table Bench',
    intro: 'Fill truth tables and catch valid and invalid forms.',
    rounds: [
      sort('P → Q: true or false in each row?', ['True', 'False'], [
        ['P true, Q true', 0], ['P true, Q false', 1], ['P false, Q true', 0], ['P false, Q false', 0],
      ], 'A conditional is false only when the antecedent is true and the consequent false.'),
      sort('Valid or invalid form?', ['Valid', 'Invalid'], [
        ['Modus ponens: P → Q, P ⊢ Q', 0], ['Modus tollens: P → Q, ¬Q ⊢ ¬P', 0], ['Disjunctive syllogism: P ∨ Q, ¬P ⊢ Q', 0], ['Hypothetical syllogism: P → Q, Q → R ⊢ P → R', 0], ['Affirming the consequent: P → Q, Q ⊢ P', 1], ['Denying the antecedent: P → Q, ¬P ⊢ ¬Q', 1],
      ], 'Check each with a truth table: a form is invalid if some row makes all premises true and the conclusion false.'),
      tune({
        prompt: 'A truth table needs a row for every combination of truth values. Set the number of sentence letters so the table has **32 rows**.',
        control: { label: 'Sentence letters', min: 1, max: 8, step: 1, start: 2 },
        value: (n) => 2 ** n,
        target: 32,
        tolerance: 1,
        readout: (n) => `Rows: 2^${n} = ${2 ** n}`,
        reveal: (n) => `${n} letters give ${2 ** n} rows; 32 rows need 5 letters. Each extra letter doubles the table.`,
        why: 'Each letter is true or false independently, so n letters give 2ⁿ rows. That is why truth tables become impractical fast, and why logicians use proofs.',
      }),
    ],
  },
  {
    id: 'phil-u8-8-2',
    title: 'Scientific Method Bench',
    intro: 'Test theories like Popper and watch paradigms shift like Kuhn.',
    rounds: [
      sort('Falsifiable or not?', ['Falsifiable', 'Unfalsifiable'], [
        ['All copper conducts electricity', 0], ['Light bends near the Sun by 1.75 arcseconds', 0], ['A total solar eclipse will cross Antalya on 29 March 2006', 0], ['Everything happens for a reason', 1], ['Your stars influence you in ways that may not show', 1], ['An invisible, undetectable dragon lives in my garage', 1],
      ], 'Popper: a scientific claim forbids some observable outcomes. (The 2006 eclipse did cross Turkey: a risky prediction that came true.)'),
      order('Order Kuhn’s cycle of science.', ['Normal science within a paradigm', 'Anomalies accumulate', 'Crisis', 'Scientific revolution', 'A new paradigm becomes normal science'], '*The Structure of Scientific Revolutions* (1962).'),
      match('Match the paradigm shift.', [
        ['Ptolemy', 'Copernicus'],
        ['Phlogiston', 'Lavoisier’s oxygen'],
        ['Newtonian mechanics', 'Relativity'],
        ['Fixed continents', 'Plate tectonics'],
        ['Spontaneous generation', 'Germ theory'],
      ], 'Each revolution changed not just answers but the questions and methods.'),
    ],
  },
  {
    id: 'phil-u8-8-3',
    title: 'Meaning Bench',
    intro: 'Separate sense from reference, and hear what is said and what is meant.',
    rounds: [
      sort('Same reference, different sense: informative identity or trivial?', ['Informative', 'Trivial'], [
        ['The Morning Star is the Evening Star', 0], ['Mark Twain is Samuel Clemens', 0], ['Water is H₂O', 0], ['The Morning Star is the Morning Star', 1], ['Istanbul is Istanbul', 1],
      ], 'Frege: different senses explain why some identities are discoveries.'),
      match('Austin’s speech acts: match the utterance to what it does.', [
        ['“I promise to come.”', 'Promising'],
        ['“I name this ship *Ayşe*.”', 'Naming'],
        ['“Watch out, the floor is wet!”', 'Warning'],
        ['“I bet you 10 lira.”', 'Betting'],
        ['“I apologise.”', 'Apologising'],
      ], 'Performatives do what they say, given the right circumstances.'),
      match('What is implicated?', [
        ['“Some students passed.”', 'Not all students passed'],
        ['“There’s a café round the corner.” (in reply to “Is there coffee?”)', 'There is no coffee here'],
        ['“He has excellent handwriting.” (in a reference)', 'He is a poor candidate'],
        ['“It’s cold in here.” (to someone by the window)', 'Please close the window'],
      ], 'Grice: listeners assume cooperation and infer the extra meaning.'),
    ],
  },
  {
    id: 'phil-u8-8-4',
    title: 'Machine Minds Bench',
    intro: 'Run the Turing test and the Chinese room, and sort the replies.',
    rounds: [
      order('Order the Chinese room setup.', ['Chinese questions are slipped under the door', 'Searle looks up the symbols in a rulebook', 'He follows the rules to assemble an answer', 'He slips out a perfect Chinese reply', 'He still understands no Chinese'], 'Syntax (rules for symbols) is not semantics (meaning).'),
      match('Match the reply to the Chinese room.', [
        ['Systems reply', 'The whole room understands'],
        ['Robot reply', 'Give it sensors so symbols are grounded'],
        ['Brain simulator reply', 'Simulate the neurons of a Chinese speaker'],
        ['Other-minds reply', 'We only ever judge understanding by behaviour'],
      ], 'Searle answered each; the debate continues with large language models.'),
      sort('Strong AI or weak AI claim?', ['Strong AI', 'Weak AI'], [
        ['A properly programmed computer literally has a mind', 0], ['Computers are useful for modelling cognition', 1], ['Running the right program is sufficient for understanding', 0], ['AI is a tool that can outperform humans at tasks', 1],
      ], 'Searle targets only strong AI.'),
    ],
  },
  {
    id: 'phil-u8-8-5',
    title: 'Silk Road Bench',
    intro: 'Sort the teachings of China and India.',
    rounds: [
      sort('Which tradition?', ['Confucian', 'Daoist', 'Buddhist', 'Vedānta'], [
        ['Ren and li', 0], ['Filial piety', 0], ['Wu wei', 1], ['The Dao that can be told is not the eternal Dao', 1], ['Four Noble Truths', 2], ['No permanent self (anattā)', 2], ['Ātman is Brahman', 3], ['“Tat tvam asi”', 3],
      ], 'Four of the great traditions of Asia.'),
      order('Order the Four Noble Truths.', ['Life involves suffering (dukkha)', 'Suffering arises from craving', 'Suffering can cease (nirvāṇa)', 'The way is the Noble Eightfold Path'], 'Diagnosis, cause, prognosis, cure: often compared to a doctor’s method.'),
      match('Match the thinker to the teaching.', [
        ['Confucius', 'Govern by virtue and example'],
        ['Mencius', 'Human nature is good: the four sprouts'],
        ['Xunzi', 'Human nature is bad; ritual shapes it'],
        ['Zhuangzi', 'The butterfly dream'],
        ['Mozi', 'Impartial care for all'],
        ['Nāgārjuna', 'Emptiness (śūnyatā)'],
      ], 'A debate about human nature and how to live, as lively as the Greek one.'),
    ],
  },

  /* ---------------- Unit 9 ---------------- */
  {
    id: 'phil-u9-9-1',
    title: 'Lexicon Bench',
    intro: 'Match the terms to their definitions, and catch everyday misuses.',
    rounds: [
      match('Match the term to its definition.', [
        ['Ontology', 'Study of what exists'],
        ['Epistemology', 'Theory of knowledge'],
        ['Teleology', 'Explanation by purposes'],
        ['Solipsism', 'Only my mind is certain to exist'],
        ['Nihilism', 'Nothing has value or meaning'],
        ['Theodicy', 'Justifying God’s goodness despite evil'],
      ], 'Core vocabulary: Greek roots help (onto- being, episteme knowledge, telos end).'),
      match('Match the Latin phrase.', [
        ['A priori', 'Prior to experience'],
        ['Ceteris paribus', 'Other things being equal'],
        ['Reductio ad absurdum', 'Refutation by deriving an absurdity'],
        ['Ex nihilo nihil fit', 'Nothing comes from nothing'],
        ['Prima facie', 'At first sight, unless overridden'],
        ['Tabula rasa', 'Blank slate'],
      ], 'Latin phrases are still the working vocabulary of philosophy.'),
      sort('Philosophical sense or everyday (mis)use?', ['Philosophical sense', 'Everyday sense'], [
        ['“Valid”: true premises guarantee a true conclusion', 0], ['“Valid”: a fair point', 1], ['“Begs the question”: assumes the conclusion', 0], ['“Begs the question”: raises the question', 1], ['“Idealism”: reality is mental', 0], ['“Idealism”: hopeful optimism', 1],
      ], 'Technical terms often drift in ordinary speech; keep the precise sense in arguments.'),
    ],
  },
  {
    id: 'phil-u9-9-2',
    title: 'Timeline Bench',
    intro: 'Put the philosophers in order and in their places.',
    rounds: [
      order('Order these philosophers by birth.', ['Socrates', 'Aristotle', 'Augustine', 'Ibn Sina', 'Aquinas', 'Descartes', 'Kant', 'Nietzsche', 'Sartre'], '469 BCE, 384 BCE, 354, 980, 1225, 1596, 1724, 1844, 1905.'),
      sort('Which era?', ['Ancient', 'Medieval', 'Early modern', 'Modern (1800+)'], [
        ['Epicurus', 0], ['Confucius', 0], ['Boethius', 1], ['Ockham', 1], ['Spinoza', 2], ['Hume', 2], ['Mill', 3], ['Beauvoir', 3],
      ], 'Ancient to c. 500 CE; medieval to c. 1450; early modern c. 1600–1800; modern after.'),
      match('Match the philosopher to the place on today’s map.', [
        ['Thales', 'Miletus (Aydın, Turkey)'],
        ['Heraclitus', 'Ephesus (İzmir, Turkey)'],
        ['Diogenes', 'Sinop (Turkey)'],
        ['Kant', 'Königsberg (Kaliningrad, Russia)'],
        ['Augustine', 'Thagaste (Souk Ahras, Algeria)'],
        ['Ibn Rushd', 'Córdoba (Spain)'],
      ], 'Philosophy is a map as well as a timeline; Anatolia’s Aegean coast was its first home.'),
    ],
  },
];
