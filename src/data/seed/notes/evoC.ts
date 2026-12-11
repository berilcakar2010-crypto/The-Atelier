import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Evolutionary Biology Units 6–7: the history of life, and human evolution. */
export const evoC: NoteSpec[] = [
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'evo-u6-6-1',
    title: 'Fossils, Dating and an Incomplete Record',
    core: r`**The fossil record is a sample, and the sampling is not random.** The **fossil record** preserves what happened to be in a place where burial was fast and the sediment survived. Hard parts, shallow marine settings and large populations are over-represented; soft bodies, uplands, forests and small or short-lived populations are nearly absent. That is **preservation bias**, and it is not noise that averages away — it is a systematic filter whose direction is known in advance, which is precisely what makes it correctable rather than fatal.

**Radiometric dating is one equation used many ways.** **Radiometric dating** reads a date from the ratio of a parent isotope to its decay product, and every such method is the same exponential:

$$N = N_0\left(\tfrac12\right)^{t/t_{1/2}}$$

A **half-life** is the time for half the parent to decay. Carbon-14 has a half-life of 5730 years, so a sample with 25 % of its original carbon-14 has gone through two half-lives and is 11 460 years old. Potassium-40 has a half-life of 1.25 billion years, so a rock with 12.5 % of its original potassium-40 — three half-lives — is 3.75 billion years old. The pair of methods illustrates the rule that fixes which one you may use: a method is informative for roughly a tenth to ten half-lives, so carbon-14 is useless past about 50 000 years and potassium-argon is useless for anything younger than a few hundred thousand.

**Non-integer numbers of half-lives need the logarithm.** Rearranging gives $t = t_{1/2}\log_2(N_0/N)$. A sample with 10 % of its carbon-14 remaining is $5730\log_2 10 = 19\,035$ years old. Nothing special happens at integer half-lives; they are just the cases arithmetic does in the head.

**An index fossil is a clock made of biology.** An **index fossil** is a species that was widespread, abundant and short-lived in geological terms, so its presence in a layer dates that layer anywhere it appears. The method is relative rather than absolute, and it is far cheaper than isotopes — which is why stratigraphy is usually read biologically first and calibrated radiometrically at a few points.

**Absence of evidence is weak evidence here, and the arithmetic says how weak.** If each horizon in which a lineage lived has a 10 % chance of yielding a fossil of it, then across 20 horizons the chance of finding it at least once is $1 - 0.9^{20} = 87.8$ %, and the expected number of horizons where it turns up is $20\times0.1 = 2$. The same arithmetic run the other way says a lineage missing from five horizons has a $0.9^5 = 59$ % chance of being absent by luck alone. Gaps in a record this sparse are expected, so the first question about a gap is always how many chances there were to fill it.`,
    terms: [
      ['Fossil record', 'The preserved sample of past life, filtered by where and how burial happens.'],
      ['Radiometric dating', 'Dating from the ratio of a parent isotope to its decay product.'],
      ['Half-life', 'The time for half of a parent isotope to decay, which sets a method’s usable range.'],
      ['Index fossil', 'A widespread, abundant, short-lived species whose presence dates a layer.'],
      ['Preservation bias', 'The systematic over-representation of hard parts and depositional settings in the record.'],
    ],
    math: [
      [r`N=N_0\left(\tfrac12\right)^{t/t_{1/2}}`, 'Parent isotope remaining after time t.'],
      [r`t=t_{1/2}\log_2\!\left(\frac{N_0}{N}\right)`, 'Age from the fraction remaining, for any number of half-lives.'],
    ],
    example: {
      title: 'Two isotopes, one equation',
      q: 'A bone retains 25 % of its carbon-14 and a lava flow retains 12.5 % of its potassium-40. How old is each?',
      a: r`25 % is two half-lives: $2\times5730 = 11\,460$ years. 12.5 % is three: $3\times1.25 = 3.75$ billion years. Same equation, ranges differing by six orders of magnitude.`,
    },
    pitfall: ['“A gap in the fossil record means the lineage was absent.”', 'With a 10 % recovery chance per horizon, a lineage genuinely present through five horizons is missed entirely 59 % of the time. A gap is only evidence of absence once you know how many chances there were to fill it, which is why range extensions are routine and rarely surprising.'],
    extension: ['Why each method has a usable window', 'Below about a tenth of a half-life, too little parent has decayed for the daughter to be measured against background. Beyond about ten half-lives, less than a thousandth of the parent remains and contamination dominates. So carbon-14 covers roughly 500 to 50 000 years and potassium-argon roughly 100 000 years to the age of the Earth, with no overlap in the middle — a gap filled by argon-argon, uranium series and luminescence methods rather than by extrapolating either end.'],
    checks: [
      { p: 'A sample retains 25 % of its original carbon-14 and the half-life is 5730 years. How old is it, in years?', hint: 'Count the halvings.', num: 11460, tol: 20, why: '25 % is two half-lives, so 2 × 5730 = 11 460 years.' },
      { p: 'A rock retains 12.5 % of its original potassium-40, half-life 1.25 billion years. How old is it, in billions of years?', hint: 'Three halvings.', num: 3.75, tol: 0.02, why: '12.5 % is three half-lives, so 3 × 1.25 = 3.75 Gy.' },
    ],
    qs: [
      nq('application', 'A sample retains 10 % of its original carbon-14 (half-life 5730 years). How old is it, in years?', 19035, 25, r`$t = 5730\log_2 10 = 5730\times3.3219 = 19\,035$ years.`, 'Half-life'),
      nq('application', 'Each of 20 horizons has a 10 % chance of yielding a fossil of a lineage. What is the percentage chance of finding it at least once?', 87.84, 0.1, r`$1-0.9^{20} = 1-0.1216 = 0.8784$, so 87.84 %.`, 'Fossil record'),
      nq('application', 'In that same case, in how many horizons is the lineage expected to be found?', 2, 0.05, r`$20\times0.1 = 2$ horizons.`, 'Preservation bias'),
      mc('concept', 'Why is carbon-14 useless for dating a rock 3 million years old?', [
        ['After that many half-lives essentially no parent isotope remains to measure', 'Correct — 3 My is over 500 half-lives, so the remaining fraction is unmeasurably small.'],
        ['Carbon-14 decays too slowly at that age', 'Its rate does not change with age.'],
        ['Rocks contain no carbon', 'Many do; the limit is the half-life, not the element.'],
        ['The method only works on bone', 'It works on any carbon of biological origin within its range.'],
      ], 'Compare the age with the half-life.', 'Half-life'),
      mc('transfer', 'Marine shelled invertebrates dominate the fossil record. What should be concluded?', [
        ['That burial and hard parts favour them, so the record over-samples them relative to past diversity', 'Correct — this is preservation bias, and its direction is predictable.'],
        ['That they have always been the most diverse group', 'Their abundance in the record cannot establish that.'],
        ['That soft-bodied groups evolved recently', 'Their rarity in the record reflects preservation, not origin.'],
        ['That the record is unusable', 'A bias with a known direction can be corrected for.'],
      ], 'Ask what the filter favours.', 'Preservation bias'),
      mc('interpretation', 'A fossil species is found in rocks on three continents but only within a 2-million-year interval. Why is it useful?', [
        ['Being widespread and short-lived, its presence dates a layer tightly wherever it appears', 'Correct — that is exactly what makes an index fossil.'],
        ['It must have evolved unusually fast', 'Its duration says nothing about its rate of change.'],
        ['It allows absolute dating without isotopes', 'It gives relative dating, calibrated radiometrically elsewhere.'],
        ['It shows the continents were joined', 'Wide distribution has several explanations.'],
      ], 'Both properties matter: where it is found and for how long.', 'Index fossil'),
    ],
  },
  {
    id: 'evo-u6-6-2',
    title: 'Mass Extinctions and Diversification Rates',
    core: r`**Extinction has a baseline and it has spikes.** **Background extinction** runs continuously: a typical marine invertebrate genus persists on the order of 10 million years, which corresponds to an extinction rate of $1/10 = 0.1$ per genus per million years. A **mass extinction** is an interval in which that rate rises far above baseline across many unrelated groups at once — the signature being taxonomic breadth, not body count. A 75 % loss of 1000 genera leaves 250, and the 75 % figure is roughly what the end-Permian and end-Cretaceous events each cost.

**Diversity is a balance of two rates.** The **origination rate** $\lambda$ and the extinction rate $\mu$ give a net **diversification rate** $\lambda - \mu$, and diversity grows exponentially at that net rate:

$$N_t = N_0e^{(\lambda-\mu)t}$$

A clade with $\lambda = 0.3$ and $\mu = 0.25$ nets 0.05 per lineage per million years. Doubling then takes $\ln 2/0.05 = 13.9$ million years and quadrupling $\ln 4/0.05 = 27.7$ million. At a net rate of 1.0 per lineage per million years, quadrupling takes just $\ln 4 = 1.386$ million years.

**Recovery is slow and it is not restoration.** After a mass extinction, **recovery** takes millions of years not because origination is slow in absolute terms but because it starts from a small standing diversity, and exponential growth from a small base takes time. More importantly, the clade that recovers is not the clade that was lost: the end-Cretaceous event removed the groups that dominated large-bodied terrestrial niches and the survivors radiated into them. Mass extinctions reset which lineages get the opportunity, and that is their main evolutionary consequence.

**Selectivity is the interesting part.** Extinction is not random with respect to traits. Large body size, specialised diet, small geographic range and low population density raise extinction risk, both at baseline and in spikes — though the traits that predict survival differ between the two regimes, which is why surviving a mass extinction does not mean being well adapted in the ordinary sense. A group can be competitively excellent and still be removed by an event operating on range size alone.

**Current rates are measurable and they are above baseline.** Estimated recent extinction rates for well-documented groups such as birds and mammals exceed the fossil background by a factor of tens to hundreds, depending on the group and the baseline chosen. The comparison is an arithmetic one, made between rates estimated by different methods with different biases, and it should be quoted with that caveat rather than as a single number.`,
    terms: [
      ['Mass extinction', 'An interval of extinction far above baseline across many unrelated groups at once.'],
      ['Background extinction', 'The continuous baseline rate, the reciprocal of mean lineage duration.'],
      ['Origination rate', 'The rate at which new lineages appear, per lineage per unit time.'],
      ['Diversification rate', 'Origination minus extinction, the net exponential rate of diversity change.'],
      ['Recovery', 'The post-extinction rebuilding of diversity, slow because it starts from a small base.'],
    ],
    math: [
      [r`N_t=N_0e^{(\lambda-\mu)t}`, 'Diversity under constant origination and extinction rates.'],
      [r`\mu=\frac{1}{\text{mean duration}}`, 'Background extinction rate from mean lineage lifespan.'],
    ],
    example: {
      title: 'How long to quadruple',
      q: 'A clade has λ = 0.3 and μ = 0.25 per lineage per million years. How long does it take to quadruple?',
      a: r`The net rate is 0.05, so $t = \ln 4/0.05 = 1.386/0.05 = 27.7$ million years. Recovery is slow because the base is small and the net rate is low, not because origination has stopped.`,
    },
    pitfall: ['“A mass extinction is defined by how many species died.”', 'It is defined by rate and by breadth. A regional collapse can kill enormous numbers of individuals and even many species within one group without being a mass extinction; what distinguishes the five big events is that extinction rose far above baseline simultaneously in unrelated clades, on land and in the sea.'],
    extension: ['Why survival of a mass extinction predicts little about ordinary fitness', 'Baseline extinction selects on traits that matter in competition and in ordinary environmental variation. A mass extinction selects on whatever the event happened to act on — geographic range during an impact winter, physiological tolerance during ocean acidification — and those traits are largely uncorrelated with the first set. So the groups that inherit the post-extinction world are not the ones that were winning before it, and reading them as superior competitors is a mistake the fossil record repeatedly invites.'],
    checks: [
      { p: 'A mass extinction removes 75 % of 1000 marine genera. How many genera survive?', hint: 'A quarter remain.', num: 250, tol: 1, why: '25 % of 1000 = 250 genera.' },
      { p: 'A clade has a net diversification rate of 0.05 per lineage per million years. How many million years does it take to quadruple?', hint: 'A logarithm of 4 over the rate.', num: 27.726, tol: 0.05, why: 'ln 4/0.05 = 1.3863/0.05 = 27.73 My.' },
    ],
    qs: [
      nq('application', 'A background extinction rate is 0.1 per genus per million years. What is the mean duration of a genus, in million years?', 10, 0.05, r`$1/0.1 = 10$ million years.`, 'Background extinction'),
      nq('application', 'A clade has an origination rate of 0.3 and an extinction rate of 0.25 per lineage per million years. What is its net diversification rate?', 0.05, 0.002, r`$0.3-0.25 = 0.05$ per lineage per million years.`, 'Diversification rate'),
      nq('application', 'At a net diversification rate of 1.0 per lineage per million years, how many million years does a clade take to quadruple?', 1.386, 0.005, r`$\ln 4/1.0 = 1.386$ million years.`, 'Origination rate'),
      mc('concept', 'What distinguishes a mass extinction from an ordinary extinction pulse?', [
        ['Extinction rates rise far above baseline in many unrelated groups at the same time', 'Correct — breadth and rate, not raw numbers, define it.'],
        ['The total number of individuals that die', 'Individual deaths are not what is counted.'],
        ['That it affects only marine groups', 'The major events affect land and sea together.'],
        ['That no lineage survives', 'Every mass extinction has survivors, which is the interesting part.'],
      ], 'Think about what has to be true across the whole tree.', 'Mass extinction'),
      mc('transfer', 'A clade with 4 surviving genera recovers at a net rate of 0.05 per million years. Why does recovery take tens of millions of years?', [
        ['Exponential growth from a small standing diversity is slow in absolute terms even at a constant rate', 'Correct — the rate is unchanged; the base is small.'],
        ['Origination rates fall to zero after an extinction', 'Origination continues; it simply acts on few lineages.'],
        ['Because extinction continues at mass-extinction levels', 'Rates return to near baseline once the event ends.'],
        ['Because the lost species must re-evolve', 'They do not; different lineages fill the niches.'],
      ], 'Put small numbers into exponential growth.', 'Recovery'),
      mc('interpretation', 'A group that dominated before an extinction event is gone, and a previously minor group radiates afterwards. What follows?', [
        ['That the event selected on traits largely unrelated to prior competitive success', 'Correct — survival traits in an event need not be the traits that were winning before it.'],
        ['That the surviving group was always competitively superior', 'It was minor beforehand, which argues against that.'],
        ['That the extinction was not selective', 'Selectivity is what produced the asymmetry.'],
        ['That diversification rates must have risen', 'They may have, but the replacement itself does not show it.'],
      ], 'Ask which traits each regime acts on.', 'Mass extinction'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'evo-u7-7-1',
    title: 'The Hominin Record and Brain Size',
    core: r`**A hominin is defined by a foot, not a brain.** A **hominin** is a member of the human lineage after its split from the lineage leading to chimpanzees. The trait that appears first is **bipedalism** — visible in pelvis shape, femoral angle, foramen magnum position and in footprints — and it predates substantial brain expansion by millions of years. That ordering is the single most important fact in the record, because it rules out the intuitive story in which intelligence drove everything else.

**Brain size has to be scaled before it means anything.** Absolute brain mass tracks body mass across mammals as roughly a two-thirds power, so comparison requires the **encephalization quotient**, the ratio of observed brain mass to that expected for a mammal of the same body mass:

$$EQ = \frac{\text{brain mass}}{0.12\,(\text{body mass})^{0.67}}$$

with both masses in grams. A modern human at 1350 g of brain and 62 kg of body has $EQ = 1350/(0.12\times62\,000^{0.67}) = 6.92$. A chimpanzee at 400 g and 45 kg gives 2.54. Humans are therefore about 2.7 times more encephalized than a chimpanzee, not 3.4 times as calculated from raw brain mass — and both numbers are large compared with the mammalian average of 1 by construction.

**The rate of expansion is calculable and it is fast.** From about 450 cm³ in early *Australopithecus* to about 1350 cm³ in modern humans over roughly 3 million years is $(1350-450)/3 = 300$ cm³ per million years, a 200 % increase. Expansion is not steady — it is concentrated in the last million years — and endocranial volume is measured from an **endocast**, the mould of a braincase interior, which gives volume and gross surface features but nothing about internal organisation.

**Stone tools are a separate record with its own dates.** A **stone tool industry** is a recognisable technology, and the industries form a sequence — Oldowan, Acheulean, Middle Stone Age — whose transitions can be dated independently of fossils. Tools appear with brains near 600–700 cm³, well before the largest brains, so technology is neither the cause nor the consequence of encephalization in any simple ordering.

**The record is a bush, and the tree drawn from it keeps changing.** Multiple hominin species coexisted through most of the last four million years, and specimens are few, fragmentary and often juvenile or distorted. Naming decisions therefore shift with each find, and the published phylogeny is a hypothesis with real uncertainty rather than an established pedigree. None of that uncertainty touches the dated, measured facts above.`,
    terms: [
      ['Hominin', 'A member of the human lineage after its split from the chimpanzee lineage.'],
      ['Bipedalism', 'Habitual two-legged walking, the first hominin trait to appear and visible in skeletal anatomy.'],
      ['Encephalization quotient', 'Brain mass divided by that expected for body mass, which makes species comparable.'],
      ['Endocast', 'A mould of the braincase interior, giving endocranial volume and gross surface features.'],
      ['Stone tool industry', 'A recognisable stone technology, datable independently of the fossils it accompanies.'],
    ],
    math: [
      [r`EQ=\frac{M_b}{0.12\,M_{\text{body}}^{0.67}}`, 'Encephalization quotient, masses in grams.'],
      [r`\text{rate}=\frac{\Delta V}{\Delta t}`, 'Rate of endocranial volume change from two dated points.'],
    ],
    example: {
      title: 'Human against chimpanzee, scaled',
      q: 'Compute EQ for a human (1350 g brain, 62 kg body) and a chimpanzee (400 g, 45 kg).',
      a: r`Human: $62\,000^{0.67} = 1625$, so $EQ = 1350/(0.12\times1625) = 6.92$. Chimpanzee: $45\,000^{0.67} = 1311$, so $EQ = 400/(0.12\times1311) = 2.54$. The scaled ratio is 2.7, smaller than the raw brain-mass ratio of 3.4.`,
    },
    pitfall: ['“Brain expansion drove the other human traits.”', 'Bipedalism is present in the record millions of years before substantial encephalization, and stone tools appear at brain volumes around 600–700 cm³, far from the maximum. The order of appearance is fixed by dated fossils, and it does not permit the brain-first story however intuitive it is.'],
    extension: ['Why the exponent is about two thirds', 'Brain mass across mammals scales with body mass to a power near 0.67 to 0.75, close to the ratio of a surface to a volume. Whatever the mechanism, the consequence for comparison is practical: dividing by body mass itself would make small mammals look highly encephalized and large ones poorly so, because the relationship is not linear. EQ uses the empirical exponent so that the mammalian average is 1 at every body size, which is the only way a mouse and an elephant can be compared at all.'],
    checks: [
      { p: 'A human has a brain mass of 1350 g and a body mass of 62 kg. What is the encephalization quotient, using EQ = brain/(0.12 × body^0.67) with both in grams?', hint: 'Convert the body mass to grams first.', num: 6.92, tol: 0.06, why: '62 000^0.67 = 1625, so 1350/(0.12 × 1625) = 6.92.' },
      { p: 'A chimpanzee has a brain mass of 400 g and a body mass of 45 kg. What is its encephalization quotient?', hint: 'Same formula, grams throughout.', num: 2.542, tol: 0.03, why: '45 000^0.67 = 1311, so 400/(0.12 × 1311) = 2.54.' },
    ],
    qs: [
      nq('application', 'A hominin has a brain mass of 450 g and a body mass of 35 kg. What is its encephalization quotient?', 3.385, 0.03, r`$35\,000^{0.67} = 1108$, so $EQ = 450/(0.12\times1108) = 3.385$.`, 'Encephalization quotient'),
      nq('application', 'Endocranial volume rises from 450 cm³ to 1350 cm³ over 3 million years. What is the rate, in cm³ per million years?', 300, 2, r`$(1350-450)/3 = 300$ cm³ per million years.`, 'Endocast'),
      nq('application', 'By what percentage does endocranial volume increase from 450 cm³ to 1350 cm³?', 200, 1, r`$(1350-450)/450 = 2$, so a 200 % increase.`, 'Hominin'),
      mc('concept', 'Why is an encephalization quotient used rather than raw brain mass?', [
        ['Brain mass scales with body mass as a power near two thirds, so species of different size are not otherwise comparable', 'Correct — EQ divides out the expected scaling.'],
        ['Brain mass cannot be measured in fossils', 'Endocasts give volume well enough.'],
        ['Because brain mass varies within a species', 'It does, but that is not why scaling is needed.'],
        ['Because EQ measures intelligence directly', 'It measures relative size, which is not the same thing.'],
      ], 'Ask what has to be divided out.', 'Encephalization quotient'),
      mc('transfer', 'Bipedal anatomy appears in the record about 4 million years ago, and brains above 1000 cm³ only within the last million. What does the ordering rule out?', [
        ['Any account in which brain expansion caused the shift to bipedalism', 'Correct — the cause cannot postdate the effect by 3 million years.'],
        ['Any role for tools in human evolution', 'Tools have their own dates and are not addressed by this ordering.'],
        ['That several hominin species coexisted', 'Coexistence is a separate observation and is well supported.'],
        ['That brain expansion was fast', 'It was fast; the ordering concerns which came first.'],
      ], 'Put the two dates in order.', 'Bipedalism'),
      mc('interpretation', 'Oldowan tools appear with hominins whose endocranial volumes are around 600–700 cm³. How should that be read?', [
        ['Technology begins well below the maximum brain size, so neither simply caused the other', 'Correct — the dates leave both simple orderings unsupported.'],
        ['That brain size is irrelevant to technology', 'Some capability is clearly required; the point is the timing.'],
        ['That tools must be older than the fossils', 'Industries are dated independently and need not be.'],
        ['That 600 cm³ is the threshold for toolmaking', 'A first appearance is not a threshold.'],
      ], 'Compare where tools appear with where brain size peaks.', 'Stone tool industry'),
    ],
  },
  {
    id: 'evo-u7-7-2',
    title: 'Genomes, Admixture and Recent Selection',
    core: r`**Ancient genomes turned a question about bones into a question about alleles.** Sequencing from fossil material shows that **admixture** — interbreeding between diverged populations — occurred between modern humans and Neanderthals, and that the resulting **introgression** left tracts of Neanderthal ancestry in present-day non-African genomes at roughly 2 % on average. Against a 3 billion base genome that is $0.02\times3\times10^9 = 60$ million bases per person, so the surviving material is substantial even though the fraction sounds small. The tracts are short, which is itself a dating method: recombination breaks an introgressed segment down over time, so the segment-length distribution says how long ago the admixture happened.

**Generations are the unit, not years.** A split 50 000 years ago at a generation time of 29 years is $50\,000/29 = 1724$ generations. Since a chromosome recombines about once per 100 cM per generation, an introgressed tract is expected to have been cut to roughly $100/1724 = 0.058$ cM. Every population-genetic rate is per generation, and converting carelessly is the commonest error in reading these papers.

**Population structure is small, and the arithmetic says how small.** **Fst** is the proportion of total genetic variation that lies between populations rather than within them. For human populations worldwide Fst is roughly 0.12 at neutral markers, so about 88 % of human genetic variation is found within any single population. The figure is a measurement about allele frequencies at sampled loci, not a statement about any individual, and it carries no implication about traits.

**A selective sweep has a shape and a timescale.** A **selective sweep** is the rise of a beneficial allele, which drags its surrounding haplotype with it and so leaves a region of unusually low diversity and unusually long shared haplotypes. The time for an allele with advantage $s$ to go from 1 % to 99 % is approximately

$$t \approx \frac{1}{s}\ln\!\left(\frac{0.99/0.01}{0.01/0.99}\right) = \frac{\ln(9801)}{s}$$

which at $s = 0.02$ is 460 generations, about 13 000 years. **Recent selection** on that timescale is detectable precisely because recombination has not yet had time to break the haplotype down — lactase persistence, high-altitude adaptation and several pigmentation loci are found this way — and the same logic means selection older than roughly 10 000 generations leaves no haplotype signature to find.

**These are mechanisms and numbers, not advice for any individual.** A sweep signal at a locus describes allele frequency change in a population over thousands of years. It does not predict any person's phenotype, health or ancestry, and an introgressed tract found at the population level says nothing about an individual who has not been tested. Nothing here is advice for any individual.`,
    terms: [
      ['Admixture', 'Interbreeding between diverged populations, leaving detectable ancestry from each.'],
      ['Introgression', 'The persistence of alleles from one population in another after admixture.'],
      ['Selective sweep', 'The rise of a beneficial allele, carrying its haplotype and reducing local diversity.'],
      ['Fst', 'The proportion of genetic variation lying between populations rather than within them.'],
      ['Recent selection', 'Selection recent enough that recombination has not erased the haplotype signature.'],
    ],
    math: [
      [r`t_{\text{gen}}=\frac{t_{\text{years}}}{g}`, 'Generations from years and generation time g.'],
      [r`t\approx\frac{\ln(9801)}{s}`, 'Generations for a beneficial allele to go from 1 % to 99 %.'],
    ],
    example: {
      title: 'Dating a sweep',
      q: 'An allele has a selective advantage of 0.02. How many generations does it take to go from 1 % to 99 %?',
      a: r`$t = \ln(9801)/0.02 = 9.190/0.02 = 460$ generations — about 13 000 years at 29 years per generation, which is why such sweeps are still visible as long haplotypes.`,
    },
    pitfall: ['“An Fst of 0.12 means human populations are substantially different.”', 'It means 12 % of the variation at the sampled markers lies between populations and 88 % within them, so two people from the same population differ nearly as much as two from different ones. It is a statement about variance partitioning at neutral loci, says nothing about traits, and says nothing at all about any individual.'],
    extension: ['Why tract length dates admixture', 'An introgressed segment entering a genome is initially long. Each generation, recombination has a chance proportional to the segment’s genetic length of cutting it, so expected tract length falls as roughly 100/t cM after t generations. Measuring the length distribution of Neanderthal tracts therefore dates the admixture directly, and gives an estimate independent of any mutation rate — which is why it agreed with, and strengthened, the dates from sequence divergence.'],
    checks: [
      { p: 'Neanderthal ancestry averages 2 % of a 3 billion base genome. How many million bases is that?', hint: 'Two per cent of three billion.', num: 60, tol: 0.5, why: '0.02 × 3 × 10⁹ = 6 × 10⁷ bases = 60 Mb.' },
      { p: 'A split occurred 50 000 years ago with a generation time of 29 years. How many generations is that?', hint: 'Divide years by the generation time.', num: 1724.1, tol: 2, why: '50 000/29 = 1724 generations.' },
    ],
    qs: [
      nq('application', 'After 1724 generations, what is the expected length of an introgressed tract, in cM, taking it as 100/t?', 0.058, 0.0008, r`$100/1724 = 0.058$ cM.`, 'Introgression'),
      nq('application', 'Worldwide human Fst at neutral markers is about 0.12. What percentage of the variation lies within populations?', 88, 0.5, r`$1-0.12 = 0.88$, so 88 %.`, 'Fst'),
      nq('application', 'An allele with a selective advantage of 0.02 rises from 1 % to 99 %. How many generations does that take, using t = ln(9801)/s?', 459.5, 1, r`$\ln(9801) = 9.190$, so $9.190/0.02 = 459.5$ generations.`, 'Selective sweep'),
      mc('concept', 'Why does a selective sweep reduce diversity around the selected site?', [
        ['The rising allele carries the haplotype it happened to sit on, replacing the variation that was there', 'Correct — hitchhiking is what produces the signature.'],
        ['Selection raises the mutation rate locally', 'Mutation rates are not affected by selection.'],
        ['Recombination stops in the region', 'Recombination continues; it simply has not had time to act.'],
        ['The population size falls during a sweep', 'A sweep changes frequencies, not necessarily census size.'],
      ], 'Ask what else travels with the allele.', 'Selective sweep'),
      mc('transfer', 'Why does the length distribution of introgressed tracts date admixture independently of mutation rates?', [
        ['Recombination shortens tracts at a known per-generation rate, so length is a clock in generations', 'Correct — it uses the genetic map rather than a mutation rate.'],
        ['Because tracts never recombine', 'They do, and that is exactly what makes the method work.'],
        ['Because mutation rates are irrelevant to genomes', 'They are central elsewhere; this method simply does not use them.'],
        ['Because all tracts are the same length', 'Their variation in length is the signal.'],
      ], 'Ask which rate the method relies on.', 'Admixture'),
      mc('interpretation', 'A locus shows a strong sweep signal in a population. What can be said about an untested individual from that population?', [
        ['Nothing about that person: the signal is a population-level change in allele frequency over thousands of years', 'Correct — and none of this is advice for any individual.'],
        ['That they certainly carry the selected allele', 'A sweep need not have reached fixation, and individuals vary.'],
        ['That they have a specific phenotype', 'The signal is about frequency, not about any phenotype in a person.'],
        ['That their ancestry can be inferred', 'A sweep signal is not an ancestry test.'],
      ], 'Separate a population statistic from a statement about a person.', 'Recent selection'),
    ],
  },
];
