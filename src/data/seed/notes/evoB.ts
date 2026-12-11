import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Evolutionary Biology Units 4–5: speciation, and phylogenetics. */
export const evoB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'evo-u4-4-1',
    title: 'Reproductive Isolation and Modes of Speciation',
    core: r`**A species boundary is a set of barriers, not a wall.** **Reproductive isolation** between two populations is almost never produced by one mechanism. It is the accumulated effect of several, each leaking, and the useful question is how much each contributes. **Prezygotic barriers** act before fertilisation — different habitats, different breeding seasons, different courtship signals, mechanical mismatch, gametic incompatibility — and **postzygotic barriers** act after it, through hybrid inviability or sterility.

**Barriers multiply, and order matters.** If a barrier lets a fraction $f$ of potential matings through, three sequential barriers passing 0.2, 0.5 and 0.1 leave $0.2\times0.5\times0.1 = 1$ % of gene flow, so total isolation is 99 %. But the *contribution* of each barrier is not its own strength, because a later barrier only ever acts on what earlier ones let through. A barrier blocking half of what reaches it, when only 20 % reaches it, removes an absolute 10 % of the original flow. That is why prezygotic barriers usually dominate the accounting: they act first, on everything.

**Allopatric speciation is the easy case.** Separate two populations geographically and divergence follows from drift and from different selection, with no need for anything to oppose gene flow — there is none. **Sympatric speciation** is harder and more interesting, because it requires divergence in the face of ongoing interbreeding, and recombination destroys associations between the alleles that would cause assortment and the alleles under divergent selection. The usual solutions are a single locus doing both jobs, or a chromosomal rearrangement that suppresses recombination.

**Polyploidy makes a species in one step.** A tetraploid arising from a diploid with $2n = 14$ has $4n = 28$ chromosomes. Crossed back to its diploid parent, it produces offspring with $14 + 7 = 21$ chromosomes — an odd number that cannot pair evenly at meiosis, so the triploid is sterile. Reproductive isolation is therefore complete and instantaneous, which is why polyploidy accounts for a large share of plant species and almost no animal ones. It is the only common mechanism that genuinely makes a species in a generation.

**Isolation is a quantity, and a species concept is a threshold on it.** The biological species concept asks whether populations interbreed in nature, which is a yes-or-no reading of a continuous variable, and it cannot be applied to asexual organisms or to fossils at all. Alternative concepts — phylogenetic, ecological, genotypic cluster — threshold a different variable. None of the disagreement is about biology: it is about where to cut a continuum that evolution has no reason to make discrete.`,
    terms: [
      ['Reproductive isolation', 'The combined effect of all barriers to gene exchange between two populations.'],
      ['Prezygotic barrier', 'A barrier acting before fertilisation, which therefore screens all potential matings.'],
      ['Postzygotic barrier', 'A barrier acting after fertilisation, through hybrid inviability or sterility.'],
      ['Allopatric speciation', 'Divergence of geographically separated populations, with no gene flow to oppose.'],
      ['Sympatric speciation', 'Divergence without geographical separation, which recombination actively works against.'],
    ],
    math: [
      [r`\text{flow}=\prod_i f_i`, 'Gene flow remaining after sequential barriers, each passing a fraction f.'],
      [r`\text{absolute contribution}=\left(\prod_{j<i}f_j\right)(1-f_i)`, 'What one barrier removes, given what earlier ones let through.'],
    ],
    example: {
      title: 'Three leaky barriers',
      q: 'Three sequential barriers pass 0.2, 0.5 and 0.1 of what reaches them. What is the total isolation, and what does the second barrier contribute in absolute terms?',
      a: r`Remaining flow is $0.2\times0.5\times0.1 = 0.01$, so isolation is 99 %. The second barrier blocks half of the 20 % that reached it, an absolute 10 % of the original flow.`,
    },
    pitfall: ['“The strongest barrier contributes the most isolation.”', 'Not if it acts late. A postzygotic barrier that kills every hybrid contributes nothing at all if a prezygotic barrier already prevented 99 % of the matings — its absolute contribution is at most the 1 % that reached it. Order of action, not strength, decides the accounting.'],
    extension: ['Why sympatric speciation is hard and polyploidy is not', 'Divergence with gene flow requires that the alleles causing assortative mating stay associated with the alleles under divergent selection, and recombination breaks exactly that association every generation. Polyploidy sidesteps the problem entirely: the barrier is a chromosome count, it appears in one individual in one generation, and it is complete from the start. That asymmetry is why plant and animal speciation have such different statistics.'],
    checks: [
      { p: 'Two barriers each let 10 % of matings through. What percentage of gene flow is blocked in total?', hint: 'Multiply what each passes.', num: 99, tol: 0.2, why: '0.1 × 0.1 = 0.01 passes, so 99 % is blocked.' },
      { p: 'Barriers pass 0.2, then 0.5, then 0.1. What absolute percentage of the original gene flow does the second barrier remove?', hint: 'It acts only on what the first let through.', num: 10, tol: 0.2, why: '0.2 × (1 − 0.5) = 0.10, so 10 %.' },
    ],
    qs: [
      nq('application', 'Barriers pass 0.2, 0.5 and 0.1 in sequence. What percentage of the original gene flow remains?', 1, 0.05, r`$0.2\times0.5\times0.1 = 0.01$, so 1 %.`, 'Reproductive isolation'),
      nq('application', 'A diploid plant has 2n = 14. How many chromosomes does an autotetraploid derived from it have?', 28, 0.5, r`$4n = 28$.`, 'Sympatric speciation'),
      nq('application', 'That tetraploid is crossed with its diploid parent. How many chromosomes does the hybrid have?', 21, 0.5, r`$14 + 7 = 21$, an odd number that cannot pair evenly, so the hybrid is sterile.`, 'Postzygotic barrier'),
      mc('concept', 'Why do prezygotic barriers usually dominate the isolation accounting?', [
        ['They act first, so they screen the whole of the potential gene flow', 'Correct — later barriers only ever act on the remainder.'],
        ['They are intrinsically stronger mechanisms', 'Strength varies; position in the sequence is what is systematic.'],
        ['Postzygotic barriers evolve more slowly', 'Sometimes true, but it is not the reason for the accounting.'],
        ['They are easier to measure', 'Ease of measurement does not change their contribution.'],
      ], 'Think about what each barrier is given to work on.', 'Prezygotic barrier'),
      mc('transfer', 'Why does recombination make sympatric speciation difficult?', [
        ['It breaks the association between alleles causing assortative mating and alleles under divergent selection', 'Correct — the two have to stay together for divergence to proceed with gene flow.'],
        ['It increases the mutation rate', 'Recombination does not raise mutation rates appreciably.'],
        ['It prevents divergent selection from acting', 'Selection acts regardless; what it cannot do is keep the associations.'],
        ['It makes hybrids sterile', 'Hybrid sterility would help speciation, not hinder it.'],
      ], 'Ask what has to stay linked for divergence to work.', 'Sympatric speciation'),
      mc('interpretation', 'Polyploidy accounts for many plant species and almost no animal ones. What is the best explanation?', [
        ['It produces complete isolation in a single generation, and plant reproduction and development tolerate it where animal systems generally do not', 'Correct — the mechanism is instantaneous, and its feasibility differs between the kingdoms.'],
        ['Plants mutate faster than animals', 'Mutation rate is not what produces a polyploid.'],
        ['Animals never hybridise', 'They hybridise readily; they rarely tolerate whole-genome duplication.'],
        ['Plant species are defined more loosely', 'The pattern holds under any species concept.'],
      ], 'Separate how fast the mechanism works from how often it is survivable.', 'Allopatric speciation'),
    ],
  },
  {
    id: 'evo-u4-4-2',
    title: 'Hybrid Zones, Reinforcement and Rates',
    core: r`**A hybrid zone is an experiment the world is running for you.** Where two diverged populations meet and interbreed, the result is a **hybrid zone**: a band across the landscape in which allele frequencies change from one form to the other. The shape of that change — the **cline** — is quantitative evidence about the forces involved, available without doing anything but sampling along a transect.

**Cline width measures selection against the width of dispersal.** For a **tension zone** maintained by selection against hybrids, the width is approximately

$$w \approx \frac{\sigma}{\sqrt{s}}$$

where $\sigma$ is the dispersal distance per generation and $s$ the selection coefficient against hybrids. With $\sigma = 1$ km and $s = 0.04$, the cline is 5 km wide. Run it backwards and a measured width gives the selection: a 20 km cline with 2 km dispersal implies $s = (2/20)^2 = 0.01$. A narrow zone means strong selection or poor dispersal, and the two can be separated if dispersal is measured independently.

**Reinforcement is the one prediction that distinguishes the models.** If hybrids have low fitness, selection should favour any trait that prevents the mating that produces them — so prezygotic isolation should be stronger where the two forms overlap than where each lives alone. That pattern, reproductive character displacement, is the signature of **reinforcement**, and it is testable by comparing sympatric with allopatric populations. The alternative, that the zone is simply the meeting point of two ranges with no selection at all, predicts no such asymmetry.

**A hybrid zone is stable without being static.** A tension zone sits where selection against hybrids balances the influx of parental types, so it can move across the landscape while keeping its width. That makes the width informative about selection and the position informative about nothing in particular — a distinction worth keeping, since moving zones are often over-interpreted.

**Speciation rates come out of the same arithmetic as everything else.** A clade growing from 2 to 100 species in 20 million years has a net diversification rate $\lambda - \mu = \ln(100/2)/20 = 0.196$ per lineage per million year, and at a net rate of 0.1 a clade doubles every $\ln 2/0.1 = 6.93$ million years. The rate is net: a clade with high origination and high extinction looks identical in the tally to one with low rates of both, which is why separating $\lambda$ from $\mu$ needs the fossil record or the shape of the tree, not just its tip count.`,
    terms: [
      ['Hybrid zone', 'A region where two diverged populations meet and interbreed.'],
      ['Cline', 'The gradient in allele frequency across a hybrid zone, whose width is measurable.'],
      ['Tension zone', 'A hybrid zone maintained by selection against hybrids balancing dispersal of parental types.'],
      ['Reinforcement', 'Selection for prezygotic isolation where hybrids are unfit, producing stronger isolation in sympatry.'],
      ['Diversification rate', 'Origination minus extinction, the net rate at which a clade accumulates lineages.'],
    ],
    math: [
      [r`w\approx\frac{\sigma}{\sqrt{s}}`, 'Width of a tension zone from dispersal and selection against hybrids.'],
      [r`\lambda-\mu=\frac{\ln(N_t/N_0)}{t}`, 'Net diversification rate from a species count over time.'],
    ],
    example: {
      title: 'Reading selection off a map',
      q: 'A cline is 20 km wide and dispersal is 2 km per generation. How strong is selection against hybrids?',
      a: r`From $w = \sigma/\sqrt{s}$, $s = (\sigma/w)^2 = (2/20)^2 = 0.01$. A one per cent disadvantage, read off a transect.`,
    },
    pitfall: ['“A narrow hybrid zone means the two forms are nearly separate species.”', 'Width depends on dispersal as much as on selection. A zone between two poorly dispersing forms can be narrow with almost no selection against hybrids, and a zone between strong dispersers can be broad with substantial selection. Without an independent estimate of dispersal, a width says nothing on its own.'],
    extension: ['Why a species count cannot separate origination from extinction', 'The tip count of a clade depends only on λ − μ, so a clade with λ = 0.5 and μ = 0.45 and one with λ = 0.08 and μ = 0.03 reach the same size at the same time. Separating them needs the distribution of branching times — high turnover leaves a tree with relatively more recent nodes, because old lineages have had more chances to die — or a fossil record that observes the extinctions directly.'],
    checks: [
      { p: 'Dispersal is 1 km per generation and selection against hybrids is 0.04. How wide, in km, is the tension zone?', hint: 'Dispersal over the square root of selection.', num: 5, tol: 0.05, why: '1/√0.04 = 1/0.2 = 5 km.' },
      { p: 'A clade grows from 2 to 100 species in 20 million years. What is the net diversification rate, per lineage per million years?', hint: 'A logarithm of the ratio over the time.', num: 0.1956, tol: 0.002, why: 'ln(50)/20 = 0.1956.' },
    ],
    qs: [
      nq('application', 'A cline is 20 km wide with a dispersal distance of 2 km per generation. What is the selection coefficient against hybrids?', 0.01, 0.0005, r`$s = (\sigma/w)^2 = (2/20)^2 = 0.01$.`, 'Cline'),
      nq('application', 'A clade has a net diversification rate of 0.1 per lineage per million years. How many million years does it take to double?', 6.931, 0.02, r`$\ln 2/0.1 = 6.93$ million years.`, 'Diversification rate'),
      nq('application', 'Hybrids have a relative fitness of 0.6. What is the selection coefficient against them?', 0.4, 0.005, r`$1-0.6 = 0.4$.`, 'Tension zone'),
      mc('concept', 'What does the width of a tension zone measure?', [
        ['Dispersal divided by the square root of selection against hybrids, so both together', 'Correct — which is why a width alone is ambiguous.'],
        ['Selection against hybrids alone', 'Dispersal enters just as directly.'],
        ['The age of the hybrid zone', 'A tension zone reaches its width quickly and then keeps it.'],
        ['The genetic distance between the two forms', 'Divergence sets whether hybrids are unfit, not the zone’s width.'],
      ], 'Two quantities appear in the expression.', 'Cline'),
      mc('transfer', 'Prezygotic isolation is found to be stronger where two forms overlap than where each occurs alone. What does that pattern support?', [
        ['Reinforcement, since selection against unfit hybrids favours avoiding the mating in the first place', 'Correct — this asymmetry is reinforcement’s distinctive prediction.'],
        ['That the two forms never met before', 'The overlap is where they meet.'],
        ['That hybrids are fit', 'Fit hybrids give selection no reason to favour avoidance.'],
        ['That the zone is moving', 'Movement makes no prediction about sympatric versus allopatric isolation.'],
      ], 'Look for a prediction that only one model makes.', 'Reinforcement'),
      mc('interpretation', 'Two clades reach 100 species in the same time. One has high origination and high extinction, the other low rates of both. What does the tip count show?', [
        ['Nothing distinguishing, since the count depends only on the difference between the rates', 'Correct — separating them needs branching times or fossils.'],
        ['That the first clade is more successful', 'Both reached the same size.'],
        ['That the second has a higher diversification rate', 'Their net rates are equal by construction.'],
        ['That the first must be younger', 'Both are stated to have taken the same time.'],
      ], 'Ask which quantity the observation actually constrains.', 'Diversification rate'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'evo-u5-5-1',
    title: 'Characters, Parsimony and Counting Trees',
    core: r`**Only shared derived characters group organisms.** A **character state** is shared derived — a **synapomorphy** — if it arose in the common ancestor of the group it defines. Shared ancestral states group nothing, because everything outside the group has them too: vertebrae do not unite fish, since mammals have them as well. **Homoplasy** is the problem case, a shared state that arose independently or reverted, and it is the reason tree building is a statistical exercise rather than a sorting one.

**The number of possible trees explodes.** For $n$ tips the number of rooted binary trees is the double factorial $(2n-3)!!$: five taxa give $7!! = 7\times5\times3\times1 = 105$ rooted trees, or $(2n-5)!! = 15$ unrooted ones. Six taxa give 945 rooted trees. By twenty taxa the count exceeds the number of atoms in the observable universe. No algorithm examines them all, which is why tree searches are heuristic and why a published tree is the best one found rather than the best one there is.

**Parsimony scores a tree by the changes it needs.** The most parsimonious tree is the one requiring the fewest character state changes. Its quality is summarised by the consistency index, the minimum possible number of steps divided by the number actually required: a dataset whose characters could in principle be explained in 12 steps but needs 16 on the best tree has $CI = 12/16 = 0.75$, and a homoplasy index of 0.25. A quarter of the character changes are therefore convergences or reversals — not an error, but a measurement of how much the data conflict.

**Rooting is a separate decision, and it is not free.** An unrooted tree states relationships but no direction, and nothing in the character data roots it. The root comes from an outgroup chosen to be outside the group of interest, and choosing it wrongly can rearrange the whole result. That is why the number of rooted trees exceeds the number of unrooted ones by a factor of $2n-3$: every branch is a possible root.

**A tree is a hypothesis with support, not a picture.** Conflict between characters is expected, so the question is never whether a tree is right but which of its groupings would survive a different sample of the data. That is what resampling measures, and a tree published without support values is a tree whose uncertainty has simply not been reported.`,
    terms: [
      ['Character state', 'The condition of a character in a taxon, which is ancestral or derived relative to a reference.'],
      ['Synapomorphy', 'A shared derived state, which is the only kind of similarity that defines a group.'],
      ['Homoplasy', 'Similarity arising independently or by reversal rather than from common ancestry.'],
      ['Parsimony', 'Choosing the tree that requires the fewest character state changes.'],
      ['Rooted tree', 'A tree with a direction of time, obtained by placing an outgroup rather than from the data itself.'],
    ],
    math: [
      [r`T_{\text{rooted}}=(2n-3)!!`, 'Number of rooted binary trees for n tips.'],
      [r`CI=\frac{m}{s}`, 'Consistency index: minimum possible steps over steps required.'],
    ],
    example: {
      title: 'Five taxa, a hundred and five trees',
      q: 'How many rooted and unrooted binary trees are there for five taxa?',
      a: r`Rooted: $(2\times5-3)!! = 7!! = 105$. Unrooted: $(2\times5-5)!! = 5!! = 15$. The ratio is $2n-3 = 7$, one for each branch that could carry the root.`,
    },
    pitfall: ['“The published tree is the most parsimonious tree.”', 'It is the most parsimonious tree that the search found. Beyond about fifteen taxa the space cannot be enumerated, so every published tree rests on a heuristic search that may have stopped on a local optimum. This is a reason to report support values and to compare searches, not a reason to distrust phylogenetics.'],
    extension: ['Why a consistency index below one is informative rather than embarrassing', 'A CI of 1 would mean every character change happened exactly once, with no convergence and no reversal anywhere in the dataset. Real characters conflict, and the amount they conflict is a measurement: a CI of 0.75 says a quarter of the changes are homoplastic, which bounds how much confidence any single character deserves. A dataset reported with a CI of 1 on many taxa should be checked for characters that were scored by assuming the tree.'],
    checks: [
      { p: 'How many rooted binary trees are there for five taxa?', hint: 'The double factorial of 2n − 3.', num: 105, tol: 0.5, why: '7!! = 7 × 5 × 3 × 1 = 105.' },
      { p: 'How many unrooted binary trees are there for five taxa?', hint: 'The double factorial of 2n − 5.', num: 15, tol: 0.5, why: '5!! = 5 × 3 × 1 = 15.' },
    ],
    qs: [
      nq('application', 'How many rooted binary trees are there for six taxa?', 945, 1, r`$(2\times6-3)!! = 9!! = 9\times7\times5\times3\times1 = 945$.`, 'Rooted tree'),
      nq('application', 'A dataset needs a minimum of 12 steps and the best tree requires 16. What is the consistency index?', 0.75, 0.005, r`$12/16 = 0.75$.`, 'Parsimony'),
      nq('application', 'What is the homoplasy index for that dataset?', 0.25, 0.005, r`$1-0.75 = 0.25$: a quarter of the changes are convergences or reversals.`, 'Homoplasy'),
      mc('concept', 'Why do shared ancestral characters not define a group?', [
        ['Taxa outside the group have them too, so they cannot distinguish membership', 'Correct — only a state that arose in the group’s own ancestor does that.'],
        ['They are less reliably scored', 'Scoring reliability is a separate issue.'],
        ['They evolve too quickly', 'Ancestral states are by definition older, not faster.'],
        ['They are always homoplastic', 'Homoplasy is independent origin, which is a different problem.'],
      ], 'Ask whether the state distinguishes inside from outside.', 'Synapomorphy'),
      mc('transfer', 'A study has 20 taxa and reports the most parsimonious tree. What should you keep in mind?', [
        ['The space of trees is far too large to enumerate, so this is the best tree a heuristic search found', 'Correct — it may be a local optimum.'],
        ['Twenty taxa is small enough to search exhaustively', 'The count for 20 taxa exceeds the number of atoms in the observable universe.'],
        ['Parsimony guarantees the true tree', 'Parsimony is a criterion, not a guarantee.'],
        ['The result does not depend on the outgroup', 'The root does, and it can rearrange the interpretation.'],
      ], 'Count the trees before trusting the superlative.', 'Parsimony'),
      mc('interpretation', 'Why are there exactly 2n − 3 times as many rooted as unrooted trees for n tips?', [
        ['Every branch of an unrooted tree is a possible position for the root, and an unrooted tree of n tips has 2n − 3 branches', 'Correct — rooting is a choice made on top of the unrooted topology.'],
        ['Because rooted trees have more tips', 'Both have n tips.'],
        ['Because the root adds a taxon', 'The root is a position, not a taxon.'],
        ['It is a coincidence of the double factorial', 'It is exactly the branch count, which is why the two formulas differ by that factor.'],
      ], 'Ask where a root can be put.', 'Rooted tree'),
    ],
  },
  {
    id: 'evo-u5-5-2',
    title: 'Molecular Clocks and Corrected Distances',
    core: r`**Sequences accumulate differences at a rate, so differences carry a date.** If substitutions occur at a roughly constant rate per site per year, the number separating two sequences estimates the time since they shared an ancestor. Both lineages have been changing, so the divergence time is the distance divided by *twice* the rate: sequences differing at 6 % of sites, with each lineage substituting at $10^{-9}$ per site per year, diverged $0.06/(2\times10^{-9}) = 30$ million years ago.

**Observed difference is not the number of substitutions.** With only four bases, a site that has changed twice may look unchanged, and a site that has changed back looks it too. The observed proportion of differing sites $p$ therefore saturates at 0.75 however long two sequences diverge. The **Jukes–Cantor correction** recovers the underlying distance:

$$d = -\tfrac{3}{4}\ln\left(1-\tfrac{4p}{3}\right)$$

At $p = 0.06$ this gives 0.0625, barely a correction. At $p = 0.3$ it gives 0.383, a 28 % increase. At $p = 0.6$ it diverges towards infinity, which is the model honestly reporting that the sequences have saturated and no date can be recovered from them.

**The clock is not a clock everywhere.** Rates differ between lineages with generation time and metabolic rate, between genes under different constraint, and between sites within a gene — a third-codon position and a first are not the same instrument. Relaxed-clock methods estimate a rate distribution instead of assuming one, and every molecular date needs a calibration from the fossil record, which means every molecular date inherits the fossil record's uncertainty whether or not the published interval shows it.

**Likelihood replaced parsimony because it uses the model.** Parsimony counts changes; likelihood asks how probable the observed data are under a stated substitution model and a tree with stated branch lengths, and prefers the tree that makes the data most probable. That lets it account for multiple hits, for unequal base composition and for rate variation across sites — all the things that make parsimony mislead when branches are long and rates are high.

**Support is measured by resampling.** A **bootstrap** resamples the alignment's columns with replacement, rebuilds the tree, and records how often each grouping reappears: 95 of 100 replicates recovering a clade is 95 % support. It measures whether the signal is spread across the data or carried by a handful of sites. It does not measure whether the model is right, which is a different and usually larger source of error.`,
    terms: [
      ['Molecular clock', 'The use of a roughly constant substitution rate to date a divergence.'],
      ['Substitution rate', 'Substitutions per site per unit time, which must be doubled when comparing two lineages.'],
      ['Jukes–Cantor correction', 'The correction from observed differences to true substitutions, which diverges as sequences saturate.'],
      ['Likelihood', 'Choosing the tree that makes the observed data most probable under a stated substitution model.'],
      ['Bootstrap', 'Resampling alignment columns to measure how consistently a grouping is recovered.'],
    ],
    math: [
      [r`t=\frac{d}{2\mu}`, 'Divergence time from distance and per-lineage rate.'],
      [r`d=-\tfrac34\ln\left(1-\tfrac{4p}{3}\right)`, 'Jukes–Cantor corrected distance from observed difference p.'],
    ],
    example: {
      title: 'A correction that matters',
      q: 'Two sequences differ at 30 % of sites. What is the Jukes–Cantor corrected distance?',
      a: r`$d = -0.75\ln(1-0.4) = -0.75\times(-0.5108) = 0.383$ substitutions per site — 28 % more than the observed 0.30, because multiple hits have hidden changes.`,
    },
    pitfall: ['“Divergence time is the distance divided by the substitution rate.”', 'It is the distance divided by twice the rate, because both lineages have been substituting since the split. Forgetting the factor of two doubles every date, and it is the single commonest arithmetic error in molecular dating.'],
    extension: ['Why observed difference saturates at 0.75', 'With four equally frequent bases, two unrelated sequences agree at a site by chance one time in four, so they differ at 75 % of sites. As real sequences diverge, the observed difference approaches that ceiling asymptotically, and the Jukes–Cantor logarithm diverges as it does. This is why there is a limit to how far back sequence data can see: past saturation the signal is gone, and a correction that returns a large number is reporting absence of information rather than a long time.'],
    checks: [
      { p: 'Two sequences differ at 6 % of sites and each lineage substitutes at 1 × 10⁻⁹ per site per year. How many million years ago did they diverge?', hint: 'Divide by twice the rate.', num: 30, tol: 0.3, why: '0.06/(2 × 10⁻⁹) = 3 × 10⁷ years = 30 My.' },
      { p: 'Two sequences differ at 30 % of sites. What is the Jukes–Cantor corrected distance, in substitutions per site?', hint: 'Use −0.75 ln(1 − 4p/3).', num: 0.3831, tol: 0.001, why: '−0.75 ln(0.6) = 0.3831.' },
    ],
    qs: [
      nq('application', 'Two sequences differ at 6 % of sites. What is the Jukes–Cantor corrected distance?', 0.06254, 0.0002, r`$-0.75\ln(1-0.08) = 0.06254$ — barely different from 0.06, because multiple hits are rare at this divergence.`, 'Jukes–Cantor correction'),
      nq('application', 'A clade is recovered in 95 of 100 bootstrap replicates. What is its bootstrap support, as a percentage?', 95, 0.5, r`$95/100 = 95$ %.`, 'Bootstrap'),
      nq('application', 'A corrected distance of 0.3831 is read against a clock of 0.01 substitutions per site per million years per lineage. How many million years ago was the divergence?', 19.16, 0.1, r`$0.3831/(2\times0.01) = 19.16$ million years.`, 'Substitution rate'),
      mc('concept', 'Why does an observed sequence difference underestimate the number of substitutions?', [
        ['A site that changes twice, or changes back, looks like one change or none', 'Correct — with four bases, multiple hits hide themselves.'],
        ['Because sequencing makes errors', 'Sequencing error is a separate and much smaller problem.'],
        ['Because some sites cannot mutate', 'Invariant sites change the rate, not the direction of the bias.'],
        ['Because alignment removes differences', 'Alignment can introduce errors but is not the systematic cause here.'],
      ], 'Count what a second change at the same site looks like.', 'Jukes–Cantor correction'),
      mc('transfer', 'A correction returns a very large distance for two sequences differing at 65 % of sites. How should that be read?', [
        ['As saturation: the sequences retain no usable signal and no date can be recovered', 'Correct — the model is reporting absence of information.'],
        ['As an extremely ancient but well-estimated divergence', 'Past saturation the estimate has no precision at all.'],
        ['As evidence of an unusually fast clock', 'Rate cannot be separated from time here.'],
        ['As an alignment error', 'It may be, but the ceiling at 0.75 explains it without one.'],
      ], 'Remember what two unrelated sequences look like.', 'Molecular clock'),
      mc('interpretation', 'A tree has 99 % bootstrap support on every node. What has been established?', [
        ['That the signal is spread consistently through the data, not that the substitution model is correct', 'Correct — resampling cannot detect a systematically wrong model.'],
        ['That the tree is almost certainly the true tree', 'A consistently wrong model gives consistently high support for a wrong tree.'],
        ['That there is no homoplasy in the data', 'Homoplasy can be consistent across columns.'],
        ['That the dates are accurate', 'Support says nothing about rates or calibrations.'],
      ], 'Ask what resampling the columns can and cannot vary.', 'Likelihood'),
    ],
  },
];
