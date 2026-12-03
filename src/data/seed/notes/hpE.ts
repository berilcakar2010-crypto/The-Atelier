import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * History of Philosophy Units 9–10: Existentialism and Phenomenology.
 * Every date and number in a numeric answer is listed and recomputed in
 * docs/verification/history_of_philosophy_check.py.
 */
export const hpE: NoteSpec[] = [
  /* ---------------- Unit 9: Existentialism ---------------- */
  {
    id: 'hp-u9-9-1',
    title: 'Kierkegaard',
    core: r`Søren Kierkegaard (1813–1855) insisted that the most important truths are not objective results but ways of existing that each person must choose. He is often called the first existentialist.

**Context.** Kierkegaard lived in Copenhagen when Hegel’s system dominated Danish theology and the state Lutheran church was comfortable and official. He wrote many books under pseudonyms, each presenting a different outlook, and attacked the established church at the end of his life.

**Central question.** What does it mean to become a self, and to become a Christian, in an age that treats both as already settled?

**Key ideas.** Three stages (or spheres) of existence: the aesthetic (living for pleasure and interest), the ethical (committing to duties and a life with others) and the religious (an individual relation to God). The move between them is a leap, not a deduction. “Truth is subjectivity”: what matters is how one relates to what one believes. Anxiety is “the dizziness of freedom”. Despair is failing to be oneself. In *Fear and Trembling*, Abraham’s willingness to sacrifice Isaac poses the question of a “teleological suspension of the ethical”.

**An argument.** Against Hegel: (1) a system can be complete only when existence is finished; (2) an existing person is never finished but always becoming; (3) so there can be a system of logic but not a system of existence; (4) so the individual’s choices cannot be absorbed into a system.

**Primary texts.** *Either/Or*; *Fear and Trembling*; *The Concept of Anxiety*; *Concluding Unscientific Postscript*; *The Sickness unto Death*.

**Objections and debates.** Does subjectivity make truth arbitrary? Is the teleological suspension of the ethical dangerous? Readers debate how far the pseudonyms speak for Kierkegaard.

**Connections.** Hegel (8.2); Nietzsche (9.2); Heidegger’s anxiety (10.2); Sartre (9.3); theology.`,
    terms: [
      ['Stages of existence', 'Aesthetic, ethical and religious ways of life.'],
      ['Leap of faith', 'A commitment that reason cannot compel.'],
      ['Subjectivity', 'The passionate, personal relation to truth.'],
      ['Anxiety', 'The dizziness of freedom before possibility.'],
      ['Despair', 'The failure to be oneself.'],
      ['Pseudonymous authorship', 'Writing as different personae to present different outlooks.'],
    ],
    math: [[r`\text{transitions} = \text{stages} - 1`, 'Moves between successive stages.']],
    example: {
      title: 'The aesthete',
      q: 'Someone changes friends, jobs and hobbies whenever they get bored. Which stage are they in, and what threatens them?',
      a: 'The aesthetic stage. Living for interest leads to boredom and, finally, despair, because nothing is chosen in a way that makes a self. The ethical stage begins with a lasting commitment.',
    },
    pitfall: ['Kierkegaard rejected reason altogether.', 'He used rigorous argument; he denied that reason alone could decide how to exist.'],
    extension: ['Abraham', 'Is Abraham a hero of faith or a would-be murderer? Set out both readings.'],
    checks: [
      { p: r`Kierkegaard lived 1813–1855. How many years did he live?`, hint: 'Subtract.', num: 42, tol: 0, why: '1855 − 1813 = 42 years.' },
      { p: r`Hegel died in 1831. How many years before Kierkegaard’s death (1855)?`, hint: 'Subtract.', num: 24, tol: 0, why: '1855 − 1831 = 24 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Kierkegaard (born 1813) than Hegel (born 1770)?`, 43, 0, '1813 − 1770 = 43 years.', 'Chronology'),
      nq('application', r`How many years older was Kierkegaard (born 1813) than Marx (born 1818)?`, 5, 0, '1818 − 1813 = 5 years.', 'Chronology'),
      nq('application', r`There are three stages of existence in a row. How many transitions between successive stages?`, 2, 0, '3 − 1 = 2.', 'Stages'),
      mc('concept', 'What does Kierkegaard mean by “truth is subjectivity”?', [
        ['What matters most is how one passionately relates to what one believes', 'Correct.'],
        ['Anything anyone believes is true', 'Not his claim.'],
        ['Science is false', 'He does not reject science.'],
        ['Truth is decided by majority', 'He opposes “the crowd”.'],
      ], 'The how of believing.', 'Truth'),
      mc('transfer', 'A student facing the choice of a career feels dizzy at the many possibilities. What does Kierkegaard call this?', [
        ['Anxiety, the dizziness of freedom', 'Correct.'],
        ['Despair', 'Failure to be oneself.'],
        ['Bad faith', 'Sartre.'],
        ['Ressentiment', 'Nietzsche.'],
      ], 'Anxiety and possibility.', 'Anxiety'),
      mc('interpretation', 'How should readers treat Kierkegaard’s pseudonyms?', [
        ['As voices he presents and tests, so their views cannot simply be attributed to him', 'Correct.'],
        ['As his exact views', 'He asked readers not to.'],
        ['As jokes without philosophical content', 'They are serious.'],
        ['As written by other people', 'He wrote them.'],
      ], 'Indirect communication.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u9-9-2',
    title: 'Nietzsche',
    core: r`Friedrich Nietzsche (1844–1900) diagnosed the crisis of values in a culture where “God is dead”, and asked how life could be affirmed without the old foundations.

**Context.** A brilliant classical philologist, Nietzsche became a professor at Basel at 24, left because of illness, wrote his major books as a wandering invalid, and collapsed mentally in 1889. His sister later edited his notes to serve nationalist and antisemitic causes he had opposed.

**Central question.** What happens to morality and meaning when belief in God and in a true world beyond this one collapses?

**Key ideas.** The death of God: European culture no longer really believes, but has not faced the consequences, so nihilism threatens. Genealogy of morals: “good and bad” (noble self-affirmation) versus “good and evil” (slave morality born of *ressentiment*, which calls the powerful evil). Will to power: life as self-overcoming and expansion. Perspectivism: there are no facts, only interpretations (though some are better than others). The Übermensch as an ideal of self-creation. Eternal recurrence: could you will to live your life again, infinitely, exactly as it was? *Amor fati*: love of fate.

**An argument.** The genealogy: (1) moral values have a history; (2) “good and evil” arose among the weak as a revenge on the strong; (3) a value’s origin in ressentiment raises the question whether it serves life; (4) so we must ask of every value what it does for life, rather than assuming it is simply true.

**Primary texts.** *The Birth of Tragedy*; *The Gay Science*; *Thus Spoke Zarathustra*; *Beyond Good and Evil*; *On the Genealogy of Morality*.

**Objections and debates.** Does genealogy commit the genetic fallacy? Is perspectivism self-refuting? How should we read his harsh remarks on women and democracy? Scholars stress that the Nazi use of Nietzsche distorted him.

**Connections.** Schopenhauer (8.3); Kierkegaard (9.1); Heidegger; Foucault’s genealogy; existentialism.`,
    terms: [
      ['Death of God', 'The collapse of belief that grounded Western values.'],
      ['Nihilism', 'The sense that the highest values devalue themselves.'],
      ['Ressentiment', 'Reactive resentment that revalues strength as evil.'],
      ['Will to power', 'Life’s drive to grow and overcome.'],
      ['Eternal recurrence', 'The thought of living one’s life again infinitely.'],
      ['Übermensch', 'The ideal of one who creates values.'],
    ],
    math: [[r`n! = n\times(n-1)\times\cdots\times 1`, 'Number of orders of n distinct states.']],
    example: {
      title: 'The demon’s question',
      q: 'A demon says you will live this exact life again, infinitely. Would you curse him or bless him?',
      a: 'Nietzsche offers the thought as a test of affirmation. To welcome it is to love one’s life as it is (amor fati), without needing another world to justify it.',
    },
    pitfall: ['Nietzsche celebrated the death of God.', 'He announced it as a dangerous event whose consequences people had not yet grasped.'],
    extension: ['Genealogy and truth', 'Does knowing where a value came from tell you whether it is valid? Use an example.'],
    checks: [
      { p: r`Nietzsche lived 1844–1900. How many years did he live?`, hint: 'Subtract.', num: 56, tol: 0, why: '1900 − 1844 = 56 years.' },
      { p: r`Marx died in 1883. How many years before Nietzsche’s death (1900)?`, hint: 'Subtract.', num: 17, tol: 0, why: '1900 − 1883 = 17 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Nietzsche (born 1844) than Kierkegaard (born 1813)?`, 31, 0, '1844 − 1813 = 31 years.', 'Chronology'),
      nq('application', r`Suppose a toy universe has 6 distinct states. In how many different orders could they occur?`, 720, 0, '6! = 720.', 'Recurrence'),
      nq('application', r`Schopenhauer died in 1860. How many years before Nietzsche’s death (1900)?`, 40, 0, '1900 − 1860 = 40 years.', 'Chronology'),
      mc('concept', 'What is slave morality, according to Nietzsche?', [
        ['A morality born of ressentiment that calls the strong “evil” and weakness “good”', 'Correct.'],
        ['The morality of actual slaves only', 'It is a type, not a legal status.'],
        ['Kant’s categorical imperative', 'Related in his view, but not the definition.'],
        ['A morality of noble self-affirmation', 'That is master morality.'],
      ], 'Reactive valuation.', 'Genealogy'),
      mc('transfer', 'Someone asks whether they would accept reliving their whole life exactly. Which idea is being used as a test?', [
        ['Eternal recurrence', 'Correct.'],
        ['The will to power', 'Related but different.'],
        ['The genealogy of morals', 'Historical method.'],
        ['The leap of faith', 'Kierkegaard.'],
      ], 'Affirmation test.', 'Recurrence'),
      mc('interpretation', 'Was Nietzsche a proto-Nazi?', [
        ['Most scholars say no: he attacked antisemitism and German nationalism, and his sister distorted his work, though some passages remain troubling', 'Correct.'],
        ['Yes, clearly', 'Ignores his explicit views.'],
        ['He had no political views', 'He wrote about politics.'],
        ['The question cannot be studied', 'It has been studied extensively.'],
      ], 'Distortion and difficulty.', 'Reception', 3),
    ],
  },
  {
    id: 'hp-u9-9-3',
    title: 'Sartre and Beauvoir',
    core: r`Jean-Paul Sartre (1905–1980) and Simone de Beauvoir (1908–1986) made existentialism a public philosophy in post-war France: we are condemned to be free and responsible for what we make of ourselves.

**Context.** Both studied at the École normale supérieure, lived through the German occupation and wrote novels, plays and essays as well as philosophy. They were lifelong partners and intellectual collaborators.

**Central question.** If there is no fixed human nature, how should we live and what do we owe one another?

**Key ideas.** Sartre: existence precedes essence; there is no human nature given in advance, so we define ourselves through choices. We are “condemned to be free”. Bad faith is lying to oneself about one’s freedom, as the waiter who plays at being a waiter as if it were his fixed nature. The look of the other makes me an object. Beauvoir: freedom is always situated, and my freedom requires willing others’ freedom (*The Ethics of Ambiguity*); “one is not born, but rather becomes, a woman”; woman has been constructed as the Other to man.

**An argument.** Beauvoir: (1) there is no feminine essence fixed by biology; (2) what counts as “woman” is shaped by upbringing, myth, economics and law; (3) these make woman the Other, defined relative to man; (4) so women’s situation is not destiny and can be changed.

**Primary texts.** Sartre, *Being and Nothingness*; *Existentialism Is a Humanism*; *Nausea*. Beauvoir, *The Ethics of Ambiguity*; *The Second Sex*.

**Objections and debates.** Is Sartre’s radical freedom compatible with oppression and poverty? Beauvoir’s stress on situation answers part of this. Later feminists debated her account of the body and her treatment of motherhood.

**Connections.** Kierkegaard (9.1); Heidegger (10.2); Hegel’s master–slave (8.2); feminist philosophy (12.2); Fanon (12.3).`,
    terms: [
      ['Existence precedes essence', 'We exist first and define ourselves by choices.'],
      ['Bad faith', 'Self-deception about one’s freedom.'],
      ['Condemned to be free', 'Freedom we cannot escape, with full responsibility.'],
      ['The Other', 'The one defined as other than the norm (Beauvoir).'],
      ['Situation', 'The concrete conditions within which freedom acts.'],
      ['Ambiguity', 'Being both free subject and object in the world.'],
    ],
    math: [[r`\text{age gap} = \text{later birth} - \text{earlier birth}`, 'Difference in birth years.']],
    example: {
      title: 'The waiter',
      q: 'A café waiter moves a little too precisely, as if he were a waiter the way a table is a table. What is Sartre’s diagnosis?',
      a: 'He is in bad faith: playing at being a fixed thing to escape the anxiety of being free to be otherwise.',
    },
    pitfall: ['Existentialism says anything goes.', 'Sartre and Beauvoir stress responsibility: in choosing for myself I affirm values for others, and my freedom requires theirs.'],
    extension: ['Freedom and oppression', 'Can a person under oppression be “condemned to be free”? Compare Sartre and Beauvoir.'],
    checks: [
      { p: r`Sartre lived 1905–1980. How many years did he live?`, hint: 'Subtract.', num: 75, tol: 0, why: '1980 − 1905 = 75 years.' },
      { p: r`Beauvoir lived 1908–1986. How many years did she live?`, hint: 'Subtract.', num: 78, tol: 0, why: '1986 − 1908 = 78 years.' },
    ],
    qs: [
      nq('application', r`How many years older was Sartre (born 1905) than Beauvoir (born 1908)?`, 3, 0, '1908 − 1905 = 3 years.', 'Chronology'),
      nq('application', r`How many years did Beauvoir (died 1986) outlive Sartre (died 1980)?`, 6, 0, '1986 − 1980 = 6 years.', 'Chronology'),
      nq('application', r`Frantz Fanon was born in 1925. How many years after Sartre (1905)?`, 20, 0, '1925 − 1905 = 20 years.', 'Chronology'),
      mc('concept', 'What does “existence precedes essence” mean?', [
        ['Humans have no predefined nature; they define themselves through choices', 'Correct.'],
        ['Humans have a fixed nature', 'The opposite.'],
        ['Objects exist before they are made', 'Confused.'],
        ['Essence does not exist at all', 'Essence is made, not denied.'],
      ], 'Self-definition.', 'Existentialism'),
      mc('transfer', 'Someone says, “I can’t help being lazy; that’s just who I am.” Which concept applies?', [
        ['Bad faith', 'Correct.'],
        ['Authenticity', 'The opposite.'],
        ['Will to power', 'Nietzsche.'],
        ['The general will', 'Rousseau.'],
      ], 'Denying freedom.', 'Bad faith'),
      mc('interpretation', 'Is Beauvoir simply applying Sartre’s philosophy?', [
        ['No: scholars now see her as an original philosopher whose ideas of situation and the Other changed existentialism', 'Correct.'],
        ['Yes, she only repeated him', 'An outdated reading.'],
        ['She rejected existentialism', 'She developed it.'],
        ['She wrote only novels', 'She wrote major philosophy.'],
      ], 'Original contribution.', 'Reception', 3),
    ],
  },
  {
    id: 'hp-u9-9-4',
    title: 'Camus',
    core: r`Albert Camus (1913–1960) explored the absurd: the clash between our demand for meaning and the silent world. He asked whether, given the absurd, life is worth living, and answered with revolt, freedom and passion.

**Context.** Born in French Algeria to a poor family, Camus worked as a journalist, edited the Resistance paper *Combat*, won the Nobel Prize for Literature and died in a car accident, two years before Algeria became independent. He rejected the label “existentialist”.

**Central question.** Is suicide the only serious philosophical problem? If life has no given meaning, how should we live?

**Key ideas.** The absurd arises from the relation between a mind that wants clarity and a world that does not answer. Three responses: physical suicide (escaping the question), philosophical suicide (a leap to hope, as in Kierkegaard) and revolt (living with the absurd lucidly). Sisyphus, condemned to roll a boulder uphill forever, is the absurd hero: “one must imagine Sisyphus happy”. In *The Rebel*, revolt affirms a shared human value (“I rebel, therefore we exist”) and must limit itself, which is why Camus criticised revolutionary violence that justifies murder by history.

**An argument.** (1) The absurd is a relation between mind and world; (2) suicide abolishes one term and so abolishes the absurd rather than facing it; (3) hope in another world does the same by abolishing the world’s silence; (4) so the honest response is to keep both terms: revolt, freedom and passion.

**Primary texts.** *The Myth of Sisyphus*; *The Stranger*; *The Plague*; *The Rebel*.

**Objections and debates.** His quarrel with Sartre over *The Rebel* and communism; his position on Algeria, where he sought a federal solution and opposed terror on both sides, was criticised by supporters of independence.

**Connections.** Kierkegaard (9.1); Nietzsche’s amor fati (9.2); Sartre (9.3); Fanon and Algeria (12.3).`,
    terms: [
      ['The absurd', 'The clash between the human demand for meaning and the silent world.'],
      ['Revolt', 'Lucid refusal to accept or escape the absurd.'],
      ['Philosophical suicide', 'Escaping the absurd through a leap of hope.'],
      ['Sisyphus', 'The absurd hero who keeps rolling his boulder.'],
      ['Measure', 'Camus’ ideal of limits on revolt.'],
      ['Lucidity', 'Clear awareness without illusion.'],
    ],
    math: [[r`\text{trips} = \frac{\text{total time}}{\text{time per trip}}`, 'Repeated cycles in a fixed time.']],
    example: {
      title: 'Sisyphus happy?',
      q: 'Why does Camus say we must imagine Sisyphus happy?',
      a: 'On the walk down, Sisyphus is conscious of his fate and owns it. By scorning the gods and embracing his task, he makes his fate his own; “the struggle itself towards the heights is enough to fill a man’s heart.”',
    },
    pitfall: ['Camus recommends suicide because life is meaningless.', 'He argues against suicide; the absurd should be lived, not escaped.'],
    extension: ['The Plague', 'How does Dr Rieux in The Plague act out revolt without hope of final victory?'],
    checks: [
      { p: r`Camus lived 1913–1960. How many years did he live?`, hint: 'Subtract.', num: 47, tol: 0, why: '1960 − 1913 = 47 years.' },
      { p: r`Algeria became independent in 1962. How many years after Camus’ death (1960)?`, hint: 'Subtract.', num: 2, tol: 0, why: '1962 − 1960 = 2 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Camus (born 1913) than Sartre (born 1905)?`, 8, 0, '1913 − 1905 = 8 years.', 'Chronology'),
      nq('application', r`Suppose each of Sisyphus’ climbs takes 3 hours and each descent 1 hour. How many full cycles in 24 hours?`, 6, 0, '24 / (3 + 1) = 6.', 'Sisyphus'),
      nq('application', r`How many years did Sartre (died 1980) outlive Camus (died 1960)?`, 20, 0, '1980 − 1960 = 20 years.', 'Chronology'),
      mc('concept', 'What is the absurd for Camus?', [
        ['The confrontation between our demand for meaning and an unresponsive world', 'Correct.'],
        ['The world itself, which is ridiculous', 'It is a relation, not the world alone.'],
        ['Human stupidity', 'Not his meaning.'],
        ['A literary style', 'It is a philosophical concept.'],
      ], 'A relation.', 'Absurd'),
      mc('transfer', 'A nurse keeps caring for patients during an epidemic, knowing she cannot defeat it for good. Which Camusian attitude is this?', [
        ['Revolt without final hope', 'Correct.'],
        ['Philosophical suicide', 'The opposite.'],
        ['Bad faith', 'Sartre.'],
        ['Ressentiment', 'Nietzsche.'],
      ], 'Lucid action.', 'Revolt'),
      mc('interpretation', 'Camus was criticised over his stance on Algerian independence. What is a balanced assessment?', [
        ['He opposed terror on all sides and hoped for a federal solution; critics argue this underestimated colonial injustice, defenders stress his humanism', 'Correct.'],
        ['He fully supported colonial rule', 'Too simple.'],
        ['He supported the FLN’s methods', 'He opposed terror.'],
        ['He never spoke about Algeria', 'He wrote about it often.'],
      ], 'Contested position.', 'Debate', 3),
    ],
  },

  /* ---------------- Unit 10: Phenomenology ---------------- */
  {
    id: 'hp-u10-10-1',
    title: 'Husserl',
    core: r`Edmund Husserl (1859–1938) founded phenomenology, the careful description of experience as it is lived, in order to give philosophy and science a rigorous foundation.

**Context.** Trained as a mathematician, Husserl turned to the foundations of logic and then to consciousness. He taught at Göttingen and Freiburg. As a man of Jewish origin he was excluded from university life by the Nazi regime in his last years.

**Central question.** How do things show up in consciousness, and how can we describe experience without presupposing theories about it?

**Key ideas.** Intentionality: all consciousness is consciousness of something. The epoché (“bracketing”): suspend the natural attitude’s belief in the world’s existence to attend to how things appear. Noesis (the act) and noema (the object as meant). Eidetic variation: imagine variations of an object to find what is essential to it. Time-consciousness: each present moment holds retention of the just-past and protention of the about-to-come, like hearing a melody. The lifeworld (*Lebenswelt*): the everyday world of experience on which science depends.

**An argument.** Against psychologism: (1) laws of logic are necessary and exact; (2) psychological laws about how people actually think are empirical and vague; (3) what is necessary cannot be derived from what is empirical; (4) so logic is not a branch of psychology.

**Primary texts.** *Logical Investigations*; *Ideas I*; *Cartesian Meditations*; *The Crisis of European Sciences*.

**Objections and debates.** Can we really bracket the world? Is phenomenology a kind of introspection? Heidegger and Merleau-Ponty argued that we are always already embedded in the world in ways bracketing hides.

**Connections.** Descartes (6.1); Frege on psychologism (11.1); Heidegger (10.2); Merleau-Ponty (10.3); cognitive science (12.1).`,
    terms: [
      ['Phenomenology', 'The study of structures of experience as lived.'],
      ['Intentionality', 'Consciousness is always directed at something.'],
      ['Epoché', 'Bracketing the natural belief in the world.'],
      ['Noema', 'The object as it is meant in experience.'],
      ['Retention and protention', 'The just-past and about-to-come held in the present.'],
      ['Lifeworld', 'The everyday world presupposed by science.'],
    ],
    math: [[r`\text{age} = \text{event year} - \text{birth year}`, 'Age at an event.']],
    example: {
      title: 'Hearing a melody',
      q: 'Why can we hear a melody, rather than only one note at a time?',
      a: 'Each present note is heard with the just-past notes still retained and the next notes anticipated. Consciousness has a temporal thickness, so the melody appears as a whole unfolding in time.',
    },
    pitfall: ['Bracketing means denying the world exists.', 'It suspends judgement about existence to examine how the world appears; nothing is denied.'],
    extension: ['A cup', 'Describe a cup using eidetic variation. Which features can you vary without it ceasing to be a cup?'],
    checks: [
      { p: r`Husserl lived 1859–1938. How many years did he live?`, hint: 'Subtract.', num: 79, tol: 0, why: '1938 − 1859 = 79 years.' },
      { p: r`How many years did Husserl (died 1938) outlive Nietzsche (died 1900)?`, hint: 'Subtract.', num: 38, tol: 0, why: '1938 − 1900 = 38 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Husserl (born 1859) than Nietzsche (born 1844)?`, 15, 0, '1859 − 1844 = 15 years.', 'Chronology'),
      nq('application', r`How many years younger was Husserl (born 1859) than Frege (born 1848)?`, 11, 0, '1859 − 1848 = 11 years.', 'Chronology'),
      nq('application', r`How old was Husserl (born 1859) in 1900?`, 41, 0, '1900 − 1859 = 41.', 'Chronology'),
      mc('concept', 'What is intentionality?', [
        ['The directedness of consciousness towards an object', 'Correct.'],
        ['Acting on purpose', 'Everyday sense.'],
        ['The will to power', 'Nietzsche.'],
        ['Bad faith', 'Sartre.'],
      ], 'Consciousness of something.', 'Phenomenology'),
      mc('transfer', 'A researcher asks patients to describe how pain feels and changes, setting aside medical theories for now. Which method is this closest to?', [
        ['The phenomenological epoché', 'Correct.'],
        ['Ockham’s razor', 'Parsimony.'],
        ['Hume’s fork', 'Classification.'],
        ['Dialectic', 'Hegel.'],
      ], 'Bracketing theories.', 'Method'),
      mc('interpretation', 'Heidegger argued Husserl’s bracketing loses our practical involvement in the world. How should we weigh this?', [
        ['It is a major internal critique that reshaped phenomenology, though Husserl’s later lifeworld work moves towards it', 'Correct.'],
        ['It refuted phenomenology', 'Phenomenology continued.'],
        ['It is irrelevant', 'It changed the field.'],
        ['Husserl agreed fully', 'He did not.'],
      ], 'Critique within the tradition.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u10-10-2',
    title: 'Heidegger',
    core: r`Martin Heidegger (1889–1976) reopened the “question of being” by analysing the kind of being we ourselves are, *Dasein*, whose existence is care, worldly involvement and being-towards-death.

**Context.** Heidegger was Husserl’s student and successor at Freiburg. *Being and Time* made him famous. He joined the Nazi party in 1933 as rector of Freiburg, a fact that, with his later private notebooks, remains central to how he is read.

**Central question.** What does it mean to be, and how has Western philosophy forgotten this question?

**Key ideas.** Dasein is being-in-the-world, not a mind looking at objects. Things show up first as ready-to-hand equipment (a hammer in use) and only when they break as present-at-hand objects. Care (*Sorge*) structures existence. We are “thrown” into a situation not of our choosing. In everyday life we lose ourselves in “the they” (*das Man*). Anxiety and being-towards-death individualise us and make authenticity possible. Later Heidegger: technology “enframes” everything as a resource; poetry and dwelling offer other ways of letting things be.

**An argument.** Against the spectator view: (1) in skilled use, I do not notice the hammer as an object with properties; (2) it shows up only when it breaks or is missing; (3) so practical involvement comes before detached observation; (4) so a theory starting from a subject facing objects misdescribes our basic way of being.

**Primary texts.** *Being and Time*; *What Is Metaphysics?*; *The Question Concerning Technology*; *Letter on Humanism*.

**Objections and debates.** How far is his philosophy bound up with his politics? Is the jargon necessary? Analytic critics (Carnap) attacked “the nothing nothings” as meaningless.

**Connections.** Husserl (10.1); Kierkegaard (9.1); Sartre (9.3); Merleau-Ponty (10.3); Carnap (11.3); embodied cognition (12.1).`,
    terms: [
      ['Dasein', 'The being for whom being is an issue: us.'],
      ['Being-in-the-world', 'Existence as involvement, not detached observation.'],
      ['Ready-to-hand', 'Equipment as it shows up in use.'],
      ['Thrownness', 'Finding oneself in a situation not chosen.'],
      ['Das Man (the they)', 'Anonymous everyday conformity.'],
      ['Being-towards-death', 'Facing one’s own mortality as one’s own.'],
    ],
    math: [[r`\text{span} = \text{later year} - \text{earlier year}`, 'Years between two events.']],
    example: {
      title: 'The broken hammer',
      q: 'You are hammering a nail and the head flies off. What changes in how the hammer appears?',
      a: 'In use it was transparent, part of the task. Broken, it suddenly stands out as an object with a weight and a crack. Heidegger says this shows practical involvement comes first.',
    },
    pitfall: ['Being-towards-death means being obsessed with dying.', 'It means owning one’s finite existence, which frees one from simply following “the they”.'],
    extension: ['Technology', 'Describe a river as a power company sees it and as a poet sees it. What is Heidegger’s point?'],
    checks: [
      { p: r`Heidegger lived 1889–1976. How many years did he live?`, hint: 'Subtract.', num: 87, tol: 0, why: '1976 − 1889 = 87 years.' },
      { p: r`How many years younger was Heidegger (born 1889) than Husserl (born 1859)?`, hint: 'Subtract.', num: 30, tol: 0, why: '1889 − 1859 = 30 years.' },
    ],
    qs: [
      nq('application', r`How many years did Heidegger (died 1976) outlive Husserl (died 1938)?`, 38, 0, '1976 − 1938 = 38 years.', 'Chronology'),
      nq('application', r`How many years older was Heidegger (born 1889) than Sartre (born 1905)?`, 16, 0, '1905 − 1889 = 16 years.', 'Chronology'),
      nq('application', r`How old was Heidegger (born 1889) when the Second World War ended (1945)?`, 56, 0, '1945 − 1889 = 56.', 'Chronology'),
      mc('concept', 'What is the difference between ready-to-hand and present-at-hand?', [
        ['Things in practical use versus things observed as detached objects', 'Correct.'],
        ['Cheap versus expensive tools', 'Not the point.'],
        ['Mental versus physical objects', 'Not his distinction.'],
        ['Past versus present', 'Not temporal.'],
      ], 'Use before observation.', 'Being-in-the-world'),
      mc('transfer', 'Someone chooses clothes, opinions and music only because “that’s what people do”. Which concept fits?', [
        ['Das Man (the they)', 'Correct.'],
        ['Thrownness', 'Related but different.'],
        ['Ready-to-hand', 'About equipment.'],
        ['Epoché', 'Husserl.'],
      ], 'Anonymous conformity.', 'Authenticity'),
      mc('interpretation', 'How should students handle Heidegger’s Nazi involvement?', [
        ['Study it openly and ask how far it shaped his ideas, without either ignoring it or dismissing all his work unread', 'Correct.'],
        ['Ignore it as irrelevant', 'Scholars disagree that it is irrelevant.'],
        ['Refuse to read him at all', 'Prevents informed judgement.'],
        ['Deny it happened', 'It is documented.'],
      ], 'Critical engagement.', 'Ethics of reading', 3),
    ],
  },
  {
    id: 'hp-u10-10-3',
    title: 'Merleau-Ponty',
    core: r`Maurice Merleau-Ponty (1908–1961) placed the living body at the centre of phenomenology: we perceive and understand the world as embodied beings, not as minds attached to machines.

**Context.** A classmate of Sartre and Beauvoir, Merleau-Ponty co-edited *Les Temps modernes*, drew heavily on psychology and neurology (including studies of brain-injured patients and of phantom limbs) and held a chair at the Collège de France.

**Central question.** What is perception, and what role does the body play in it?

**Key ideas.** The lived body (*corps propre*) is not an object I have but the way I am in the world. Motor intentionality: my body “knows” how to reach for a cup before I think about it. The body schema: an implicit sense of posture and possibilities that tools can extend (a blind person’s cane). Perception has primacy: thought grows from a pre-reflective contact with the world. Ambiguity: we are neither pure subjects nor pure objects. Later: “flesh” as the shared fabric of perceiver and perceived; touching one hand with the other shows that touching and being touched reverse.

**An argument.** The phantom limb: (1) amputees can feel a limb that is gone; (2) a purely physiological account (signals from nerves) cannot explain why the phantom depends on the person’s situation and emotions; (3) a purely psychological account (a memory) cannot explain its bodily insistence; (4) so the body is a lived “I can” towards the world, which neither account captures alone.

**Primary texts.** *Phenomenology of Perception*; *The Structure of Behaviour*; *The Visible and the Invisible*; *Eye and Mind*.

**Objections and debates.** Is his account universal, or does it assume a particular able body? Feminist and disability scholars (Iris Marion Young, “Throwing like a girl”) extended and criticised it.

**Connections.** Husserl and Heidegger (10.1–10.2); Beauvoir (9.3); embodied cognition (12.1); feminist philosophy (12.2).`,
    terms: [
      ['Lived body', 'The body as the subject of perception and action.'],
      ['Motor intentionality', 'Bodily directedness towards tasks without explicit thought.'],
      ['Body schema', 'The implicit sense of posture and possible action.'],
      ['Primacy of perception', 'Perception as the ground of thought.'],
      ['Flesh', 'The shared fabric of perceiver and perceived.'],
      ['Ambiguity', 'Being both subject and object.'],
    ],
    math: [[r`\text{span} = \text{later year} - \text{earlier year}`, 'Years between two events.']],
    example: {
      title: 'The blind person’s cane',
      q: 'A blind person feels the kerb “at the tip of the cane”, not in the palm. What does this show?',
      a: 'The body schema extends into the tool. Perception happens where the body’s practical reach ends, which shows that the lived body is not limited to the skin.',
    },
    pitfall: ['Merleau-Ponty denied that the body is physical.', 'He accepted physiology; he argued that the body is also lived, and that this cannot be reduced to mechanism.'],
    extension: ['Learning to type', 'Describe how your fingers “know” the keyboard. Where is that knowledge?'],
    checks: [
      { p: r`Merleau-Ponty lived 1908–1961. How many years did he live?`, hint: 'Subtract.', num: 53, tol: 0, why: '1961 − 1908 = 53 years.' },
      { p: r`How many years after Husserl’s death (1938) did Merleau-Ponty die (1961)?`, hint: 'Subtract.', num: 23, tol: 0, why: '1961 − 1938 = 23 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Merleau-Ponty (born 1908) than Husserl (born 1859)?`, 49, 0, '1908 − 1859 = 49 years.', 'Chronology'),
      nq('application', r`How many years did Beauvoir (died 1986) outlive Merleau-Ponty (died 1961)?`, 25, 0, '1986 − 1961 = 25 years.', 'Chronology'),
      nq('application', r`How old was Merleau-Ponty (born 1908) when Husserl died (1938)?`, 30, 0, '1938 − 1908 = 30.', 'Chronology'),
      mc('concept', 'What is the lived body?', [
        ['The body as the subject through which we perceive and act', 'Correct.'],
        ['The body as an object studied by anatomy only', 'Only one side.'],
        ['The soul', 'Not dualist.'],
        ['A machine controlled by the mind', 'He rejects this picture.'],
      ], 'Embodied subjectivity.', 'Body'),
      mc('transfer', 'A skilled driver feels the size of the car when parking without measuring. Which idea fits?', [
        ['The body schema extending into the tool', 'Correct.'],
        ['Bad faith', 'Sartre.'],
        ['Epoché', 'Husserl.'],
        ['Thrownness', 'Heidegger.'],
      ], 'Extended body schema.', 'Perception'),
      mc('interpretation', 'Iris Marion Young argued that many women learn to move with inhibited intentionality. How does this relate to Merleau-Ponty?', [
        ['It uses his framework while showing that the lived body is shaped by gendered situations he did not discuss', 'Correct.'],
        ['It rejects phenomenology', 'It uses it.'],
        ['It repeats him exactly', 'It adds something new.'],
        ['It is about biology only', 'It is about social situation.'],
      ], 'Extension and critique.', 'Debate', 3),
    ],
  },
];
