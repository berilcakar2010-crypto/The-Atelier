import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { chron, lifeDial } from './hp1';

const r = String.raw;

const plot = (x: [number, number], y: [number, number], xLabel: string, yLabel: string, f: (v: number) => number, guides: number[]) => ({
  x, y, xLabel, yLabel, series: () => [curve(f, x[0], x[1])], dots: (v: number): [number, number][] => [[v, f(v)]], guides,
});

/** Probability that a majority of n independent voters, each right with probability p, is right (n odd). */
export function majority(n: number, p = 0.6): number {
  let total = 0;
  let c = 1; // C(n, 0)
  for (let k = 0; k <= n; k++) {
    if (k > n / 2) total += c * p ** k * (1 - p) ** (n - k);
    c = (c * (n - k)) / (k + 1);
  }
  return total;
}
/** Rate of surplus value with 4 hours of necessary labour in an h-hour day. */
export const surplusRate = (h: number) => (h - 4) / 4;
/** n factorial. */
export const factorial = (n: number) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
/** Rows of a truth table for n atoms. */
export const rows = (n: number) => 2 ** n;
/** Truth functions of n atoms. */
export const truthFunctions = (n: number) => 2 ** (2 ** n);
/** QALYs from y years at quality 0.8. */
export const qaly = (y: number) => 0.8 * y;

