import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Evolutionary Biology Units 1–3: selection, drift and gene flow, and adaptation. */
export const evoA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'evo-u1-1-1',
    title: 'Variation, Heritability and the Breeder’s Equation',
    core: r`**Selection needs three things, and the third is the one that fails.** For a population to change by natural selection there must be variation in a trait, that variation must affect survival or reproduction, and it must be **heritable**. The first two are usually easy to demonstrate. The third is where most adaptive stories collapse, because a trait can vary, matter enormously, and still not be passed on — in which case selection acts every generation and nothing happens.

**One equation does the quantitative work.** Split the phenotypic variance $V_P$ into the additive genetic part $V_A$ and everything else. The **narrow-sense heritability** is their ratio, $h^2 = V_A/V_P$ — the fraction of variation that parents transmit. Now define the **selection differential** $S$ as the difference between the mean of the breeders and the mean of the population they came from. The **breeder's equation** then predicts the change in the next generation's mean:

$$R = h^2 S$$

With a heritability of 0.5 and a selection differential of 4 cm, the response is 2 cm. Run it backwards and the same equation estimates heritability from a selection experiment: a 4 cm differential producing a 1.2 cm response implies $h^2 = 0.3$. That is the whole of quantitative genetics in a line, and almost all of animal and plant breeding rests on it.

**Heritability is a property of a population, not of a trait.** It is a ratio of variances, so it changes when either changes. Human height has a heritability near 0.8 in a well-fed population and much lower in one where some children are malnourished — not because the genes differ but because the environmental variance is larger. A heritability of zero does not mean a trait has no genetic basis: it means everyone has the same genes for it, which is what you would expect of a trait that selection has already fixed. Number of fingers is almost perfectly genetic and almost perfectly unheritable in that sense.

**The response is additive, and that is why it accumulates.** A response of 2 cm per generation sustained for ten generations gives 20 cm, which is how artificial selection produces results so far outside the original range — the Illinois corn oil experiment ran for over a century and left the starting range behind within twenty generations. What eventually stops it is the exhaustion of additive variance, or a correlated response that becomes intolerable: selection on one trait drags others with it, because the same alleles affect several.

**Measuring heritability honestly is hard.** Parent-offspring regression, sib analysis and twin comparisons all confound shared genes with shared environments, and family members share both. The cleanest estimate comes from the breeder's equation applied to an actual selection experiment, because the response is the thing the heritability is supposed to predict — which is why a heritability quoted without saying how it was measured deserves suspicion.`,
    terms: [
      ['Heritable variation', 'Variation in a trait that is transmitted from parents to offspring.'],
      ['Narrow-sense heritability', 'The additive genetic share of phenotypic variance, which is what predicts a response to selection.'],
      ['Selection differential', 'The difference between the mean of the breeders and the mean of the whole population.'],
      ['Response to selection', 'The change in the population mean in the next generation.'],
      ['Breeder’s equation', 'R = h²S, the response as heritability times the selection differential.'],
    ],
    math: [
      [r`h^2=\frac{V_A}{V_P}`, 'Narrow-sense heritability as a ratio of variances.'],
      [r`R=h^2S`, 'The breeder’s equation.'],
    ],
    example: {
      title: 'One generation of selection',
      q: 'A trait has a heritability of 0.5, and the breeders are 4 cm above the population mean. What happens in the next generation?',
      a: r`$R = 0.5\times4 = 2$ cm. The offspring mean sits 2 cm above the parental population mean — halfway to the breeders, which is exactly what a heritability of a half says.`,
    },
    pitfall: ['“A highly heritable trait cannot be changed by the environment.”', 'Heritability says how much of the *variation present in this population* is transmitted; it says nothing about what an environmental change would do. Height is highly heritable and rose by more than ten centimetres across Europe in a century, with no genetic change at all.'],
    extension: ['Why a heritability of zero does not mean “no genes involved”', 'Heritability is a ratio of variances, and a variance needs variation. A trait that every member of the population shares — five digits on a hand, a four-chambered heart — has no phenotypic variance to partition, so its heritability is undefined or zero even though it is entirely genetically specified. A zero heritability is therefore often the signature of past selection having already finished its work, not of a trait that genes do not touch.'],
    checks: [
      { p: 'A trait has a narrow-sense heritability of 0.5 and the breeders are 4 cm above the population mean. What is the response, in cm?', hint: 'Heritability times the differential.', num: 2, tol: 0.05, why: '0.5 × 4 = 2 cm.' },
      { p: 'A 4 cm selection differential produced a response of 1.2 cm. What heritability does that imply?', hint: 'Run the same equation backwards.', num: 0.3, tol: 0.01, why: '1.2/4 = 0.30.' },
    ],
    qs: [
      nq('application', 'A trait has an additive genetic variance of 6 and a phenotypic variance of 16. What is its narrow-sense heritability?', 0.375, 0.005, r`$6/16 = 0.375$.`, 'Narrow-sense heritability'),
      nq('application', 'A response of 2 cm per generation is sustained for ten generations. How far, in cm, has the mean moved?', 20, 0.2, r`$2\times10 = 20$ cm, as long as additive variance lasts.`, 'Response to selection'),
      nq('application', 'The population mean is 100 g and the breeders average 108 g. What is the selection differential, in g?', 8, 0.1, r`$108-100 = 8$ g.`, 'Selection differential'),
      mc('concept', 'What does narrow-sense heritability actually measure?', [
        ['The share of phenotypic variance in this population that is additive genetic', 'Correct — it is a ratio of variances, specific to the population measured.'],
        ['The proportion of a trait caused by genes', 'A trait is not made of proportions of causes; variance can be partitioned, a trait cannot.'],
        ['How strongly selection acts on a trait', 'That is the selection differential.'],
        ['Whether a trait is genetically determined', 'A fully determined trait with no variation has a heritability of zero.'],
      ], 'Heritability is about variation, not about a trait.', 'Narrow-sense heritability'),
      mc('transfer', 'A population is moved to a far more variable environment and the heritability of a trait drops, with no genetic change. Why?', [
        ['The environmental variance has risen, so the additive share of the total has fallen', 'Correct — the numerator is unchanged and the denominator has grown.'],
        ['The genes for the trait have stopped being expressed', 'Nothing in the scenario changes expression.'],
        ['Additive genetic variance has fallen', 'It is stated to be unchanged.'],
        ['Heritability cannot change without genetic change', 'It changes whenever either variance changes.'],
      ], 'Both halves of the ratio can move.', 'Heritable variation'),
      mc('interpretation', 'A long artificial selection experiment finally stops responding. What are the two standard explanations?', [
        ['Additive variance has been exhausted, or a correlated response has become intolerable', 'Correct — either the fuel runs out or something else breaks first.'],
        ['The trait has reached a physical maximum', 'Sometimes true, but limits are usually reached well before any physical bound.'],
        ['Heritability has risen to one', 'A heritability of one would make the response maximal, not zero.'],
        ['Selection has stopped being applied', 'The experiment continues to apply it.'],
      ], 'A response needs variance to act on and no worse cost elsewhere.', 'Breeder’s equation'),
    ],
  },
  {
    id: 'evo-u1-1-2',
    title: 'Fitness, Selection Coefficients and the Rate of Change',
    core: r`**Fitness is a ratio, and a small one goes a long way.** **Relative fitness** is a genotype's contribution to the next generation divided by the best genotype's, so the fittest has $w = 1$ by construction and every other genotype has $w = 1 - s$, where $s$ is its **selection coefficient**. A genotype producing 95 % as many surviving offspring has $s = 0.05$ — a difference no field study could detect in a single season, and one that is overwhelming over a thousand generations.

**How fast an allele spreads.** For a haploid or an additive locus, the change in frequency per generation is

$$\Delta p = \frac{s\,p(1-p)}{1+sp}$$

which at $s = 0.05$ and $p = 0.5$ is 0.0122 per generation. The shape matters more than the number: the change is proportional to $p(1-p)$, so it is fastest when the allele is at intermediate frequency and painfully slow at both ends. Integrating gives the time to go from $p_i$ to $p_f$:

$$t = \frac{1}{s}\ln\frac{p_f(1-p_i)}{p_i(1-p_f)}$$

At $s = 0.01$, going from 1 % to 99 % takes about 919 generations. For a species with a generation time of a year that is nine centuries, which is why selection coefficients of a per cent are invisible to observation and decisive in the fossil record.

**A beneficial mutation usually dies anyway.** A new allele starts as a single copy, and single copies are mostly lost to the accident of who leaves offspring. The classical result is that a beneficial mutation's probability of fixation is about $2s$: at $s = 0.01$, 2 %. Fifty favourable mutations of that size have to arise before one takes hold. That is why adaptation is limited by mutation supply in small populations, and why the same adaptation arises repeatedly and independently in large ones.

**Dominance changes everything about the end points.** A recessive beneficial allele is invisible to selection while rare, because it is almost never homozygous, so it spreads glacially at first and then accelerates. A recessive deleterious allele has the mirror problem: selection cannot clear the last of it, which is why deleterious recessives persist at frequencies set by mutation-selection balance, $q \approx \sqrt{\mu/s}$, rather than disappearing.

**Mean fitness is the quantity that is maximised, approximately.** For a population with genotype fitnesses 1, 1 and 0.9 at $p = 0.5$, the mean fitness is $0.25 + 0.5 + 0.225\times... = 0.975$. Fisher's fundamental theorem says the rate of increase of mean fitness equals the additive genetic variance in fitness — which, read carefully, also says that a population with no variance in fitness is not improving, however fit it is.`,
    terms: [
      ['Relative fitness', 'A genotype’s reproductive contribution as a fraction of the best genotype’s.'],
      ['Selection coefficient', 'One minus relative fitness: the proportional disadvantage of a genotype.'],
      ['Allele frequency change', 'The per-generation change under selection, proportional to p(1 − p).'],
      ['Fixation probability', 'The chance a new beneficial allele is eventually fixed, about twice its selection coefficient.'],
      ['Mean fitness', 'The frequency-weighted average fitness of a population.'],
    ],
    math: [
      [r`\Delta p=\frac{sp(1-p)}{1+sp}`, 'Change in frequency of a favoured allele per generation.'],
      [r`t=\frac{1}{s}\ln\frac{p_f(1-p_i)}{p_i(1-p_f)}`, 'Generations to move from one frequency to another.'],
    ],
    example: {
      title: 'A one per cent advantage',
      q: 'An allele has a selection coefficient of 0.01. How long does it take to go from 1 % to 99 %?',
      a: r`$t = \frac{1}{0.01}\ln\frac{0.99\times0.99}{0.01\times0.01} = 100\ln(9801) = 919$ generations. Undetectable in a lifetime, decisive in a geological instant.`,
    },
    pitfall: ['“A beneficial mutation will spread.”', 'Usually it will not. Starting as a single copy, it is lost by chance with probability about 1 − 2s, which at s = 0.01 is 98 %. Adaptation is a process of repeated attempts, and the same beneficial mutation typically has to arise many times before one of them survives its first few generations.'],
    extension: ['Why selection is slowest exactly where it matters most', 'The per-generation change is proportional to p(1 − p), which vanishes at both ends. Removing the last 1 % of a deleterious allele takes as long as the first 50 % did, and establishing a beneficial allele from rarity is the slow part of a sweep. This is why mutation-selection balance leaves deleterious alleles at measurable frequencies, and why the early, rare phase of a sweep is the phase in which drift, not selection, decides the outcome.'],
    checks: [
      { p: 'A genotype produces 95 % as many surviving offspring as the best one. What is its selection coefficient?', hint: 'One minus the relative fitness.', num: 0.05, tol: 0.001, why: '1 − 0.95 = 0.05.' },
      { p: 'With s = 0.05 and the favoured allele at p = 0.5, what is the change in frequency in one generation?', hint: 'Use sp(1 − p)/(1 + sp).', num: 0.012195, tol: 0.0002, why: '0.05 × 0.25/1.025 = 0.012195.' },
    ],
    qs: [
      nq('application', 'An allele has a selection coefficient of 0.01. How many generations does it take to go from 1 % to 99 %?', 919.03, 1, r`$100\ln(0.99\times0.99/(0.01\times0.01)) = 100\ln(9801) = 919$ generations.`, 'Allele frequency change'),
      nq('application', 'A new beneficial mutation has s = 0.01. What is its approximate probability of fixation, as a percentage?', 2, 0.1, r`About $2s = 0.02$, so 2 %.`, 'Fixation probability'),
      nq('application', 'Genotype fitnesses are 1, 1 and 0.9 for AA, Aa and aa, with p = 0.5. What is the mean fitness?', 0.975, 0.002, r`$0.25\times1 + 0.5\times1 + 0.25\times0.9 = 0.975$.`, 'Mean fitness'),
      mc('concept', 'Why is the per-generation change in allele frequency proportional to p(1 − p)?', [
        ['Selection acts on the variation present, and variation is greatest at intermediate frequency', 'Correct — with almost no copies, or almost nothing else, there is little for selection to sort.'],
        ['Because allele frequencies are probabilities', 'Being a probability does not produce that product.'],
        ['Because dominance always halves the effect', 'Dominance changes the shape but does not create the product.'],
        ['Because drift is strongest at intermediate frequencies', 'Drift is a separate process, and this expression contains none of it.'],
      ], 'Selection needs something to choose between.', 'Allele frequency change'),
      mc('transfer', 'A deleterious recessive allele persists at low frequency despite strong selection. Why can selection not remove it?', [
        ['Rare recessives are almost always carried by heterozygotes, where selection cannot see them', 'Correct — which is why the equilibrium frequency is about the square root of the mutation rate over the selection coefficient.'],
        ['Selection coefficients are too small to matter at low frequency', 'The coefficient is stated to be large.'],
        ['Mutation creates the allele faster than selection can remove it at any frequency', 'Only near the equilibrium, which is the point being explained.'],
        ['Heterozygotes always have a fitness advantage', 'Sometimes true, but not required for persistence.'],
      ], 'Ask which genotypes carry the allele when it is rare.', 'Selection coefficient'),
      mc('interpretation', 'Two populations experience the same beneficial mutation rate, but one is a hundred times larger. What differs in their adaptation?', [
        ['The larger one gets the same adaptations sooner and more often, because it generates more attempts at the same 2s fixation probability', 'Correct — mutation supply scales with population size while the fixation probability does not.'],
        ['The larger one has a higher fixation probability per mutation', 'The probability is about 2s in both.'],
        ['The smaller one adapts faster, because drift speeds fixation', 'Drift fixes alleles regardless of merit, which is not adaptation.'],
        ['They adapt identically, since the mutation rate is the same', 'The rate per individual is the same; the number of individuals is not.'],
      ], 'Separate the rate at which attempts arise from the chance each one succeeds.', 'Fixation probability'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'evo-u2-2-1',
    title: 'Hardy–Weinberg and the Null Model',
    core: r`**A null model is a statement about what happens when nothing happens.** Take a large, randomly mating population with no selection, no mutation and no migration. Allele frequencies do not change between generations, and genotype frequencies settle after one generation of random mating at

$$p^2 : 2pq : q^2$$

This is the **Hardy–Weinberg equilibrium**, and its importance is not that populations obey it — they do not — but that it tells you what to compare them against. With $p = 0.7$, heterozygotes are expected at $2\times0.7\times0.3 = 42$ %, and in a sample of 500 individuals the expected homozygous-dominant count is $0.49\times500 = 245$ and the expected heterozygote count 210.

**Running it backwards is where it earns its keep.** The recessive homozygote is the only genotype you can usually identify by inspection, and $q = \sqrt{q^2}$. A recessive condition affecting 1 in 10 000 gives $q = 0.01$, so the carrier frequency is $2pq = 2\times0.99\times0.01 = 1.98$ % — about one person in fifty, two hundred times more common than the condition itself. That ratio surprises people every time, and it is the single most useful thing the equilibrium does. It is arithmetic about a population, not advice for any individual.

**The assumptions are a checklist of the forces of evolution.** Infinite population means no drift; random mating means no assortment or inbreeding; no selection, no mutation, no migration. Each assumption that fails names the mechanism to investigate, and a chi-squared test of observed against expected genotype counts is how the departure is quantified. A population with too few heterozygotes has inbreeding, assortative mating or hidden structure; too many suggests heterozygote advantage or recent admixture between differentiated groups.

**Two generations of history are visible in one sample.** Allele frequencies in the gametes of the parents determine genotype frequencies in the offspring, so a single genotype census carries information about the mating system that produced it. That is why the test is run on genotype counts rather than on allele counts: allele frequencies alone cannot be out of equilibrium, since the equilibrium is defined in terms of them.

**The equilibrium is reached in one generation, and that matters.** Whatever the starting genotype frequencies, random mating produces Hardy–Weinberg proportions immediately. So a population that is out of equilibrium is telling you about something happening *now* — ongoing selection, current structure, present non-random mating — not about its distant history.`,
    terms: [
      ['Hardy–Weinberg equilibrium', 'The genotype proportions p², 2pq and q² reached by one generation of random mating with no evolutionary force acting.'],
      ['Allele frequency', 'The proportion of a locus’s copies that are a given allele.'],
      ['Genotype frequency', 'The proportion of individuals of each genotype, which is what the test examines.'],
      ['Null model', 'The expectation against which a real population is compared, so that departures identify a mechanism.'],
      ['Carrier frequency', 'The proportion of heterozygotes, 2pq, usually far higher than the recessive phenotype’s frequency.'],
    ],
    math: [
      [r`p^2+2pq+q^2=1`, 'Hardy–Weinberg genotype proportions.'],
      [r`q=\sqrt{q^2}`, 'Recovering an allele frequency from the recessive phenotype’s frequency.'],
    ],
    example: {
      title: 'Carriers outnumber cases',
      q: 'A recessive condition affects 1 in 10 000. What fraction of the population carries one copy?',
      a: r`$q^2 = 10^{-4}$ so $q = 0.01$, and $2pq = 2\times0.99\times0.01 = 1.98$ % — about one person in fifty. This is arithmetic about a population, not advice for any individual.`,
    },
    pitfall: ['“A population in Hardy–Weinberg proportions is not evolving.”', 'The test is weak. Selection on a locus can be substantial and still leave genotype proportions close to expectation, particularly if it acts after the census or on heterozygotes symmetrically. Agreement with the null is evidence of nothing in particular; disagreement is the informative result.'],
    extension: ['Why equilibrium is reached in a single generation', 'Random mating draws two gametes independently from the gamete pool, so genotype frequencies are simply the products of allele frequencies, whatever the parents’ genotypes were. A population of nothing but heterozygotes reaches p², 2pq, q² in one round. This is why the test detects current processes rather than historical ones: any past departure has already been erased unless something is actively maintaining it.'],
    checks: [
      { p: 'An allele is at a frequency of 0.7. What percentage of the population is expected to be heterozygous?', hint: 'Twice p times q.', num: 42, tol: 0.3, why: '2 × 0.7 × 0.3 = 0.42, so 42 %.' },
      { p: 'Nine per cent of a population shows the recessive phenotype. What is the recessive allele frequency?', hint: 'Take the square root.', num: 0.3, tol: 0.005, why: '√0.09 = 0.30.' },
    ],
    qs: [
      nq('application', 'A recessive condition affects 1 in 10 000. What percentage of the population are carriers?', 1.98, 0.02, r`$q = 0.01$, so $2pq = 2\times0.99\times0.01 = 1.98$ %. This is arithmetic about a population, not advice for any individual.`, 'Carrier frequency'),
      nq('application', 'With p = 0.7 in a sample of 500 individuals, how many homozygous-dominant individuals are expected?', 245, 1, r`$0.49\times500 = 245$.`, 'Genotype frequency'),
      nq('application', 'In that same sample, how many heterozygotes are expected?', 210, 1, r`$0.42\times500 = 210$.`, 'Hardy–Weinberg equilibrium'),
      mc('concept', 'What is the point of a null model that real populations never satisfy?', [
        ['It gives the expectation that a departure is measured against, so each failed assumption names a mechanism', 'Correct — the value is in the residual, not in the fit.'],
        ['It describes most natural populations accurately', 'It describes almost none exactly.'],
        ['It proves that evolution does not occur', 'It assumes no evolution in order to measure it.'],
        ['It replaces the need for genotype data', 'Genotype data is exactly what the test needs.'],
      ], 'A null model is a measuring stick.', 'Null model'),
      mc('transfer', 'A sample has significantly fewer heterozygotes than expected. Which explanations fit?', [
        ['Inbreeding, assortative mating or undetected population structure', 'Correct — all three reduce heterozygosity below random expectation.'],
        ['Heterozygote advantage', 'That produces an excess, not a deficit.'],
        ['Recent admixture between differentiated populations', 'Admixture produces an excess of heterozygotes in the first generation.'],
        ['A high mutation rate at the locus', 'Mutation at realistic rates barely perturbs genotype proportions.'],
      ], 'Ask what makes like mate with like.', 'Genotype frequency'),
      mc('interpretation', 'Why is a population that departs from the equilibrium telling you about the present rather than the past?', [
        ['Random mating restores the proportions in a single generation, so any departure must be actively maintained', 'Correct — there is no memory of an old departure.'],
        ['Because allele frequencies change too slowly to record history', 'Allele frequencies do record history; genotype proportions do not.'],
        ['Because the test has no power to detect old events', 'Power is not the issue; the departure is genuinely erased.'],
        ['Because mutation resets the locus each generation', 'Mutation is far too slow for that.'],
      ], 'One generation of random mating wipes the slate.', 'Hardy–Weinberg equilibrium'),
    ],
  },
  {
    id: 'evo-u2-2-2',
    title: 'Drift, Effective Population Size and Gene Flow',
    core: r`**Drift is sampling error with consequences.** Every generation is a finite sample of the previous one's gametes, so allele frequencies wander even with no selection at all. The wandering is a random walk with absorbing boundaries: eventually every allele is lost or fixed, and a neutral allele's probability of fixation is simply its current frequency. An allele at 5 % has a 5 % chance of one day being the only allele there is.

**Heterozygosity decays at a rate set by one number.** In an idealised population of size $N_e$, expected heterozygosity falls by a factor $1 - 1/(2N_e)$ each generation, so after $t$ generations

$$H_t = H_0\left(1-\frac{1}{2N_e}\right)^t$$

At $N_e = 50$, a century of generations leaves $0.99^{100} = 36.6$ % of the original heterozygosity. That is the arithmetic behind every conservation genetics argument, and it is why a population's census size is not the quantity that matters.

**Effective population size is almost always far below the census.** $N_e$ is the size of an idealised population that would drift as fast as the real one does, and three things push it down hard. Unequal sex ratios: $N_e = 4N_mN_f/(N_m+N_f)$, so 20 males and 80 females give $N_e = 64$ rather than 100. Variance in reproductive success, which concentrates the next generation's ancestry in fewer parents. And fluctuation in size over time, where $N_e$ is the *harmonic* mean, which is dominated by the smallest value: sizes of 1000, 1000, 10 and 1000 give a harmonic mean of 38.8, not 753. One bad generation costs almost everything.

**A trickle of migration defeats drift.** Differentiation between populations is summarised by $F_{ST}$, and at drift-migration balance

$$F_{ST} \approx \frac{1}{4N_m+1}$$

where $N_m$ is the number of migrants per generation, not the migration rate. One migrant per generation gives $F_{ST} = 0.2$; ten give 0.024. The striking part is that the answer depends on the absolute number of migrants rather than on the proportion, so a large population and a small one need the same handful of migrants to stay genetically connected.

**Drift and selection trade off against population size.** Selection dominates when $N_e s \gg 1$ and drift dominates when $N_e s \ll 1$. So the same allele with $s = 0.001$ is effectively neutral in a population of 100 and strongly selected in one of a million — the mechanism has not changed, only the number of individuals sampling it. This is the single most useful inequality in population genetics, and most arguments about whether a feature is adaptive turn on which side of it the organism sits.`,
    terms: [
      ['Genetic drift', 'Change in allele frequency from the random sampling of gametes, strongest in small populations.'],
      ['Effective population size', 'The size of an idealised population that would drift as fast as the real one, usually far below the census size.'],
      ['Heterozygosity decay', 'The loss of heterozygosity by a factor 1 − 1/(2Ne) per generation.'],
      ['Gene flow', 'Movement of alleles between populations, which opposes differentiation.'],
      ['Fst', 'The share of genetic variation that lies between populations rather than within them.'],
    ],
    math: [
      [r`H_t=H_0\left(1-\tfrac{1}{2N_e}\right)^t`, 'Decay of heterozygosity under drift.'],
      [r`F_{ST}\approx\frac{1}{4N_m+1}`, 'Differentiation at drift-migration balance, with Nm migrants per generation.'],
    ],
    example: {
      title: 'One bad generation',
      q: 'A population has sizes 1000, 1000, 10 and 1000 over four generations. What is its effective size?',
      a: r`The harmonic mean: $4/(1/1000+1/1000+1/10+1/1000) = 4/0.103 = 38.8$. The bottleneck generation dominates, and the population drifts as though it had always been tiny.`,
    },
    pitfall: ['“A population of ten thousand is safe from drift.”', 'Its effective size may be a few hundred. A skewed sex ratio, high variance in reproductive success and any bottleneck in its recent past all cut Ne, and because Ne over time is a harmonic mean, a single crash is never recovered from by later good years.'],
    extension: ['Why one migrant per generation is the famous number', 'At drift-migration balance, Fst depends on Nm — the product of population size and migration rate — rather than on m alone. That product is the number of migrants per generation, and the balance is reached at Fst = 1/(4Nm + 1), which gives 0.2 for a single migrant. The consequence is counter-intuitive and useful: connecting two populations of a million needs the same few individuals per generation as connecting two of a thousand, because in the larger pair drift is correspondingly weaker.'],
    checks: [
      { p: 'A population has sizes 1000, 1000, 10 and 1000 over four generations. What is its effective population size?', hint: 'Take the harmonic mean.', num: 38.835, tol: 0.05, why: '4/(3/1000 + 1/10) = 38.835.' },
      { p: 'At an effective size of 50, what percentage of the original heterozygosity remains after 100 generations?', hint: 'Decay by 1 − 1/(2Ne) each generation.', num: 36.6, tol: 0.2, why: '0.99^100 = 0.366, so 36.6 %.' },
    ],
    qs: [
      nq('application', 'A population has 20 breeding males and 80 breeding females. What is its effective population size?', 64, 0.5, r`$4\times20\times80/100 = 64$.`, 'Effective population size'),
      nq('application', 'Two populations exchange one migrant per generation. What is the expected Fst at drift-migration balance?', 0.2, 0.005, r`$1/(4\times1+1) = 0.2$.`, 'Fst'),
      nq('application', 'A neutral allele is at a frequency of 5 %. What is its probability of eventual fixation, as a percentage?', 5, 0.1, r`For a neutral allele, the fixation probability equals its current frequency, so 5 %.`, 'Genetic drift'),
      mc('concept', 'Why is effective population size usually smaller than the census size?', [
        ['Unequal sex ratios, variance in reproductive success and past bottlenecks all raise the rate of drift above the idealised case', 'Correct — Ne is defined by the drift rate, not by a headcount.'],
        ['Because not all individuals are counted accurately', 'Measurement error is not what Ne describes.'],
        ['Because juveniles do not count', 'Non-breeders matter only through their effect on the breeding structure.'],
        ['Because Ne excludes migrants', 'Migrants affect gene flow, not the definition of Ne.'],
      ], 'Ne is a rate of drift expressed as a size.', 'Effective population size'),
      mc('transfer', 'An allele has s = 0.001. In which population is it effectively neutral, and why?', [
        ['In a population of 100, because Ne·s is far below one so drift dominates', 'Correct — the comparison of Ne·s with one decides which force governs.'],
        ['In a population of a million, because selection is diluted', 'A large Ne makes selection more effective, not less.'],
        ['In both, because s is small in absolute terms', 'Whether s is small depends entirely on Ne.'],
        ['In neither, because any non-zero s is selected', 'Below one over Ne, selection is swamped by sampling noise.'],
      ], 'Compare Ne·s with one before deciding.', 'Genetic drift'),
      mc('interpretation', 'Two populations of very different size each receive one migrant per generation and reach a similar Fst. Why does the migration rate not matter?', [
        ['Fst depends on the number of migrants, since drift is correspondingly weaker in the larger population', 'Correct — the product Nm is what appears in the balance.'],
        ['Because migration always overwhelms drift', 'With fewer than one migrant it does not.'],
        ['Because Fst is insensitive to population size by construction', 'Fst is the outcome of drift, which depends on size.'],
        ['Because migration rate and population size are independent', 'Their product is precisely what matters.'],
      ], 'Look at which quantity appears in the equation.', 'Gene flow'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'evo-u3-3-1',
    title: 'Demonstrating Adaptation and the Comparative Method',
    core: r`**An adaptation is a hypothesis, not a description.** To call a trait an **adaptation** is to claim that it was built by natural selection for the function it now serves — which requires showing that it is heritable, that it improves fitness through that function, and that it arose in a lineage where it did so. Each is a separate claim, and the first two can be demonstrated directly, by measuring heritability and by manipulating the trait and recording the consequence. The third needs history, which is where the tree comes in.

**Comparing species is not comparing independent data points.** If 25 species share a correlation between two traits, it is tempting to treat them as 25 observations, or worse, to take all $25\times24/2 = 300$ pairwise comparisons. But species inherit their traits from common ancestors, so closely related species resemble each other for reasons that have nothing to do with the hypothesis. **Independent contrasts** solve this: on a tree of $n$ tips there are exactly $n-1$ internal nodes, each supplying one contrast between the two lineages descending from it — 24 contrasts for 25 species, and those contrasts are independent because each involves evolution that occurred after the split.

**What the contrasts buy.** A correlation of 0.5 across 24 contrasts gives $t = r\sqrt{df}/\sqrt{1-r^2}$ with 23 degrees of freedom, which is 2.769 — significant, and honestly so. The same correlation claimed across 300 pairwise comparisons would look overwhelming and would be worthless, because the comparisons share ancestry and therefore share information. Most of the spurious comparative results in the older literature are this error.

**Convergence is the strongest evidence there is.** If a trait and an environment have appeared together independently in many lineages, the shared ancestry explanation is unavailable by construction. Each independent origin is a replicate of the natural experiment. That is why convergent evolution is worth more than a single spectacular case, and why counting origins on a tree is a real measurement rather than a flourish.

**Not every useful trait is an adaptation for its current use.** A trait co-opted for a function it was not built for is an **exaptation** — feathers predate flight, and the mammalian middle ear bones were jaw articulations. The distinction is not pedantry: the two make different predictions about the trait's structure and about when it appears on the tree. A trait that is an adaptation for its current function should appear with it; an exaptation appears first and acquires the function later, which is a testable claim about the order of events.

**Brownian motion gives the null.** A trait drifting at rate $\sigma^2$ per million years has variance $\sigma^2 t$ after time $t$, so a rate of 0.04 over 25 million years gives a variance of 1.0 and a standard deviation of 1.0. Differences larger than that need an explanation; differences smaller than that are what random change produces anyway.`,
    terms: [
      ['Adaptation', 'A trait built by natural selection for the function it currently serves, which is a claim requiring evidence.'],
      ['Independent contrasts', 'The n − 1 comparisons supplied by the internal nodes of a tree of n tips, which remove shared ancestry.'],
      ['Convergence', 'Independent origins of the same trait in the same conditions, each one a replicate of a natural experiment.'],
      ['Exaptation', 'A trait co-opted for a function it was not originally built for.'],
      ['Brownian motion', 'The null model of trait evolution, whose variance grows in proportion to elapsed time.'],
    ],
    math: [
      [r`\text{contrasts}=n-1`, 'Independent contrasts available from a tree of n tips.'],
      [r`\mathrm{Var}=\sigma^2 t`, 'Variance of a Brownian trait after time t.'],
    ],
    example: {
      title: 'Twenty-five species, twenty-four data points',
      q: 'A comparative study has 25 species. How many independent comparisons does the tree actually supply, and how many pairwise comparisons would a naive analysis use?',
      a: r`24 independent contrasts, one per internal node. A naive analysis would use $25\times24/2 = 300$ pairwise comparisons, more than twelve times as many, none of them independent.`,
    },
    pitfall: ['“More species in a comparative study means more statistical power.”', 'Only if they are spread across the tree. Twenty-five species from one genus supply twenty-four contrasts, but all of them are shallow, so the study has little power to detect anything that happened deeper in the tree. The shape of the sample matters as much as its size.'],
    extension: ['Why a trait that is useful now may still not be an adaptation for that use', 'Adaptation is a historical claim about why a trait was built, and the only evidence about history is the tree and the fossil record. If feathers appear in lineages that do not fly, millions of years before flight, then the hypothesis that selection built them for flight is refuted regardless of how useful they now are in flight. This makes the order of appearance a genuine test rather than a matter of interpretation.'],
    checks: [
      { p: 'A comparative study includes 25 species. How many independent contrasts does the tree supply?', hint: 'One per internal node.', num: 24, tol: 0.5, why: 'A tree of n tips has n − 1 internal nodes, so 24.' },
      { p: 'How many pairwise comparisons would a naive analysis of those 25 species use?', hint: 'All unordered pairs.', num: 300, tol: 1, why: '25 × 24/2 = 300, none of them independent.' },
    ],
    qs: [
      nq('application', 'A trait evolves by Brownian motion at 0.04 units² per million years. What is its standard deviation after 25 million years?', 1, 0.01, r`Variance is $0.04\times25 = 1.0$, so the standard deviation is 1.0.`, 'Brownian motion'),
      nq('application', 'A correlation of 0.5 is found across 24 independent contrasts, giving 23 degrees of freedom. What is the t statistic?', 2.769, 0.01, r`$t = 0.5\sqrt{23}/\sqrt{1-0.25} = 0.5\times4.796/0.866 = 2.769$.`, 'Independent contrasts'),
      nq('application', 'A trait has arisen independently in 7 lineages on a tree. How many replicates of the natural experiment is that?', 7, 0.5, r`Each independent origin is one replicate, so 7.`, 'Convergence'),
      mc('concept', 'Why can species not be treated as independent data points?', [
        ['They inherit traits from common ancestors, so close relatives resemble each other for reasons unrelated to the hypothesis', 'Correct — the shared ancestry is shared information.'],
        ['Because species are hard to define', 'The species concept is a separate problem.'],
        ['Because trait measurements are noisy', 'Noise is not what makes them non-independent.'],
        ['Because different species live in different places', 'Habitat differences are often the hypothesis being tested.'],
      ], 'A tree is a statement about which observations share history.', 'Independent contrasts'),
      mc('transfer', 'A trait appears in the fossil record long before the function it now serves. What does that establish?', [
        ['It is an exaptation for that function, whatever its current usefulness', 'Correct — the order of events refutes the adaptive-origin claim for that use.'],
        ['It is an adaptation that was simply not used at first', 'Selection cannot build a trait for a function that is not yet exerting selection.'],
        ['The fossil dating must be wrong', 'The dating is the evidence.'],
        ['Nothing, since adaptation cannot be tested', 'The order of appearance is exactly the test.'],
      ], 'Adaptation is a claim about origin, not about current utility.', 'Exaptation'),
      mc('interpretation', 'Twenty-five species from a single genus give the same number of contrasts as twenty-five spread across a class. Why is the second study better?', [
        ['Its contrasts span deep as well as shallow divergences, so it can detect patterns that arose long ago', 'Correct — the distribution of contrasts across the tree sets what the study can see.'],
        ['It has more contrasts', 'Both have 24.'],
        ['Its species are more variable, which inflates the correlation', 'Inflating a correlation would be a defect, not a merit.'],
        ['Deeper trees have fewer assumptions', 'They have more, since more time has passed for the model to be wrong about.'],
      ], 'Count the contrasts, then ask where on the tree they are.', 'Adaptation'),
    ],
  },
  {
    id: 'evo-u3-3-2',
    title: 'Trade-offs, Constraint and Sexual Selection',
    core: r`**Nothing is free, and the budget is what makes optimisation meaningful.** A **trade-off** exists when improving one component of fitness worsens another, usually because both draw on a shared resource: an organism with 100 units of energy that puts 60 into growth has 40 left for reproduction. Without trade-offs every trait would be driven to its maximum and organisms would be infinitely fecund, infinitely long-lived and infinitely large. The interesting question is never "why is this trait not bigger" but "what does bigger cost".

**A trade-off makes a quantitative prediction.** Suppose a bird laying 8 eggs sees each chick survive with probability 0.4, while one laying 4 sees 0.7. The expected recruits are $8\times0.4 = 3.2$ and $4\times0.7 = 2.8$, so the larger clutch wins by 0.4 chicks despite the poorer per-chick survival. Change the survival numbers slightly and the optimum moves. This is Lack's argument, and what makes it science is that both terms are measurable and the prediction can be wrong — as it often is, because the cost to the parent's own future survival is a third term the simple version leaves out.

**Constraint is not the same as trade-off.** A trade-off is an economic cost paid in the currency of fitness; a **constraint** is something selection cannot reach at all — a developmental pathway that cannot produce the variant, a physical law, a genetic correlation that drags one trait along with another. The vertebrate retina is wired backwards not because the alternative is costly but because the developmental route to it does not exist from here. Distinguishing the two matters because trade-offs predict an optimum and constraints predict an absence.

**Sexual selection is selection with a different currency.** **Sexual selection** arises from variation in mating success rather than in survival, and it is strong when that variation is large. The **Bateman gradient** measures it directly as the slope of offspring number on mate number: a slope of 0.8 means each extra mate buys 0.8 offspring, so five extra mates buy four. A steep gradient in one sex and a flat one in the other is the standard signature, and it predicts which sex competes and which chooses.

**The opportunity for selection bounds what selection can do.** $I$ is the variance in relative fitness: with a mean of 2 offspring and a variance of 6, $I = 6/4 = 1.5$. It is not a measure of selection — much of that variance is luck — but it is a ceiling, because selection cannot act on differences that do not exist. A population in which everyone has exactly two offspring has $I = 0$ and cannot be evolving by selection at all, whatever differences in quality its members may have. Sexual dimorphism is the visible consequence: a male averaging 1.8 times the mass of a female is 80 % heavier, and that difference is the accumulated record of a steep gradient.`,
    terms: [
      ['Trade-off', 'A relationship in which improving one fitness component worsens another, usually through a shared budget.'],
      ['Constraint', 'Something selection cannot reach at all, whether developmental, physical or genetic.'],
      ['Sexual selection', 'Selection arising from variation in mating success rather than survival.'],
      ['Bateman gradient', 'The slope of offspring number on number of mates, which measures the strength of sexual selection.'],
      ['Opportunity for selection', 'The variance in relative fitness, which bounds how much selection can achieve.'],
    ],
    math: [
      [r`I=\frac{\mathrm{Var}(W)}{\bar{W}^2}`, 'Opportunity for selection as the variance in relative fitness.'],
      [r`\text{recruits}=\text{clutch}\times\text{survival}`, 'Expected recruitment from a clutch-size trade-off.'],
    ],
    example: {
      title: 'Lack’s clutch',
      q: 'A clutch of 8 gives each chick a 0.4 chance of recruiting; a clutch of 4 gives 0.7. Which is better, and by how much?',
      a: r`$8\times0.4 = 3.2$ against $4\times0.7 = 2.8$: the larger clutch wins by 0.4 recruits. The argument is only as good as the two measurements, and leaves out the cost to the parent.`,
    },
    pitfall: ['“A trait that is not maximised must be constrained.”', 'Usually it is traded off instead, which is a different claim with a different test. A trade-off predicts an interior optimum that shifts when the costs change; a constraint predicts that the variant simply never appears, however strong the selection. An artificial selection experiment distinguishes them in one step.'],
    extension: ['Why the opportunity for selection is a ceiling and not a measurement', 'I is the variance in relative fitness, and selection can only act on the part of that variance which is associated with heritable trait differences. A population where reproductive success is entirely a lottery has a large I and no selection at all. So a large I tells you selection could be strong, and a small one tells you it cannot be — which makes I useful as a bound and misleading as an estimate.'],
    checks: [
      { p: 'An organism has an energy budget of 100 units and allocates 60 to growth. How many units remain for reproduction?', hint: 'What the budget leaves.', num: 40, tol: 0.5, why: '100 − 60 = 40 units.' },
      { p: 'Reproductive success has a mean of 2 offspring and a variance of 6. What is the opportunity for selection?', hint: 'Variance over the squared mean.', num: 1.5, tol: 0.02, why: '6/2² = 1.5.' },
    ],
    qs: [
      nq('application', 'A Bateman gradient has a slope of 0.8 offspring per mate. How many extra offspring do five extra mates buy?', 4, 0.05, r`$0.8\times5 = 4$ offspring.`, 'Bateman gradient'),
      nq('application', 'A clutch of 8 recruits each chick with probability 0.4; a clutch of 4 with 0.7. By how many recruits does the larger clutch win?', 0.4, 0.01, r`$8\times0.4 - 4\times0.7 = 3.2-2.8 = 0.4$ recruits.`, 'Trade-off'),
      nq('application', 'Males average 1.8 times the mass of females. By what percentage are males heavier?', 80, 0.5, r`$(1.8-1)\times100 = 80$ %.`, 'Sexual selection'),
      mc('concept', 'What distinguishes a constraint from a trade-off?', [
        ['A trade-off is a cost paid in fitness; a constraint is a variant selection cannot reach at all', 'Correct — one predicts an optimum, the other an absence.'],
        ['A constraint is physical and a trade-off is biological', 'Constraints can be developmental or genetic, and trade-offs are often physical.'],
        ['A trade-off is temporary and a constraint permanent', 'Both can be either.'],
        ['They are two names for the same thing', 'They make different, testable predictions.'],
      ], 'Ask whether the better variant is expensive or unavailable.', 'Constraint'),
      mc('transfer', 'A population has a large variance in reproductive success, and almost all of it is due to weather. What does the opportunity for selection tell you?', [
        ['That selection could in principle be strong, not that it is', 'Correct — I is a ceiling, and luck fills most of it here.'],
        ['That selection is strong, since the variance is large', 'Variance due to weather is not heritable and carries no selection.'],
        ['That selection is zero', 'Some of the variance may still be associated with heritable differences.'],
        ['That the population is not evolving', 'Drift and other forces are unaffected by this measure.'],
      ], 'Separate variance that selection can use from variance it cannot.', 'Opportunity for selection'),
      mc('interpretation', 'One sex has a steep Bateman gradient and the other a flat one. What does that predict?', [
        ['The sex with the steep gradient competes for mates and the other chooses', 'Correct — extra mates pay off for one sex and not the other.'],
        ['Both sexes compete equally', 'A flat gradient means extra mates buy nothing.'],
        ['The flat-gradient sex will become larger', 'Dimorphism usually runs the other way.'],
        ['Sexual selection is absent', 'A steep gradient in either sex is exactly its signature.'],
      ], 'Follow what an extra mate is worth.', 'Bateman gradient'),
    ],
  },
];
