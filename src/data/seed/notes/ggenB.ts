import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Genetics & Genomics Units 5–7: genome structure, sequencing and genomics,
 * and gene editing.
 */
export const ggenB: NoteSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ggen-u5-5-1',
    title: 'Genome Size and Content',
    core: r`**How big is a genome?** **Genome size** is the DNA in one haploid set, in base pairs. *E. coli* has about 4.6 Mb, yeast about 12 Mb and the human genome about 3100 Mb. Its mass follows from about 650 g/mol per base pair: $3.1\times10^9\times650/N_A\approx3.35$ pg per haploid set.

**Size is not complexity.** Some amphibians and plants have genomes tens of times larger than ours, and close relatives can differ several-fold. This mismatch between DNA content and apparent complexity is the **C-value paradox**. It is resolved by noting that most of a large genome is not protein-coding.

**Gene density.** Bacteria pack genes tightly: about 4300 genes in 4.6 Mb is about 935 genes per Mb, with genes taking about 88 % of the sequence, so an average gene is about $4.6\times10^6\times0.88/4300\approx941$ bp long. The human genome has about 20 000 protein-coding genes in 3100 Mb, about 6.5 per Mb, and a **coding fraction** of only about 1.5 %, or 46.5 Mb.

**What fills the rest?** Introns, regulatory sequence, genes for RNAs that are never translated and above all **repetitive DNA**: transposon copies make up nearly half the human genome, and satellite repeats fill centromeres.`,
    terms: [
      ['Genome size', 'The number of base pairs in one haploid set of chromosomes.'],
      ['C-value paradox', 'The lack of a simple link between genome size and organismal complexity.'],
      ['Gene density', 'The number of genes per million base pairs.'],
      ['Repetitive DNA', 'Sequences present in many copies, such as transposons and satellites.'],
      ['Coding fraction', 'The share of a genome that codes for protein.'],
    ],
    math: [
      [r`m=\frac{G\times650\ \text{g/mol}}{N_A}`, 'Mass of a genome of G base pairs.'],
      [r`\rho=\frac{\text{genes}}{G\ (\text{Mb})}`, 'Gene density.'],
    ],
    example: {
      title: 'Human coding DNA',
      q: 'About 1.5 % of the 3100 Mb human genome codes for protein. How much is that?',
      a: r`$0.015\times3100=46.5$ Mb.`,
    },
    pitfall: ['“A bigger genome means more genes.”', 'Genome size mostly tracks repetitive and non-coding DNA; gene numbers vary far less.'],
    extension: ['Polyploidy', 'Whole-genome doubling, common in plants, multiplies genome size at once; many duplicate genes are then lost over time.'],
    checks: [
      { p: 'The human genome has about 20 000 protein-coding genes in 3100 Mb. How many genes per Mb? One decimal.', hint: 'Divide.', num: 6.5, tol: 0.05, why: '20 000/3100 ≈ 6.45 genes per Mb.' },
      { p: 'E. coli has about 4300 genes in 4.6 Mb. How many genes per Mb?', hint: 'Divide.', num: 935, tol: 1, why: '4300/4.6 ≈ 935 genes per Mb.' },
    ],
    qs: [
      nq('application', 'About 1.5 % of the 3100 Mb human genome codes for protein. How many Mb is that? One decimal.', 46.5, 0.05, r`$0.015\times3100=46.5$.`, 'Coding fraction'),
      nq('application', 'What is the mass of one haploid human genome of 3.1 × 10⁹ bp, at 650 g/mol per bp, in pg? Two decimals.', 3.35, 0.01, r`$3.1\times10^9\times650/6.022\times10^{23}\approx3.35\times10^{-12}$ g.`, 'Genome size'),
      nq('application', 'In E. coli, genes fill 88 % of 4.6 Mb and there are 4300 of them. What is the average gene length, in bp?', 941, 1, r`$4.6\times10^6\times0.88/4300\approx941$.`, 'Gene density'),
      mc('concept', 'Why does genome size vary far more than gene number among eukaryotes?', [
        ['Most of the variation is in repetitive and non-coding DNA', 'Correct.'],
        ['Larger genomes have proportionally more genes', 'Gene numbers vary much less.'],
        ['Genes are longer in complex organisms in proportion', 'Gene length cannot explain tenfold differences.'],
        ['Genome size is fixed by cell size', 'It is the other way round, if anything.'],
      ], 'The C-value paradox is resolved by non-coding DNA.', 'C-value paradox'),
      mc('transfer', 'Two related plant species differ fourfold in genome size but have similar gene numbers. What is the most likely cause?', [
        ['Different amounts of transposon-derived repeats', 'Correct.'],
        ['Four times as many protein-coding genes', 'Gene numbers are similar.'],
        ['A different genetic code', 'The code is shared.'],
        ['Smaller chromosomes in the larger genome', 'That would make it smaller.'],
      ], 'Repeats expand and contract quickly in evolution.', 'Repetitive DNA'),
      mc('interpretation', 'Bacteria have about 900 genes per Mb, humans about 6. What does this say?', [
        ['Bacterial genomes are compact, with little non-coding DNA', 'Correct.'],
        ['Bacteria have more genes than humans', 'They have fewer, in a much smaller genome.'],
        ['Human genes are 150 times shorter', 'Density reflects spacing, not shorter genes.'],
        ['Bacteria have no regulatory sequence', 'They do, but it is short.'],
      ], 'Density measures how much sequence lies between genes.', 'Gene density'),
    ],
  },
  {
    id: 'ggen-u5-5-2',
    title: 'Gene Families and Transposons',
    core: r`**Duplication.** **Gene duplication** copies a gene, by unequal crossing over, by retrotransposition or with a whole genome. The copies within one genome are **paralogs**; the same gene in two species, separated by speciation, is an ortholog. Most duplicates are soon silenced: a copy that gathers disabling mutations becomes a **pseudogene**. If duplicates arise at rate $\lambda$ per gene and are lost at rate $\delta$, a genome of $n$ genes holds about $n\lambda/\delta$ young duplicate pairs: with 20 000 genes, $\lambda=0.01$ per gene per My and a 4 My half-life ($\delta=\ln2/4$), about 1154.

**Dating divergence.** A **molecular clock** assumes substitutions accumulate at a steady rate $\mu$ per site per year along each lineage, so two copies separated for time $t$ differ by $K=2\mu t$ substitutions per site. With $K=0.2$ and $\mu=10^{-9}$, $t=100$ My.

**Multiple hits.** The observed share of differing sites $p$ underestimates $K$, because some sites changed twice. The Jukes–Cantor correction gives
$$K=-\tfrac34\ln\!\left(1-\tfrac43p\right).$$
For $p=0.3$, $K\approx0.383$; by a Poisson law the share of sites never hit is $e^{-K}\approx68\%$, not 70 %.

**Transposons.** A **transposable element** moves within the genome. DNA transposons cut and paste; retrotransposons copy through RNA and reinsert, so they multiply. A family that grows by 1 % per generation reaches 1000 copies from one in $\ln1000/\ln1.01\approx694$ generations.`,
    terms: [
      ['Gene duplication', 'The copying of a gene, giving a second copy free to change.'],
      ['Paralog', 'One of two genes in the same genome that arose by duplication.'],
      ['Transposable element', 'A DNA sequence that can move or copy itself within a genome.'],
      ['Pseudogene', 'A gene copy disabled by mutations and no longer making a working product.'],
      ['Molecular clock', 'The assumption that substitutions accumulate at a steady rate over time.'],
    ],
    math: [
      [r`K=2\mu t`, 'Divergence between two lineages separated for time t.'],
      [r`K=-\tfrac34\ln\!\left(1-\tfrac43p\right)`, 'Jukes–Cantor correction for multiple hits.'],
    ],
    example: {
      title: 'Dating a duplication',
      q: 'Two paralogs differ by K = 0.2 substitutions per site. With μ = 10⁻⁹ per site per year, when did they split?',
      a: r`$t=K/(2\mu)=10^8$ years, or 100 My.`,
    },
    pitfall: ['“The percentage of differing sites is the number of substitutions.”', 'Sites can change more than once; the Jukes–Cantor correction adds the hidden hits.'],
    extension: ['Subfunctionalization', 'Two copies can each lose different parts of the original job, so both become needed and both are kept.'],
    checks: [
      { p: 'Two paralogs differ by K = 0.2 substitutions per site and μ = 10⁻⁹ per site per year. How long ago did they split, in My?', hint: 't = K/(2μ).', num: 100, tol: 0.5, why: '0.2/(2 × 10⁻⁹) = 10⁸ years.' },
      { p: 'A retrotransposon family grows by 1 % per generation from one copy. After how many generations does it reach 1000 copies? Nearest whole number.', hint: 'ln 1000/ln 1.01.', num: 694, tol: 0.5, why: '6.908/0.00995 ≈ 694.2.' },
    ],
    qs: [
      nq('application', 'Two sequences differ at 30 % of sites. What is the Jukes–Cantor distance? Three decimals.', 0.383, 0.001, r`$-\tfrac34\ln(1-0.4)\approx0.383$.`, 'Molecular clock'),
      nq('application', 'At that distance, how many of 1000 sites are expected never to have changed (Poisson)? Nearest whole number.', 682, 1, r`$1000e^{-0.383}\approx682$.`, 'Molecular clock'),
      nq('application', 'Duplicates arise at 0.01 per gene per My in 20 000 genes and are lost with a 4 My half-life. How many young duplicate pairs are present at steady state? Nearest whole number.', 1154, 1, r`$20\,000\times0.01/(\ln2/4)\approx1154$.`, 'Gene duplication'),
      mc('concept', 'Why can a duplicated gene evolve a new function?', [
        ['One copy keeps the old job, so the other is free to change', 'Correct.'],
        ['Duplicates mutate faster than single genes', 'The rate is the same; constraint is relaxed.'],
        ['Duplication creates a new protein at once', 'The copies are identical at first.'],
        ['Paralogs are never expressed', 'Many are expressed.'],
      ], 'Redundancy relaxes selection on one copy.', 'Gene duplication'),
      mc('transfer', 'A gene copy in the genome has a stop codon in its first exon and no promoter. What is it most likely?', [
        ['A pseudogene', 'Correct.'],
        ['An active paralog', 'It cannot make a full protein.'],
        ['An ortholog', 'Orthologs are in different species.'],
        ['A DNA transposon', 'It is a disabled gene copy, not a mobile element.'],
      ], 'Disabling mutations mark a pseudogene.', 'Pseudogene'),
      mc('interpretation', 'Two distant genes differ at 70 % of sites, close to the 75 % expected for random sequences. What follows?', [
        ['The sites are saturated, so the divergence cannot be estimated well', 'Correct.'],
        ['The genes split very recently', 'High difference means long ago.'],
        ['The molecular clock has stopped', 'Changes continue but are no longer visible.'],
        ['The genes are paralogs', 'Saturation says nothing about paralogs or orthologs.'],
      ], 'Near 75 % the Jukes–Cantor logarithm diverges.', 'Molecular clock'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'ggen-u6-6-1',
    title: 'Assembly and Alignment',
    core: r`**From reads to contigs.** Sequencers read short fragments. Assembly overlaps reads into **contigs**, continuous stretches of reconstructed sequence. Modern assemblers break reads into **k-mers**, every substring of length $k$: a 150 bp read has $150-31+1=120$ k-mers of length 31. A k-mer is useful only if it is unlikely to occur by chance: in a genome of 3.1 Gb read on both strands, the expected chance occurrences $2G/4^k$ fall below one at $k=17$.

**Gaps.** With $N$ reads of length $L$ on a genome of size $G$, the **read depth** is $c=NL/G$. The Lander–Waterman model gives about $Ne^{-c}$ contigs: a million reads at $c=10$ leave about 45.

**Judging an assembly.** The **N50** is the length such that contigs this long or longer hold half the assembly. For contigs of 500, 400, 300, 200 and 100 kb (1500 kb in all), the two longest hold 900 kb ≥ 750, so the N50 is 400 kb.

**Alignment.** **Sequence alignment** lines up two sequences to maximise a score: for example +1 per match, −1 per mismatch and −2 per gap. 40 matches, 5 mismatches and 2 gaps score $40-5-4=31$. Dynamic programming finds the best alignment exactly.`,
    terms: [
      ['Contig', 'A continuous stretch of sequence assembled from overlapping reads.'],
      ['N50', 'The contig length such that contigs at least that long contain half the assembly.'],
      ['k-mer', 'A substring of length k taken from a read or genome.'],
      ['Sequence alignment', 'An arrangement of two sequences that pairs similar positions, scored for matches, mismatches and gaps.'],
      ['Read depth', 'The average number of reads covering a position, c = NL/G.'],
    ],
    math: [
      [r`c=\frac{NL}{G},\quad\text{contigs}\approx Ne^{-c}`, 'Depth and Lander–Waterman contig count.'],
      [r`n_k=L-k+1`, 'Number of k-mers in a read of length L.'],
    ],
    example: {
      title: 'An N50',
      q: 'Contigs of 500, 400, 300, 200 and 100 kb. What is the N50?',
      a: r`Half of 1500 is 750; 500 + 400 = 900 passes it, so the N50 is 400 kb.`,
    },
    pitfall: ['“A higher N50 always means a correct assembly.”', 'Joining contigs wrongly also raises the N50; it measures contiguity, not accuracy.'],
    extension: ['Long reads', 'Reads of tens of kilobases span repeats that short reads cannot, which is why they raise contiguity so much.'],
    checks: [
      { p: 'Contigs are 500, 400, 300, 200 and 100 kb. What is the N50, in kb?', hint: 'Sort and add until half the total.', num: 400, tol: 0.5, why: '500 + 400 = 900 ≥ 750.' },
      { p: 'How many 31-mers does a 150 bp read contain?', hint: 'L − k + 1.', num: 120, tol: 0, why: '150 − 31 + 1 = 120.' },
    ],
    qs: [
      nq('application', 'An alignment has 40 matches (+1), 5 mismatches (−1) and 2 gaps (−2). What is its score?', 31, 0, r`$40-5-4=31$.`, 'Sequence alignment'),
      nq('application', 'What is the smallest k for which 2G/4ᵏ falls below 1 for G = 3.1 × 10⁹?', 17, 0, r`$6.2\times10^9/4^{16}\approx1.44$, $/4^{17}\approx0.36$.`, 'k-mer'),
      nq('application', 'A million reads give depth c = 10. How many contigs does the Lander–Waterman model predict? One decimal.', 45.4, 0.1, r`$10^6e^{-10}\approx45.4$.`, 'Read depth'),
      mc('concept', 'Why do repeats longer than the reads break assemblies?', [
        ['Reads inside a repeat cannot be placed uniquely', 'Correct.'],
        ['Repeats cannot be sequenced at all', 'They are sequenced but are ambiguous.'],
        ['Repeats lower the read depth', 'They often raise it.'],
        ['Assemblers delete repeats by design', 'Ambiguity, not deletion, is the problem.'],
      ], 'Overlaps within a repeat fit several places.', 'Contig'),
      mc('transfer', 'One assembly has a higher N50 but more joins that disagree with a genetic map. Which is better?', [
        ['Not clear from N50 alone; the errors must be weighed', 'Correct.'],
        ['The higher N50, always', 'N50 ignores correctness.'],
        ['The lower N50, always', 'Contiguity also matters.'],
        ['Neither can be judged', 'The map is evidence on accuracy.'],
      ], 'N50 measures contiguity only.', 'N50'),
      mc('interpretation', 'Doubling the reads from 5× to 10× depth reduces the predicted contigs about seventyfold. Why so much?', [
        ['Gaps fall exponentially with depth', 'Correct.'],
        ['Contigs fall in proportion to depth', 'That would only halve them.'],
        ['Longer reads were used', 'The read length did not change.'],
        ['Repeats vanish at high depth', 'Repeats remain.'],
      ], 'Ne^(−c) falls by e⁵ ≈ 148, halved by the doubled N.', 'Read depth'),
    ],
  },
  {
    id: 'ggen-u6-6-2',
    title: 'Expression Profiling and Multiple Testing',
    core: r`**Measuring expression.** RNA sequencing counts reads from each gene. Comparing two conditions, the **fold change** is the ratio of normalised counts, and it is reported as a **log ratio**: 400 against 50 counts is an eightfold change, $\log_2 8=3$. Log ratios make up and down changes symmetric: halving is −1.

**Testing many genes.** Each gene gets a statistical test and a p value. With 20 000 genes and no real differences at all, a threshold of $p<0.01$ still flags about 200 genes by chance. This is the problem of **multiple testing**: the chance of at least one false positive among $m$ independent tests at level $\alpha$ is $1-(1-\alpha)^m$, already 64 % for 20 tests at 0.05.

**Two corrections.**
- The **Bonferroni correction** tests each gene at $\alpha/m$, here $0.05/20\,000=2.5\times10^{-6}$, keeping the family-wise error rate under 5 %. The Šidák version, $1-(1-\alpha)^{1/m}$, is slightly less strict.
- The **false discovery rate** (FDR) controls instead the expected share of false positives among the genes called. If 1000 genes pass $p<0.001$ among 20 000, about 20 of them are expected by chance, an FDR of about 2 %. The Benjamini–Hochberg procedure sets the threshold this way.`,
    terms: [
      ['Fold change', 'The ratio of expression between two conditions.'],
      ['Log ratio', 'The logarithm, usually base 2, of a fold change.'],
      ['Multiple testing', 'Running many tests at once, which inflates the number of chance positives.'],
      ['False discovery rate', 'The expected share of false positives among the results called significant.'],
      ['Bonferroni correction', 'Testing each of m hypotheses at α/m to control the chance of any false positive.'],
    ],
    math: [
      [r`\text{FWER}=1-(1-\alpha)^m`, 'Family-wise error rate for m independent tests.'],
      [r`\text{FDR}\approx\frac{m\,\alpha}{R}`, 'Estimated false discovery rate when R of m tests pass level α.'],
    ],
    example: {
      title: 'A log ratio',
      q: 'A gene has 400 normalised counts in one condition and 50 in the other. What is the log₂ fold change?',
      a: r`$\log_2(400/50)=\log_2 8=3$.`,
    },
    pitfall: ['“p < 0.05 means a 5 % chance that this gene is a false positive.”', 'Among thousands of tests the share of false positives among the hits can be far higher; that is what the FDR measures.'],
    extension: ['Shrinkage', 'Genes with few reads give noisy fold changes; methods pull these towards zero to rank genes more reliably.'],
    checks: [
      { p: 'A gene has 400 counts in one condition and 50 in the other. What is the log₂ fold change?', hint: 'log₂ 8.', num: 3, tol: 0.01, why: '400/50 = 8 = 2³.' },
      { p: 'What Bonferroni threshold keeps the family-wise error at 5 % for 20 000 genes, in units of 10⁻⁶?', hint: 'α/m.', num: 2.5, tol: 0.01, why: '0.05/20 000 = 2.5 × 10⁻⁶.' },
    ],
    qs: [
      nq('application', 'With 20 000 genes and no true differences, how many pass p < 0.01 by chance?', 200, 1, r`$20\,000\times0.01=200$.`, 'Multiple testing'),
      nq('application', 'What is the chance of at least one false positive among 20 independent tests at 0.05, in %? One decimal.', 64.2, 0.1, r`$1-0.95^{20}\approx0.642$.`, 'Multiple testing'),
      nq('application', '1000 of 20 000 genes pass p < 0.001. What is the estimated false discovery rate, in %?', 2, 0.05, r`$20\,000\times0.001/1000=0.02$.`, 'False discovery rate'),
      mc('concept', 'Why are fold changes usually shown on a log scale?', [
        ['Doubling and halving become +1 and −1, symmetric about zero', 'Correct.'],
        ['Logs remove noise', 'They change the scale, not the noise.'],
        ['Counts are already logarithms', 'Counts are raw numbers.'],
        ['It makes all changes positive', 'Decreases are negative.'],
      ], 'Ratios are multiplicative.', 'Log ratio'),
      mc('transfer', 'A screen of 20 000 genes wants many candidates to follow up and can tolerate some false leads. Which control fits?', [
        ['A false discovery rate', 'Correct.'],
        ['Bonferroni', 'It is very strict and loses true hits.'],
        ['No correction', 'Hundreds of false hits would follow.'],
        ['Testing only one gene', 'That defeats the screen.'],
      ], 'FDR trades a known share of false leads for power.', 'False discovery rate'),
      mc('interpretation', 'A study reports 300 genes at p < 0.05 from 6000 tested, without correction. What is the concern?', [
        ['About 300 would be expected by chance alone', 'Correct.'],
        ['There is no concern', '6000 × 0.05 = 300.'],
        ['The fold changes must be wrong', 'The issue is the count of chance hits.'],
        ['Too few genes were tested', 'The issue is the threshold.'],
      ], 'Compare the hits with mα.', 'Multiple testing'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'ggen-u6-6-3',
    title: 'Clinical Genomics and Genetic Testing',
    core: r`**What is actually sequenced.** The exome is the protein-coding part of the genome, about 1.5 % of 3100 Mb, so roughly 46.5 Mb. Sequencing it at 100× means about 4.65 Gb of raw sequence, a hundredth of what the same depth over the whole genome would take. That ratio is the whole argument for exome sequencing: most known coding variants for a fraction of the data.

**A test is not a diagnosis.** Take a condition affecting 1 in 1000 people and a test with 99 % **sensitivity** and 99 % **specificity**. Among 100 000 people, 100 are affected and 99 of them test positive; 99 900 are unaffected and 999 of them test positive anyway. The **positive predictive value** is $99/(99+999)=9.0\,\%$: nine positives in ten are false. Nothing is wrong with the test. The arithmetic is driven by the rarity of the condition, and it is why screening a whole population is a different problem from testing someone with symptoms.

**Where to spend the effort.** Raising specificity to 99.9 % at the same prevalence and sensitivity lifts the predictive value from 9.0 % to $99/(99+99.9)=49.8\,\%$. Raising sensitivity instead would barely move it. When a condition is rare, false positives dominate, so specificity is what matters.

**Variants of uncertain significance.** The more genes a panel reads, the more often it returns something nobody can interpret. If each of 50 genes has a 2 % chance of yielding a **variant of uncertain significance**, the chance of at least one is $1-0.98^{50}\approx63.6\,\%$. Larger panels find more real answers and far more unanswerable ones.

This is genomics rather than clinical practice: the subject is the arithmetic behind a test. Nothing here is advice about testing for any individual, which is a matter for a clinician or a genetic counsellor.`,
    terms: [
      ['Exome', 'The protein-coding part of the genome, about 1.5 % of its length.'],
      ['Sensitivity', 'The share of affected people a test calls positive.'],
      ['Specificity', 'The share of unaffected people a test calls negative.'],
      ['Positive predictive value', 'The share of positive results that are true positives.'],
      ['Variant of uncertain significance', 'A variant that cannot be classified as benign or disease-causing.'],
    ],
    math: [
      [r`\text{PPV}=\frac{\pi\,\mathrm{Se}}{\pi\,\mathrm{Se}+(1-\pi)(1-\mathrm{Sp})}`, 'Bayes’ rule for a positive result.'],
      [r`P(\ge 1)=1-(1-p)^{n}`, 'At least one uncertain variant across n genes.'],
    ],
    example: {
      title: 'Nine in ten wrong',
      q: 'Prevalence 1 in 1000, sensitivity and specificity both 99 %. What is the predictive value?',
      a: r`$99/(99+999)=9.0\,\%$.`,
    },
    pitfall: ['“A 99 % accurate test means a positive is 99 % likely to be right.”', 'At a prevalence of 1 in 1000 it is about 9 % likely; the prevalence does most of the work.'],
    extension: ['Why a second, different test helps', 'Confirming a positive with an independent test multiplies the two specificities, which is why screening programmes are built as a cheap first test followed by a precise second one.'],
    checks: [
      { p: 'The exome is 1.5 % of a 3100 Mb genome. How many Mb is that? One decimal.', hint: 'Take 1.5 %.', num: 46.5, tol: 0.1, why: '0.015 × 3100 = 46.5 Mb.' },
      { p: 'Sequencing 46.5 Mb at 100× gives how many Gb of raw sequence? Two decimals.', hint: 'Multiply, then convert.', num: 4.65, tol: 0.02, why: '46.5 × 100 = 4650 Mb = 4.65 Gb.' },
    ],
    qs: [
      nq('application', 'Prevalence 1 in 1000, sensitivity 99 %, specificity 99 %. What is the positive predictive value, in %? Two decimals.', 9.02, 0.02, r`$0.99(0.001)/[0.99(0.001)+0.01(0.999)]=0.0902$.`, 'Positive predictive value'),
      nq('application', 'Raise the specificity to 99.9 % at the same prevalence and sensitivity. What is the new predictive value, in %? Two decimals.', 49.77, 0.05, r`$0.00099/(0.00099+0.000999)=0.4977$.`, 'Specificity'),
      nq('application', 'A panel of 50 genes each returns an uninterpretable variant 2 % of the time. What is the chance of at least one, in %? Two decimals.', 63.58, 0.05, r`$1-0.98^{50}=0.6358$.`, 'Variant of uncertain significance'),
      mc('concept', 'Why is the predictive value so low when the test itself is 99 % accurate both ways?', [
        ['The unaffected group is a thousand times larger, so its 1 % of false positives outnumbers the true positives', 'Correct.'],
        ['The test is badly calibrated', 'It performs exactly as stated.'],
        ['Sensitivity is too low', 'It catches 99 of the 100 affected people.'],
        ['The sample is too small', 'The ratio does not depend on sample size.'],
      ], 'A small percentage of a very large group beats a large percentage of a tiny one.', 'Positive predictive value'),
      mc('transfer', 'For a rare condition, which improvement raises the predictive value more: sensitivity from 99 % to 99.9 %, or specificity?', [
        ['Specificity, because false positives come from the much larger unaffected group', 'Correct.'],
        ['Sensitivity, because it catches more cases', 'It can add at most one more true positive here.'],
        ['Both equally', 'The groups differ in size by a factor of a thousand.'],
        ['Neither; only prevalence matters', 'Specificity moved it from 9 % to 50 %.'],
      ], 'The denominator is dominated by false positives.', 'Sensitivity'),
      mc('interpretation', 'What does a 64 % chance of at least one uninterpretable variant imply for large gene panels?', [
        ['Breadth has a cost: most people will get a result nobody can act on', 'Correct.'],
        ['Large panels should never be used', 'They also find more real answers.'],
        ['Uncertain variants are usually harmful', 'Uncertain means unclassified.'],
        ['The panel is faulty', 'This is what reading 50 genes implies.'],
      ], 'The probability of at least one compounds across genes.', 'Variant of uncertain significance'),
    ],
  },
  {
    id: 'ggen-u7-7-1',
    title: 'CRISPR–Cas9 Targeting',
    core: r`**A programmable cutter.** **Cas9** is a bacterial nuclease that cuts DNA where a **guide RNA** pairs with it. The guide carries 20 nucleotides that match the target, and Cas9 also needs a **PAM**, the short motif NGG next to the target on the DNA. Where both fit, Cas9 makes a blunt **double-strand break** about 3 bp from the PAM.

**How often can we target?** NGG occurs with chance 1/16 at each position of each strand, so about $2\times1000/16=125$ PAMs per kb, one every 16 bp on a strand on average: almost every gene can be targeted.

**How specific is it?** A random 20-nt sequence followed by NGG occurs with chance $4^{-20}/16$ per position. Over both strands of a 3.1 Gb genome the expected chance exact matches are $2\times3.1\times10^9/(4^{20}\times16)\approx3.5\times10^{-4}$. But Cas9 tolerates some mismatches. A 20-nt guide has $20\times3=60$ one-mismatch variants and $\binom{20}{2}\times9=1710$ two-mismatch variants, so sites with at most two mismatches are expected about 0.62 times by chance. Such near-matches are **off-target sites**, and guides are chosen to avoid them.`,
    terms: [
      ['Guide RNA', 'The RNA whose 20-nucleotide spacer pairs with the DNA target and directs Cas9.'],
      ['PAM', 'The protospacer-adjacent motif, NGG for Cas9, required next to the target.'],
      ['Cas9', 'The RNA-guided nuclease of the CRISPR system that cuts both DNA strands.'],
      ['Off-target site', 'A genomic site similar to the target where Cas9 may also cut.'],
      ['Double-strand break', 'A cut through both strands of the DNA double helix.'],
    ],
    math: [
      [r`E=\frac{2G}{4^{20}\times16}`, 'Expected chance exact matches of a guide plus NGG.'],
      [r`n_m=\binom{20}{m}3^m`, 'Number of sequences with exactly m mismatches.'],
    ],
    example: {
      title: 'PAM density',
      q: 'How many NGG motifs are expected per kb of random DNA, on both strands?',
      a: r`$2\times1000/16=125$.`,
    },
    pitfall: ['“A 20-nt guide matches only one place, so off-target cutting is impossible.”', 'Cas9 tolerates mismatches, and near-matches are expected by chance in large genomes.'],
    extension: ['Other PAMs', 'Engineered or related nucleases recognise other motifs, widening the sites that can be reached.'],
    checks: [
      { p: 'How many NGG PAMs are expected per kb of random DNA, counting both strands?', hint: '2 × 1000/16.', num: 125, tol: 0.5, why: 'Each strand has a 1/16 chance at each position.' },
      { p: 'How many exact chance matches of a 20-nt guide plus NGG are expected in 3.1 Gb (both strands), in units of 10⁻⁴? Two decimals.', hint: '2G/(4²⁰ × 16).', num: 3.52, tol: 0.01, why: '6.2 × 10⁹/(1.1 × 10¹² × 16) ≈ 3.52 × 10⁻⁴.' },
    ],
    qs: [
      nq('application', 'How many sequences differ from a 20-nt guide at exactly one position?', 60, 0, r`$20\times3=60$.`, 'Off-target site'),
      nq('application', 'How many chance sites with at most two mismatches (plus NGG) are expected in 3.1 Gb? Two decimals.', 0.62, 0.01, r`$(1+60+1710)\times3.52\times10^{-4}\approx0.62$.`, 'Off-target site'),
      nq('application', 'On one strand, what is the average spacing between NGG motifs, in bp?', 16, 0.1, r`One in 16 positions.`, 'PAM'),
      mc('concept', 'Why does Cas9 need a PAM as well as a matching guide?', [
        ['The PAM is read by the protein itself and licenses unwinding of the target', 'Correct.'],
        ['The PAM pairs with the guide RNA', 'The guide pairs with the 20-nt target, not the PAM.'],
        ['The PAM marks where the gene starts', 'It has nothing to do with genes.'],
        ['The PAM is added by the cell after cutting', 'It is part of the target DNA.'],
      ], 'Protein contacts with the NGG motif come before base pairing.', 'PAM'),
      mc('transfer', 'Two guides target the same gene. One has three near-matches elsewhere with two mismatches each; the other has none under four mismatches. Which do you choose?', [
        ['The second, because near-matches are the main off-target risk', 'Correct.'],
        ['The first, because more matches means better cutting', 'They are matches elsewhere, not at the target.'],
        ['Either, since Cas9 needs a perfect match', 'It tolerates mismatches.'],
        ['Neither can be used', 'The second is a good guide.'],
      ], 'Fewer near-matches means fewer unwanted cuts.', 'Off-target site'),
      mc('interpretation', 'A guide works in a 4.6 Mb bacterial genome but shows off-target cuts in a 3.1 Gb genome. Why?', [
        ['A genome 700 times larger holds far more chance near-matches', 'Correct.'],
        ['Cas9 behaves differently in eukaryotes by nature', 'Size alone explains it.'],
        ['The PAM is missing in bacteria', 'Cas9 comes from bacteria.'],
        ['The guide is longer in the larger genome', 'The guide is the same.'],
      ], 'Expected chance sites scale with genome size.', 'Off-target site'),
    ],
  },
  {
    id: 'ggen-u7-7-2',
    title: 'Editing Outcomes and Gene Drives',
    core: r`**Two ways to mend a cut.** A double-strand break is repaired either by **non-homologous end joining**, which rejoins the ends and often gains or loses a few base pairs, or by **homology-directed repair**, which copies a template and so can write in a chosen sequence. End joining is the common outcome unless a template is supplied.

**Knockouts by accident.** A small insertion or deletion shifts the reading frame unless its length is a multiple of three. If lengths of 1, 2 and 3 bases were equally likely, two of the three give a **frameshift**, so about 66.7 % of edited alleles lose the protein.

**Two alleles, one cell.** A diploid cell has two copies. If each allele is edited independently with probability 0.6, both are edited with chance $0.6^2=36\%$ and at least one with chance $1-0.4^2=84\%$. Cells and alleles that differ within one organism make it a **mosaic**, which is why edited founders are usually bred on.

**Gene drives.** A **gene drive** carries the editing machinery itself and converts the other allele in the germ line, so a heterozygote passes it on to more than half its gametes. With conversion efficiency $e$, an allele at frequency $q$ gives gametes carrying it with probability $q+e\,q(1-q)$. From $q=0.05$ and $e=0.9$ one generation gives 0.093, and 8 generations pass 0.99. This is why laboratory work on drives is done under containment: the whole point of a drive is to spread without being selected for.`,
    terms: [
      ['Non-homologous end joining', 'Repair that rejoins broken ends directly, often adding or losing a few bases.'],
      ['Homology-directed repair', 'Repair that copies a homologous template, allowing a chosen sequence to be written in.'],
      ['Frameshift', 'An insertion or deletion whose length is not a multiple of three, which changes every later codon.'],
      ['Mosaicism', 'The presence of cells with different edits within one organism.'],
      ['Gene drive', 'A construct that converts the homologous allele in the germ line, so it is inherited by more than half the offspring.'],
    ],
    math: [
      [r`P(\text{both})=p^2,\quad P(\text{at least one})=1-(1-p)^2`, 'Editing of two alleles independently.'],
      [r`q'=q+e\,q(1-q)`, 'Allele frequency after germ-line conversion with efficiency e.'],
    ],
    example: {
      title: 'Editing both copies',
      q: 'Each allele is edited with probability 0.6. What is the chance that at least one is edited?',
      a: r`$1-0.4^2=0.84$.`,
    },
    pitfall: ['“Cutting a gene always knocks it out.”', 'In-frame indels of three, six or nine bases can leave a working protein, and perfect rejoining restores the original.'],
    extension: ['Base editing', 'Enzymes fused to a disabled Cas9 change one base without cutting, so the outcome does not depend on which repair pathway acts.'],
    checks: [
      { p: 'If insertions or deletions of 1, 2 or 3 bases are equally likely, what percentage shift the reading frame? One decimal.', hint: 'Two of three lengths are not multiples of 3.', num: 66.7, tol: 0.1, why: '2/3 ≈ 0.667.' },
      { p: 'Each allele of a diploid gene is edited with probability 0.6. What percentage of cells have both edited?', hint: 'p².', num: 36, tol: 0.1, why: '0.6² = 0.36.' },
    ],
    qs: [
      nq('application', 'With the same 0.6 per allele, what percentage of cells have at least one allele edited?', 84, 0.1, r`$1-0.4^2=0.84$.`, 'Mosaicism'),
      nq('application', 'A drive is at q = 0.05 with conversion efficiency 0.9. What is q after one generation? Three decimals.', 0.093, 0.001, r`$0.05+0.9\times0.05\times0.95\approx0.0928$.`, 'Gene drive'),
      nq('application', 'Starting from q = 0.05 with e = 0.9, after how many generations does q first exceed 0.99?', 8, 0, r`Iterating $q+0.9q(1-q)$ passes 0.99 at generation 8.`, 'Gene drive'),
      mc('concept', 'Why does supplying a homologous template change the outcome of a cut?', [
        ['It lets homology-directed repair copy a chosen sequence into the break', 'Correct.'],
        ['It stops Cas9 cutting', 'The cut still happens.'],
        ['It makes end joining more accurate', 'End joining ignores templates.'],
        ['It changes the PAM', 'The PAM is unchanged.'],
      ], 'HDR needs a template; NHEJ does not.', 'Homology-directed repair'),
      mc('transfer', 'An experiment needs a precise single-base change, not a knockout. What matters most?', [
        ['Favouring homology-directed repair, or using a base editor', 'Correct.'],
        ['Cutting as often as possible', 'More cuts give more random indels.'],
        ['A guide with many off-target sites', 'That is a drawback.'],
        ['Avoiding any template', 'A template is what makes the change precise.'],
      ], 'Only template-based repair writes a chosen sequence.', 'Homology-directed repair'),
      mc('interpretation', 'Sequencing an edited founder shows four different indels in one tissue. What does that mean?', [
        ['Different cells were edited independently, so the animal is a mosaic', 'Correct.'],
        ['Four genes were targeted', 'One guide was used.'],
        ['The sequencing failed', 'Multiple alleles are expected.'],
        ['The edit did not work', 'It worked in several ways.'],
      ], 'Editing happens cell by cell after the construct is delivered.', 'Mosaicism'),
    ],
  },
];