/** History of Philosophy benches, units 7–12. */
export const HP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 7: Enlightenment ---------------- */
  {
    id: 'hp-u7-7-1',
    title: 'Leaving the State of Nature',
    intro: 'Play the prisoner’s dilemma and compare Hobbes and Locke.',
    rounds: [
      pick('Payoffs: both cooperate 3 each; both defect 1 each; a defector against a cooperator gets 5, the cooperator 0. Which statements are true?', [
        ['Whatever the other does, defecting pays more for you', true],
        ['Both cooperating gives the pair more than both defecting', true],
        ['Cooperation is the dominant strategy', false],
        ['Without enforcement, rational players end up at 1 each', true],
        ['Defecting against a cooperator gives the cooperator 3', false],
      ], 'Hobbes’ sovereign changes the payoffs so that keeping agreements pays.'),
      sort('Hobbes or Locke?', ['Hobbes', 'Locke'], [
        ['The state of nature is a war of all against all', 0],
        ['Life without government is “solitary, poor, nasty, brutish, and short”', 0],
        ['The sovereign’s power should be absolute', 0],
        ['There is a natural law even without government', 1],
        ['Property comes from mixing labour with unowned things', 1],
        ['A government that violates rights may be resisted', 1],
      ], 'Both used a state of nature, but disagreed about what it is like and what follows.'),
      chron('hp-u7-7-1', 'Order by birth, earliest first.', ['Hobbes', 'Locke', 'Rousseau'], 'The three classic contract theorists span a century and a half.'),
    ],
  },
  {
    id: 'hp-u7-7-2',
    title: 'The Wisdom of Majorities',
    intro: 'Use Condorcet’s jury theorem to test Rousseau’s general will.',
    rounds: [
      dial({
        prompt: r`Each voter is right with probability 0.6, independently. How many voters (odd) does it take for the majority to be right about **90%** of the time?`,
        label: 'voters', range: [1, 101], step: 2, start: 5,
        value: (n) => majority(n), target: 0.9, tol: 0.02,
        readout: (n) => `P(majority right) = ${fmt(majority(n), 3)}`,
        reveal: (n) => `You chose ${n} voters. About 39 to 41 voters reach 0.90; with 3 voters it is only 0.648.`,
        plot: plot([1, 101], [0.5, 1], 'voters', 'P(majority right)', (n) => majority(2 * Math.round((n - 1) / 2) + 1), [0.9]),
        why: 'The theorem needs independent voters who are each more likely right than wrong, conditions Rousseau thought factions destroy.',
      }),
      match('Match each concept to its meaning.', [
        ['General will', 'The people’s will aimed at the common good'],
        ['Will of all', 'The sum of private interests'],
        ['Amour-propre', 'Self-love that depends on others’ esteem'],
        ['Moral freedom', 'Obeying a law one gives oneself'],
      ], 'Rousseau distinguishes what everyone happens to want from what is good for all.'),
      chron('hp-u7-7-2', 'Order by birth, earliest first.', ['Rousseau', 'Kant', 'Wollstonecraft'], 'Kant read Rousseau closely; Wollstonecraft criticised him.'),
    ],
  },
  {
    id: 'hp-u7-7-3',
    title: 'The Critique of Reason',
    intro: 'Classify judgements as Kant did.',
    rounds: [
      sort('How would Kant classify each judgement?', ['Analytic a priori', 'Synthetic a priori', 'Synthetic a posteriori'], [
        ['All bachelors are unmarried', 0],
        ['All bodies are extended', 0],
        ['7 + 5 = 12', 1],
        ['Every event has a cause', 1],
        ['Water boils at 100 °C at sea level', 2],
        ['This rose is red', 2],
      ], 'Kant’s question was how synthetic a priori knowledge, informative and necessary, is possible.'),
      match('Match each group of categories to an example.', [
        ['Quantity', 'Unity'],
        ['Quality', 'Reality'],
        ['Relation', 'Causality'],
        ['Modality', 'Necessity'],
      ], 'Twelve categories in four groups of three are the concepts through which we think any object.'),
      lifeDial('hp-u7-7-3', 'Kant', 'born', 'Kant was born, lived and died in Königsberg.', 2),
    ],
  },
  {
    id: 'hp-u7-7-4',
    title: 'A Vindication',
    intro: 'Follow Wollstonecraft’s argument and place her in time.',
    rounds: [
      order('Put Wollstonecraft’s argument in order.', [
        'Virtue is the exercise of reason',
        'Women have reason',
        'So women can be virtuous in the same sense as men',
        'But they are denied the education that develops reason',
        'So that denial blocks their virtue and is unjust',
      ], 'The argument applies Enlightenment premises consistently to women.'),
      chron('hp-u7-7-4', 'Order by birth, earliest first.', ['Rousseau', 'Wollstonecraft', 'Hegel'], 'Wollstonecraft answered Rousseau’s Emile.'),
      lifeDial('hp-u7-7-4', 'Wollstonecraft', 'born', 'Wollstonecraft was born in London.', 2),
    ],
  },

  /* ---------------- Unit 8: German Idealism ---------------- */
  {
    id: 'hp-u8-8-1',
    title: 'The Self-Positing I',
    intro: 'Place the idealists in time and match their ideas.',
    rounds: [
      chron('hp-u8-8-1', 'Order by birth, earliest first.', ['Kant', 'Fichte', 'Hegel', 'Schelling'], 'Schelling was the youngest of the three idealists but became famous first.'),
      match('Match each idea to its meaning.', [
        ['The I posits itself', 'Self-consciousness as the first principle'],
        ['The not-I', 'What the I posits as limiting it'],
        ['The summons', 'Becoming free when addressed by another'],
        ['Nature as visible spirit', 'Nature developing towards consciousness'],
      ], 'Fichte began from the free self; Schelling from nature and art.'),
      lifeDial('hp-u8-8-1', 'Schelling', 'born', 'Schelling was born in Leonberg in Württemberg.', 2),
    ],
  },
  {
    id: 'hp-u8-8-2',
    title: 'Master and Slave',
    intro: 'Rebuild Hegel’s master–slave dialectic.',
    rounds: [
      order('Put the master–slave dialectic in order.', [
        'Self-consciousness needs recognition from another',
        'Two self-consciousnesses struggle',
        'One submits and becomes slave',
        'The master’s recognition proves hollow',
        'The slave gains self-consciousness through work',
      ], 'Hegel’s story shows that freedom requires mutual recognition.'),
      chron('hp-u8-8-2', 'Order by birth, earliest first.', ['Kant', 'Hegel', 'Marx'], 'Marx was a student when Hegel’s influence was at its height.'),
      lifeDial('hp-u8-8-2', 'Hegel', 'died', 'Hegel died in Berlin, where he held the chair of philosophy.', 2),
    ],
  },
  {
    id: 'hp-u8-8-3',
    title: 'The World as Will',
    intro: 'Match Schopenhauer’s ideas and place him in time.',
    rounds: [
      chron('hp-u8-8-3', 'Order by birth, earliest first.', ['Hegel', 'Schopenhauer', 'Nietzsche'], 'Schopenhauer scheduled his lectures against Hegel’s; Nietzsche discovered him as a student.'),
      match('Match each idea to its meaning.', [
        ['Will', 'Blind, endless striving'],
        ['Representation', 'The world as it appears to a subject'],
        ['Compassion', 'Recognising the same will in others'],
        ['Denial of the will', 'Ascetic release from striving'],
      ], 'Schopenhauer’s pessimism was paired with an ethics of compassion.'),
      lifeDial('hp-u8-8-3', 'Schopenhauer', 'born', 'Schopenhauer was born in Danzig.', 2),
    ],
  },
  {
    id: 'hp-u8-8-4',
    title: 'The Working Day',
    intro: 'Measure surplus value and match Marx’s concepts.',
    rounds: [
      dial({
        prompt: r`A worker produces the value of her wage in 4 hours. With an h-hour day, the rate of surplus value is $(h-4)/4$. Set h for a rate of **1.5**.`,
        label: 'h', unit: 'hours', range: [4, 14], step: 0.5, start: 6,
        value: surplusRate, target: 1.5, tol: 0.05,
        readout: (h) => `rate = ${fmt(surplusRate(h), 2)}`,
        reveal: (h) => `You chose ${h} hours. A 10-hour day gives 6 unpaid hours: 6 / 4 = 1.5.`,
        plot: plot([4, 14], [0, 2.5], 'working day (hours)', 'rate of surplus value', surplusRate, [1.5]),
        why: 'Marx argued that profit comes from labour time beyond what the wage pays for.',
      }),
      match('Match each concept to its meaning.', [
        ['Alienation', 'Estrangement from product, activity, species and others'],
        ['Base and superstructure', 'Economy conditioning law, politics and ideas'],
        ['Commodity fetishism', 'Social relations appearing as relations between things'],
        ['Ideology', 'Ideas that serve and disguise class interests'],
      ], 'Marx joined Hegel’s dialectic to an analysis of production.'),
      chron('hp-u8-8-4', 'Order by birth, earliest first.', ['Hegel', 'Marx', 'Nietzsche'], 'Marx and Nietzsche both diagnosed modern culture, from opposite directions.'),
    ],
  },

  /* ---------------- Unit 9: Existentialism ---------------- */
  {
    id: 'hp-u9-9-1',
    title: 'Stages on Life’s Way',
    intro: 'Order Kierkegaard’s stages and place him in time.',
    rounds: [
      order('Order Kierkegaard’s stages of existence.', ['Aesthetic', 'Ethical', 'Religious'], 'Each stage is entered by a leap, not by a deduction.'),
      match('Match each concept to its meaning.', [
        ['Anxiety', 'The dizziness of freedom'],
        ['Despair', 'Failing to be oneself'],
        ['Leap of faith', 'A commitment reason cannot compel'],
        ['Subjectivity', 'The passionate relation to truth'],
      ], 'Kierkegaard wrote to make readers choose, not to give them a system.'),
      lifeDial('hp-u9-9-1', 'Kierkegaard', 'born', 'Kierkegaard spent almost all his life in Copenhagen.', 2),
    ],
  },
  {
    id: 'hp-u9-9-2',
    title: 'Eternal Recurrence',
    intro: 'Count the orders of a toy universe and match Nietzsche’s ideas.',
    rounds: [
      dial({
        prompt: r`Suppose a toy universe has n distinct states. They can occur in $n!$ orders. Find n for **720** orders.`,
        label: 'n', range: [1, 10], step: 1, start: 3,
        value: factorial, target: 720, tol: 1,
        readout: (n) => `orders = ${factorial(n)}`,
        reveal: (n) => `You chose n = ${n}. 6! = 720.`,
        why: 'Nietzsche’s recurrence is a test of affirmation rather than a physical theory, though he toyed with arguments from finite states.',
      }),
      match('Match each idea to its meaning.', [
        ['Death of God', 'Collapse of the belief grounding Western values'],
        ['Ressentiment', 'Resentment that revalues strength as evil'],
        ['Will to power', 'Life’s drive to grow and overcome'],
        ['Amor fati', 'Love of one’s fate'],
      ], 'Nietzsche asked what values would serve life once the old foundations fell.'),
      chron('hp-u9-9-2', 'Order by birth, earliest first.', ['Kierkegaard', 'Nietzsche', 'Husserl'], 'Kierkegaard and Nietzsche never read each other, but are often paired as founders of existentialism.'),
    ],
  },
  {
    id: 'hp-u9-9-3',
    title: 'Condemned to Be Free',
    intro: 'Spot bad faith and place Sartre and Beauvoir in time.',
    rounds: [
      pick('Which are examples of bad faith?', [
        ['“I can’t help being lazy; that’s just who I am.”', true],
        ['A waiter playing at being a waiter as if it were his nature', true],
        ['Admitting a choice was mine and taking responsibility', false],
        ['“I had no choice; I was just following orders.”', true],
      ], 'Bad faith is lying to oneself about one’s freedom.'),
      match('Match each idea to its meaning.', [
        ['Existence precedes essence', 'We define ourselves through choices'],
        ['The look', 'Another’s gaze makes me an object'],
        ['The Other', 'Woman defined relative to man as the norm'],
        ['Situation', 'The concrete conditions of freedom'],
      ], 'Sartre and Beauvoir developed existentialism together but not identically.'),
      lifeDial('hp-u9-9-3', 'Beauvoir', 'born', 'Beauvoir was born in Paris.', 2),
    ],
  },
  {
    id: 'hp-u9-9-4',
    title: 'Sisyphus',
    intro: 'Sort the responses to the absurd.',
    rounds: [
      sort('How does each response treat the absurd?', ['Escapes it', 'Lives with it'], [
        ['Physical suicide', 0],
        ['A leap to hope in another world', 0],
        ['Revolt: lucid refusal to give in', 1],
        ['Freedom from false hopes', 1],
        ['Passion for living as much as possible', 1],
      ], 'Camus rejects both suicide and “philosophical suicide” in favour of revolt, freedom and passion.'),
      chron('hp-u9-9-4', 'Order by birth, earliest first.', ['Sartre', 'Camus', 'Fanon'], 'All three wrote about Algeria and colonial violence.'),
      lifeDial('hp-u9-9-4', 'Camus', 'died', 'Camus died in a car accident, two years before Algerian independence.', 2),
    ],
  },

  /* ---------------- Unit 10: Phenomenology ---------------- */
  {
    id: 'hp-u10-10-1',
    title: 'To the Things Themselves',
    intro: 'Match Husserl’s terms and place him in time.',
    rounds: [
      match('Match each term to its meaning.', [
        ['Intentionality', 'Consciousness is always of something'],
        ['Epoché', 'Bracketing belief in the world’s existence'],
        ['Noema', 'The object as meant'],
        ['Lifeworld', 'The everyday world presupposed by science'],
      ], 'Husserl wanted a rigorous science of experience.'),
      chron('hp-u10-10-1', 'Order by birth, earliest first.', ['Frege', 'Husserl', 'Heidegger'], 'Frege and Husserl corresponded about logic; Heidegger was Husserl’s student.'),
      lifeDial('hp-u10-10-1', 'Husserl', 'born', 'Husserl was born in Prossnitz in Moravia.', 2),
    ],
  },
  {
    id: 'hp-u10-10-2',
    title: 'The Broken Hammer',
    intro: 'Match Heidegger’s terms and place him in time.',
    rounds: [
      match('Match each term to its meaning.', [
        ['Dasein', 'The being for whom being is an issue'],
        ['Ready-to-hand', 'Equipment as it shows up in use'],
        ['Thrownness', 'Finding oneself in an unchosen situation'],
        ['Das Man', 'Anonymous everyday conformity'],
      ], 'Heidegger starts from practical involvement, not detached observation.'),
      chron('hp-u10-10-2', 'Order by birth, earliest first.', ['Husserl', 'Heidegger', 'Merleau-Ponty'], 'Phenomenology passed from Husserl to Heidegger and into France.'),
      lifeDial('hp-u10-10-2', 'Heidegger', 'died', 'Heidegger is buried in his home town of Messkirch.', 2),
    ],
  },
  {
    id: 'hp-u10-10-3',
    title: 'The Lived Body',
    intro: 'Pick examples of embodied perception.',
    rounds: [
      pick('Which examples show the body schema extending beyond the skin?', [
        ['A blind person feels the kerb at the tip of the cane', true],
        ['A driver senses the car’s width when parking', true],
        ['A typist’s fingers find the keys without looking', true],
        ['Reading a ruler to measure a table', false],
      ], 'Merleau-Ponty: skilled bodies incorporate tools into their sense of what they can do.'),
      chron('hp-u10-10-3', 'Order by birth, earliest first.', ['Husserl', 'Sartre', 'Merleau-Ponty'], 'Merleau-Ponty was Sartre’s classmate and co-editor.'),
      lifeDial('hp-u10-10-3', 'Merleau-Ponty', 'died', 'Merleau-Ponty died suddenly while working on The Visible and the Invisible.', 2),
    ],
  },

  /* ---------------- Unit 11: Analytic Philosophy ---------------- */
  {
    id: 'hp-u11-11-1',
    title: 'The New Logic',
    intro: 'Size truth tables and match Frege’s and Russell’s ideas.',
    rounds: [
      dial({
        prompt: r`A truth table for n atomic sentences has $2^n$ rows. Find n for **32** rows.`,
        label: 'n', range: [1, 10], step: 1, start: 2,
        value: rows, target: 32, tol: 0.5,
        readout: (n) => `rows = ${rows(n)}`,
        reveal: (n) => `You chose n = ${n}. 2⁵ = 32.`,
        why: 'Each atom can be true or false, so rows double with every new atom.',
      }),
      match('Match each idea to its meaning.', [
        ['Sense and reference', 'Two names, one object, different modes of presentation'],
        ['Theory of descriptions', '“The F” as a claim that exactly one thing is F'],
        ['Logicism', 'Deriving arithmetic from logic'],
        ['Russell’s paradox', 'The set of all sets not members of themselves'],
      ], 'Frege and Russell made logic the main tool of analytic philosophy.'),
      chron('hp-u11-11-1', 'Order by birth, earliest first.', ['Frege', 'Russell', 'Wittgenstein'], 'Russell wrote to Frege about the paradox; Wittgenstein studied with Russell.'),
    ],
  },
  {
    id: 'hp-u11-11-2',
    title: 'Truth Functions',
    intro: 'Count truth functions and sort early from later Wittgenstein.',
    rounds: [
      dial({
        prompt: r`With n atoms there are $2^{2^n}$ different truth functions. Find n for **16**.`,
        label: 'n', range: [1, 4], step: 1, start: 3,
        value: truthFunctions, target: 16, tol: 1,
        readout: (n) => `truth functions = ${truthFunctions(n)}`,
        reveal: (n) => `You chose n = ${n}. Two atoms: 4 rows, each T or F, so 2⁴ = 16.`,
        why: 'The Tractatus treats every complex proposition as a truth function of elementary ones.',
      }),
      sort('Early (Tractatus) or later (Investigations)?', ['Early', 'Later'], [
        ['A proposition is a picture of a fact', 0],
        ['Logical truths are tautologies', 0],
        ['Whereof one cannot speak, thereof one must be silent', 0],
        ['Meaning is use', 1],
        ['Games share only family resemblances', 1],
        ['There cannot be a private language', 1],
      ], 'Wittgenstein turned from the logic of an ideal language to the practices of ordinary language.'),
      chron('hp-u11-11-2', 'Order by birth, earliest first.', ['Russell', 'Wittgenstein', 'Ryle'], 'Wittgenstein’s later work shaped Oxford ordinary-language philosophy.'),
    ],
  },
  {
    id: 'hp-u11-11-3',
    title: 'Verify or Discard',
    intro: 'Apply the verification principle.',
    rounds: [
      sort('How would a logical positivist classify each sentence?', ['Analytic', 'Empirically verifiable', 'Meaningless'], [
        ['All triangles have three sides', 0],
        ['Either it is raining or it is not', 0],
        ['Water boils at 100 °C at sea level', 1],
        ['There are mountains on the far side of the Moon', 1],
        ['The Absolute is beyond time', 2],
        ['The nothing itself nothings', 2],
      ], 'Positivists held that claims neither true by meaning nor testable by experience lack cognitive meaning.'),
      chron('hp-u11-11-3', 'Order by birth, earliest first.', ['Wittgenstein', 'Carnap', 'Ayer'], 'Ayer visited the Vienna Circle and brought its ideas to Britain.'),
      lifeDial('hp-u11-11-3', 'Carnap', 'born', 'Carnap was born near Wuppertal in Germany and later taught in Chicago and Los Angeles.', 2),
    ],
  },
  {
    id: 'hp-u11-11-4',
    title: 'Doing Things with Words',
    intro: 'Spot performatives and category mistakes.',
    rounds: [
      sort('What is it?', ['Performative', 'Statement', 'Category mistake'], [
        ['“I promise to come tomorrow.”', 0],
        ['“I name this ship the Queen Elizabeth.”', 0],
        ['“The cat is on the mat.”', 1],
        ['“Paris is in France.”', 1],
        ['“I’ve seen the colleges, but where is the university?”', 2],
        ['“Where in the brain is the mind located, as an extra thing?”', 2],
      ], 'Austin showed that some utterances do things; Ryle that some puzzles come from misplaced categories.'),
      chron('hp-u11-11-4', 'Order by birth, earliest first.', ['Ryle', 'Quine', 'Austin'], 'Quine visited Oxford, where Ryle and Austin led ordinary-language philosophy.'),
      lifeDial('hp-u11-11-4', 'Quine', 'died', 'Quine taught at Harvard for most of his life.', 2),
    ],
  },

  /* ---------------- Unit 12: Contemporary Philosophy ---------------- */
  {
    id: 'hp-u12-12-1',
    title: 'Minds and Machines',
    intro: 'Count the states of a network and sort theories of mind.',
    rounds: [
      dial({
        prompt: r`n binary units can be in $2^n$ joint states. Find n for **1024** states.`,
        label: 'n', range: [1, 20], step: 1, start: 4,
        value: rows, target: 1024, tol: 1,
        readout: (n) => `states = ${rows(n)}`,
        reveal: (n) => `You chose n = ${n}. 2¹⁰ = 1024.`,
        why: 'State spaces grow exponentially, which is one reason brains and networks can represent so much.',
      }),
      sort('Which theory says this?', ['Behaviourism', 'Identity theory', 'Functionalism'], [
        ['Pain is a disposition to wince and complain', 0],
        ['Mental words describe patterns of behaviour', 0],
        ['Pain is C-fibre firing', 1],
        ['Each mental state type is a brain state type', 1],
        ['Pain is whatever plays the pain role', 2],
        ['An octopus and a human can share a mental state in different hardware', 2],
      ], 'Functionalism answered identity theory with multiple realisability.'),
      pick('Which statements about the Chinese room are accurate?', [
        ['It aims to show that symbol manipulation is not sufficient for understanding', true],
        ['The “systems reply” says the whole room understands', true],
        ['It proves computers can never be useful', false],
        ['Searle denies that brains cause minds', false],
      ], 'The argument targets the claim that running the right program is enough for a mind.'),
    ],
  },
  {
    id: 'hp-u12-12-2',
    title: 'Knowers and Credibility',
    intro: 'Tell testimonial from hermeneutical injustice.',
    rounds: [
      sort('Which kind of epistemic injustice?', ['Testimonial', 'Hermeneutical'], [
        ['A woman’s report of a fault is ignored until a man repeats it', 0],
        ['A patient’s pain is discounted because of prejudice', 0],
        ['A witness is disbelieved because of their accent', 0],
        ['Victims could not name harassment before the concept spread', 1],
        ['A group lacks words for an experience because it was excluded from shaping concepts', 1],
      ], 'Fricker: testimonial injustice wrongs a speaker’s credibility; hermeneutical injustice leaves people without the concepts they need.'),
      match('Match each idea to its source.', [
        ['One is not born, but rather becomes, a woman', 'Beauvoir'],
        ['Intersectionality', 'Crenshaw'],
        ['Epistemic injustice', 'Fricker'],
        ['Virtue has no sex', 'Wollstonecraft'],
      ], 'Feminist philosophy builds on a long tradition.'),
      chron('hp-u12-12-2', 'Order by birth, earliest first.', ['Wollstonecraft', 'Beauvoir', 'Fanon'], 'Both Beauvoir and Fanon analysed how a group is made into “the Other”.'),
    ],
  },
  {
    id: 'hp-u12-12-3',
    title: 'Decolonising the Mind',
    intro: 'Match the ideas of Africana and decolonial philosophy.',
    rounds: [
      match('Match each idea to its source.', [
        ['Double consciousness', 'Du Bois'],
        ['The colonised psyche and new humanism', 'Fanon'],
        ['Conceptual decolonisation through translation', 'Wiredu'],
        ['Critique of ethnophilosophy', 'Hountondji'],
      ], 'These thinkers ask how colonialism shaped persons and concepts, and how to undo that.'),
      chron('hp-u12-12-3', 'Order by birth, earliest first.', ['Hegel', 'Sartre', 'Fanon'], 'Fanon reworked Hegel’s master–slave dialectic and answered Sartre.'),
      lifeDial('hp-u12-12-3', 'Fanon', 'born', 'Fanon was born in Martinique.', 2),
    ],
  },
  {
    id: 'hp-u12-12-4',
    title: 'Hard Cases',
    intro: 'Weigh QALYs and classify ethical reasons.',
    rounds: [
      dial({
        prompt: r`A treatment adds years at quality weight 0.8, giving $0.8 \times y$ QALYs. Set y for **8 QALYs**.`,
        label: 'y', unit: 'years', range: [0, 20], step: 0.5, start: 15,
        value: qaly, target: 8, tol: 0.1,
        readout: (y) => `QALYs = ${fmt(qaly(y), 1)}`,
        reveal: (y) => `You chose ${y} years. 10 × 0.8 = 8 QALYs.`,
        plot: plot([0, 20], [0, 16], 'years gained', 'QALYs', qaly, [8]),
        why: 'QALYs let health systems compare treatments, though critics worry the weights can undervalue disabled lives.',
      }),
      sort('Which theory does each reason come from?', ['Consequentialism', 'Deontology', 'Virtue ethics'], [
        ['Pull the lever: five lives outweigh one', 0],
        ['Give to whichever charity saves the most lives', 0],
        ['Never use a person merely as a means', 1],
        ['Keep your promise even if breaking it would help slightly more', 1],
        ['Do what a compassionate and just person would do', 2],
        ['Ask what this choice would make of your character', 2],
      ], 'Applied ethics often tests theories against cases as much as it applies them.'),
      pick('Which statements about Singer’s drowning child argument are accurate?', [
        ['Distance does not cancel the duty to prevent great harm at small cost', true],
        ['It concludes that giving to effective aid is required, not optional', true],
        ['It says only people nearby count morally', false],
        ['Critics object that it is too demanding', true],
      ], 'Singer’s argument is simple in form; its demandingness is the main debate.'),
    ],
  },
];
