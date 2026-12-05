import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Genetics & Genomics Units 1–4: Mendelian genetics, chromosomes and
 * linkage, quantitative genetics and population genetics.
 */
export const ggenA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ggen-u1-1-1',
    title: 'Segregation and Probability',
    core: r`**Two copies, one passed on.** A diploid carries two copies of each gene, which may be different **alleles**. Mendel’s **law of segregation** says the two copies separate when gametes form, so each gamete gets one, at random. A cross of two heterozygotes $Aa\times Aa$ gives $AA$, $Aa$ and $aa$ in the ratio 1 : 2 : 1, and, if $A$ is dominant, a 3 : 1 phenotype ratio.

**Rules for combining chances.**
- The **product rule**: the chance that independent events all happen is the product of their chances. From $AaBbCc\times AaBbCc$ the chance of $aabbcc$ is $(1/4)^3=1/64\approx1.56\%$.
- The **sum rule**: the chance that one of several mutually exclusive outcomes happens is the sum.

**Conditional chances.** Among dominant-looking offspring of $Aa\times Aa$, the heterozygotes are 2 of the 3 equally likely kinds ($AA$, $Aa$, $aA$), so a dominant-looking plant is heterozygous with probability 2/3.

**Families.** The number of recessive-phenotype children among $n$ from $Aa\times Aa$ follows a **binomial** law:
$$P(k)=\binom{n}{k}\left(\tfrac14\right)^k\left(\tfrac34\right)^{n-k}.$$
Exactly one of four is $4\times0.25\times0.75^3\approx42\%$; at least one of four is $1-0.75^4\approx68\%$. To be 95 % sure of seeing at least one recessive child needs $n\ge\ln0.05/\ln0.75\approx10.4$, so 11 children.`,
    terms: [
      ['Allele', 'One of the alternative forms of a gene.'],
      ['Law of segregation', 'The two copies of a gene separate into different gametes, each with probability ½.'],
      ['Product rule', 'The probability that independent events all happen is the product of their probabilities.'],
      ['Sum rule', 'The probability of one of several mutually exclusive outcomes is the sum of their probabilities.'],
      ['Binomial probability', 'The chance of k successes in n independent trials, each with probability p.'],
    ],
    math: [
      [r`P(k)=\binom{n}{k}p^k(1-p)^{n-k}`, 'Binomial probability of k of n offspring with probability p each.'],
      [r`P(\text{at least one})=1-(1-p)^n`, 'Chance of at least one success in n trials.'],
    ],
    example: {
      title: 'A trihybrid cross',
      q: 'What fraction of offspring of AaBbCc × AaBbCc are aabbcc?',
      a: r`$(1/4)^3=1/64\approx1.56\%$.`,
    },
    pitfall: ['“After three dominant children, the fourth must be recessive.”', 'Each child is an independent draw; earlier children do not change the ¼ chance.'],
    extension: ['Incomplete dominance', 'When heterozygotes are intermediate, as in snapdragon flower colour, the phenotype ratio equals the 1 : 2 : 1 genotype ratio.'],
    checks: [
      { p: 'Aa × Aa parents have four children. What is the chance that exactly one shows the recessive phenotype, in %? One decimal.', hint: 'Binomial with n = 4, p = ¼.', num: 42.2, tol: 0.1, why: '4 × 0.25 × 0.75³ ≈ 0.422.' },
      { p: 'What is the chance that at least one of the four shows it, in %? One decimal.', hint: '1 − 0.75⁴.', num: 68.4, tol: 0.1, why: '1 − 0.316 ≈ 0.684.' },
    ],
    qs: [
      nq('application', 'Among dominant-looking offspring of Aa × Aa, what fraction is heterozygous, in %? One decimal.', 66.7, 0.1, r`2 of the 3 equally likely dominant genotypes: $2/3$.`, 'Law of segregation'),
      nq('application', 'What percentage of offspring of AaBbCc × AaBbCc are aabbcc? Two decimals.', 1.56, 0.01, r`$(1/4)^3=1/64$.`, 'Product rule'),
      nq('application', 'How many children must Aa × Aa parents have for a 95 % chance of at least one recessive-phenotype child?', 11, 0, r`$n\ge\ln0.05/\ln0.75\approx10.4$, so 11.`, 'Binomial probability'),
      mc('concept', 'Why does a cross of two heterozygotes give a 3 : 1 phenotype ratio?', [
        ['Each parent passes A or a with probability ½, and A masks a', 'Correct.'],
        ['Three-quarters of the gametes carry A', 'Each parent makes A and a equally.'],
        ['The recessive allele is lost in meiosis', 'It is passed on equally.'],
        ['Heterozygotes are three times as fit', 'Fitness is not involved.'],
      ], 'Segregation gives 1 : 2 : 1 genotypes; dominance turns this into 3 : 1.', 'Law of segregation'),
      mc('transfer', 'A breeder wants to know whether a dominant-looking plant is AA or Aa. What is the best cross?', [
        ['A test cross to an aa plant', 'Correct.'],
        ['A cross to another dominant-looking plant', 'Both could hide a.'],
        ['Self-crossing an aa plant', 'That says nothing about the unknown.'],
        ['No cross is needed', 'The phenotype does not show the genotype.'],
      ], 'An aa partner reveals every allele the unknown passes on.', 'Law of segregation'),
      mc('interpretation', 'Parents Aa × Aa have had three dominant-looking children. What is the chance their next child is recessive?', [
        ['One quarter, as for any child', 'Correct.'],
        ['Certain, to make up the ratio', 'Children are independent.'],
        ['Zero', 'Each child has the same chance.'],
        ['One half', 'Each parent passes a with probability ½, so ¼ for aa.'],
      ], 'Independent events do not remember earlier results.', 'Product rule'),
    ],
  },
  {
    id: 'ggen-u1-1-2',
    title: 'Independent Assortment and Chi-Square',
    core: r`**Independent assortment.** Genes on different chromosomes (or far apart on one) are passed on independently. A dihybrid cross $AaBb\times AaBb$ gives four phenotype classes in the ratio 9 : 3 : 3 : 1. A plant heterozygous for $n$ such genes makes $2^n$ kinds of gamete, and the F2 has $3^n$ genotype classes.

**Testing a ratio.** Observed counts never match a ratio exactly. The **chi-square test** measures the mismatch:
$$\chi^2=\sum\frac{(O-E)^2}{E},$$
compared with the χ² distribution with **degrees of freedom** equal to the number of classes minus one (minus any parameters estimated from the data). For 3 degrees of freedom the 5 % critical value is 7.81.

**Mendel’s peas.** Mendel counted 315 round yellow, 108 round green, 101 wrinkled yellow and 32 wrinkled green seeds (556 in all). The expected counts are 312.75, 104.25, 104.25 and 34.75, and χ² ≈ 0.47: a very good fit.

**Test crosses.** Crossing $AaBb$ to $aabb$ shows the gametes directly, in a 1 : 1 : 1 : 1 ratio if the genes assort independently. With 100 offspring split 30, 20, 25 and 25, χ² = 2.0 with 3 degrees of freedom, well below 7.81.

**Sample size matters.** The same proportions give a χ² that grows with $n$: a 55 : 45 split in a 1 : 1 test gives $\chi^2=0.01n$, significant (above 3.84) only once $n\ge385$.`,
    terms: [
      ['Independent assortment', 'Genes on different chromosomes pass to gametes independently of each other.'],
      ['Dihybrid cross', 'A cross between parents heterozygous for two genes.'],
      ['Chi-square test', 'A test of observed counts against expected counts, using Σ(O − E)²/E.'],
      ['Degrees of freedom', 'The number of classes minus one (minus estimated parameters).'],
      ['Test cross', 'A cross to a homozygous recessive partner, which shows the other parent’s gametes.'],
    ],
    math: [
      [r`\chi^2=\sum\frac{(O-E)^2}{E}`, 'Chi-square statistic.'],
      [r`\text{gametes}=2^n,\qquad\text{F}_2\text{ genotypes}=3^n`, 'Counts for n independent heterozygous genes.'],
    ],
    example: {
      title: 'Mendel’s dihybrid counts',
      q: 'Compute χ² for 315, 108, 101 and 32 against 9 : 3 : 3 : 1.',
      a: r`Expected 312.75, 104.25, 104.25, 34.75; $\chi^2\approx0.016+0.135+0.101+0.218\approx0.47$.`,
    },
    pitfall: ['“A small χ² proves the hypothesis.”', 'A small χ² means the data do not contradict it; another hypothesis might fit too.'],
    extension: ['Too good to be true?', 'R. A. Fisher noted that Mendel’s data as a whole fit his ratios more closely than chance would usually allow; how this happened is still debated.'],
    checks: [
      { p: 'What is χ² for Mendel’s 315, 108, 101 and 32 against 9 : 3 : 3 : 1? Two decimals.', hint: 'Σ(O − E)²/E with N = 556.', num: 0.47, tol: 0.01, why: '≈ 0.470.' },
      { p: 'What is the 5 % critical value of χ² for 3 degrees of freedom? Two decimals.', hint: 'Four classes.', num: 7.81, tol: 0.01, why: '7.815.' },
    ],
    qs: [
      nq('application', 'How many kinds of gamete does a plant heterozygous for four independent genes make?', 16, 0, r`$2^4=16$.`, 'Independent assortment'),
      nq('application', 'How many genotype classes appear in the F2 of a trihybrid cross?', 27, 0, r`$3^3=27$.`, 'Dihybrid cross'),
      nq('application', 'A test cross gives 30, 20, 25 and 25 offspring. What is χ² against 1 : 1 : 1 : 1? One decimal.', 2.0, 0.05, r`$(25+25+0+0)/25=2.0$.`, 'Chi-square test'),
      mc('concept', 'Why does a dihybrid cross give 9 : 3 : 3 : 1?', [
        ['Two independent 3 : 1 ratios multiply', 'Correct.'],
        ['There are 16 genes', 'There are two genes and 16 gamete combinations.'],
        ['Dominant alleles are three times as common', 'Alleles segregate equally.'],
        ['Linked genes stay together', 'Linkage would distort the ratio.'],
      ], '(3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.', 'Independent assortment'),
      mc('transfer', 'A test cross gives 45 % parental and 55 % recombinant classes with only 40 offspring. What should you do?', [
        ['Collect more offspring before concluding anything', 'Correct.'],
        ['Conclude the genes are linked', 'Recombinants would be fewer than half.'],
        ['Conclude Mendel was wrong', 'The deviation is small.'],
        ['Use a 9 : 3 : 3 : 1 ratio', 'A test cross expects 1 : 1 : 1 : 1.'],
      ], 'Small samples rarely give significant χ².', 'Chi-square test'),
      mc('interpretation', 'Four classes give χ² = 12 against 9 : 3 : 3 : 1. What do you conclude at the 5 % level?', [
        ['Reject the 9 : 3 : 3 : 1 hypothesis', 'Correct.'],
        ['Accept it', '12 is above 7.81.'],
        ['The genes must be on different chromosomes', 'The test points the other way.'],
        ['Degrees of freedom are 4', 'Four classes give 3.'],
      ], '12 > 7.81 for 3 degrees of freedom.', 'Degrees of freedom'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ggen-u2-2-1',
    title: 'Sex Linkage',
    core: r`**Genes on the X.** In many animals females are XX and males XY. Genes on the X chromosome have one copy in males, who are **hemizygous**, so a recessive X-linked allele always shows in males. Thomas Hunt Morgan found this with the white-eye allele of the fruit fly *Drosophila*.

**Crosses.** A white-eyed female ($X^wX^w$) crossed to a red-eyed male ($X^+Y$) gives red-eyed daughters ($X^+X^w$) and white-eyed sons ($X^wY$). The **reciprocal cross** (red-eyed female, white-eyed male) gives all red-eyed offspring: for X-linked genes reciprocal crosses differ. A carrier female $X^+X^w$ crossed to a red-eyed male gives white eyes in half of her sons and none of her daughters; crossed to a white-eyed male, half of all offspring are white-eyed (a quarter are white-eyed daughters).

**Populations.** If an X-linked recessive allele has frequency $q$, males show the trait at frequency $q$ but females only at $q^2$. With $q=0.08$, 8 % of males and 0.64 % of females show it, a ratio of $1/q=12.5$.

**Dosage compensation.** Cells balance X-linked gene output between the sexes. In female mammals one X in each cell is inactivated early in development and condensed into a Barr body; the choice is random and clonally inherited, which is why tortoiseshell cats show patches of two coat colours.`,
    terms: [
      ['Sex chromosome', 'A chromosome, such as X or Y, that differs between the sexes.'],
      ['X-linked inheritance', 'Inheritance of genes carried on the X chromosome.'],
      ['Hemizygous', 'Having only one copy of a gene, as males do for X-linked genes.'],
      ['Reciprocal cross', 'A cross repeated with the sexes of the two parental types swapped.'],
      ['Dosage compensation', 'Balancing of X-linked gene expression between the sexes.'],
    ],
    math: [
      [r`f_{\text{males}}=q,\qquad f_{\text{females}}=q^2`, 'Frequencies of an X-linked recessive trait.'],
      [r`\frac{f_{\text{males}}}{f_{\text{females}}}=\frac1q`, 'Male-to-female ratio.'],
    ],
    example: {
      title: 'A carrier female',
      q: 'X⁺Xʷ × X⁺Y: what fraction of the sons have white eyes?',
      a: r`Sons get their X from the mother: half get $X^w$, so 50 %.`,
    },
    pitfall: ['“A son can inherit an X-linked allele from his father.”', 'Fathers pass their Y to sons; a son’s X always comes from his mother.'],
    extension: ['Other systems', 'Birds and butterflies use ZW sex chromosomes: females are ZW, so Z-linked recessives show more often in females.'],
    checks: [
      { p: 'X⁺Xʷ × X⁺Y: what percentage of the sons are white-eyed?', hint: 'Sons get the mother’s X.', num: 50, tol: 0.1, why: 'Half of the mother’s X chromosomes carry w.' },
      { p: 'An X-linked recessive trait is seen in 8 % of males. In what percentage of females is it seen? Two decimals.', hint: 'q².', num: 0.64, tol: 0.005, why: '0.08² = 0.0064.' },
    ],
    qs: [
      nq('application', 'With q = 0.08, how many times more common is the trait in males than in females? One decimal.', 12.5, 0.05, r`$1/0.08=12.5$.`, 'X-linked inheritance'),
      nq('application', 'X⁺Xʷ × XʷY: what percentage of all offspring are white-eyed?', 50, 0.1, r`Half the daughters and half the sons: 50 %.`, 'X-linked inheritance'),
      nq('application', 'X⁺Xʷ × XʷY: what percentage of all offspring are white-eyed daughters?', 25, 0.1, r`$\tfrac12\times\tfrac12=25\%$.`, 'Hemizygous'),
      mc('concept', 'Why do recessive X-linked traits show more often in males?', [
        ['Males have one X, so one recessive allele is enough', 'Correct.'],
        ['The Y chromosome carries the allele', 'The allele is on the X.'],
        ['Females lose an X in every cell', 'One X is inactivated, not lost, and at random.'],
        ['Males inherit two X chromosomes', 'They inherit one.'],
      ], 'Males are hemizygous for X-linked genes.', 'Hemizygous'),
      mc('transfer', 'Reciprocal crosses for a trait give the same results. What does this suggest?', [
        ['The gene is autosomal', 'Correct.'],
        ['The gene is X-linked', 'X-linked genes give different reciprocal results.'],
        ['The gene is on the Y', 'Y-linked traits pass only father to son.'],
        ['The trait is not inherited', 'It could still be autosomal and inherited.'],
      ], 'Only sex-linked genes make the sex of the parent matter.', 'Reciprocal cross'),
      mc('interpretation', 'A female cat has patches of orange and black fur, an X-linked difference. What explains the patches?', [
        ['Random X inactivation, inherited by each cell’s descendants', 'Correct.'],
        ['Two Y chromosomes', 'She is XX.'],
        ['Mutation in every patch', 'The pattern is too regular for that.'],
        ['Incomplete dominance in every cell', 'Each patch shows one allele fully.'],
      ], 'Each patch descends from a cell that silenced one X.', 'Dosage compensation'),
    ],
  },
  {
    id: 'ggen-u2-2-2',
    title: 'Three-Point Mapping',
    core: r`**Mapping three genes at once.** A test cross of a fly heterozygous for three linked genes ($abc/+++$) gives eight offspring classes. The two most common are **parental**; the two rarest are **double crossovers**. Comparing a double crossover with the parentals shows which gene is in the middle: it is the one whose allele has switched.

**An example.** Among 1000 offspring: 710 parental, 90 with a crossover between $a$ and $b$, 190 between $b$ and $c$, and 10 double crossovers. Then
- $a$–$b$: $(90+10)/1000=10$ cM;
- $b$–$c$: $(190+10)/1000=20$ cM;
- $a$–$c$: 30 cM by adding, though only $(90+190)/1000=28\%$ of offspring are recombinant for $a$ and $c$, because double crossovers restore the parental combination of the outer genes.

**Interference.** With no interference, double crossovers would occur at $0.10\times0.20=2\%$, 20 of 1000. Only 10 were seen. The **coefficient of coincidence** is observed over expected doubles, $10/20=0.5$, and **interference** is $1-0.5=0.5$: one crossover makes another nearby less likely.

**Gene order.** The order is the one that turns the double crossovers into parentals with the fewest changes, so mapping needs no assumption about where the genes lie.`,
    terms: [
      ['Genetic map', 'An ordering of genes with distances in centimorgans from recombination.'],
      ['Double crossover', 'Two crossovers in adjacent intervals, which switch only the middle gene.'],
      ['Coefficient of coincidence', 'Observed double crossovers divided by the number expected without interference.'],
      ['Interference', 'One minus the coefficient of coincidence.'],
      ['Gene order', 'The sequence of genes along the chromosome, found from double crossovers.'],
    ],
    math: [
      [r`\text{CoC}=\frac{\text{observed DCO}}{r_1r_2N},\qquad I=1-\text{CoC}`, 'Coincidence and interference.'],
      [r`d_{ab}=\frac{\text{SCO}_{ab}+\text{DCO}}{N}`, 'Interval distance includes the double crossovers.'],
    ],
    example: {
      title: 'Expected doubles',
      q: 'Intervals of 10 and 20 cM, 1000 offspring, no interference. How many double crossovers?',
      a: r`$0.1\times0.2\times1000=20$.`,
    },
    pitfall: ['“Distances add up to the a–c recombination frequency.”', 'Double crossovers between a and c are invisible in a two-point cross, so measured a–c recombination is less than the sum.'],
    extension: ['Physical maps', 'Genome sequences now give physical positions directly; genetic maps remain useful because they show where crossovers actually happen.'],
    checks: [
      { p: 'With 10 and 20 cM intervals and no interference, how many double crossovers are expected in 1000 offspring?', hint: 'r₁r₂N.', num: 20, tol: 0.1, why: '0.1 × 0.2 × 1000.' },
      { p: 'If 10 doubles are observed instead, what is the interference? Two decimals.', hint: '1 − observed/expected.', num: 0.5, tol: 0.005, why: '1 − 10/20.' },
    ],
    qs: [
      nq('application', 'With 90 and 190 single crossovers and 10 doubles in 1000, what percentage of offspring are recombinant for the outer genes a and c?', 28, 0.1, r`$(90+190)/1000=28\%$.`, 'Double crossover'),
      nq('application', 'What is the coefficient of coincidence for 10 observed and 20 expected doubles? Two decimals.', 0.5, 0.005, r`$10/20=0.50$.`, 'Coefficient of coincidence'),
      nq('application', 'What is the a–c map distance by adding the intervals, in cM?', 30, 0.1, r`$10+20=30$ cM.`, 'Genetic map'),
      mc('concept', 'How do double crossovers reveal gene order?', [
        ['They switch only the middle gene relative to the parentals', 'Correct.'],
        ['They are the most common class', 'They are the rarest.'],
        ['They switch the outer genes', 'The outer genes keep their parental combination.'],
        ['They carry no recombinant alleles', 'The middle gene is recombinant.'],
      ], 'Two crossovers flank the middle gene.', 'Gene order'),
      mc('transfer', 'A three-point cross finds more double crossovers than expected (coincidence 1.3). What does this mean?', [
        ['Negative interference: crossovers cluster', 'Correct.'],
        ['Strong positive interference', 'That would give fewer doubles.'],
        ['The genes are unlinked', 'They would not give a coherent map.'],
        ['Gene order must be wrong', 'Order is a separate question.'],
      ], 'Coincidence above 1 means I < 0.', 'Interference'),
      mc('interpretation', 'Two-point crosses give a–b 10, b–c 20 and a–c 26 cM. Why is a–c less than 30?', [
        ['Double crossovers between a and c restore the parental combination', 'Correct.'],
        ['b is not between a and c', 'Then a–c would be larger.'],
        ['Recombination is not additive at all', 'Short distances add well.'],
        ['The cross was mislabelled', 'Undercounting is expected.'],
      ], 'Long intervals hide double crossovers.', 'Double crossover'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ggen-u2-2-3',
    title: 'Inherited Disorders and Pedigrees',
    core: r`**Reading a family.** A pedigree is Mendel's arithmetic applied to one family instead of to a field of peas. An **autosomal recessive** condition appears in children of unaffected parents, strikes sons and daughters about equally, and becomes much more likely when the parents are related, because **consanguinity** raises the chance that both carry the same rare allele. An X-linked recessive condition instead shows up mostly in males, is never passed from father to son, and makes every daughter of an affected man a **carrier**.

**Counting carriers and cases.** Under Hardy–Weinberg a disease allele at $q=0.02$ gives a carrier frequency of $2pq=2(0.98)(0.02)=3.92\,\%$, roughly one person in 25. Two carriers meet with probability $(1/25)^2=1/625$, and a quarter of their children are affected, so the condition appears in about 1 in 2500 births. The square is why rare recessive conditions are rare: halving the allele frequency quarters the incidence.

**Conditional probabilities in a pedigree.** An unaffected sibling of an affected child born to two carriers is not simply a 50 % carrier. Of the four equally likely genotypes, one is affected and is ruled out by observation, leaving $AA$, $Aa$, $aA$: the sibling is a carrier with probability $2/3$. Almost every useful pedigree calculation is of this shape, a prior updated by what has been observed.

**Penetrance.** A dominant allele with 80 % **penetrance** is carried by half the children of a heterozygote, but only $0.5\times0.8=40\,\%$ of them show the trait. Incomplete penetrance is why a dominant condition can appear to skip a generation without anything unusual happening at the level of the alleles.

This is genetics rather than clinical practice: the point is how the probabilities are built. Nothing here is advice for any individual or family, which is a matter for a clinician or a genetic counsellor.`,
    terms: [
      ['Carrier', 'A heterozygote for a recessive allele who does not show the condition.'],
      ['Autosomal recessive', 'A pattern in which only homozygotes are affected and both sexes equally.'],
      ['Consanguinity', 'Parents who are related, which raises the chance both carry the same rare allele.'],
      ['Pedigree', 'A family diagram used to infer genotypes from who is affected.'],
      ['Penetrance', 'The share of people with a genotype who show the associated trait.'],
    ],
    math: [
      [r`P(\text{affected})=\left(2pq\right)^2\times\tfrac14`, 'Incidence from the carrier frequency.'],
      [r`P(Aa\mid\text{unaffected})=\tfrac23`, 'A sibling of an affected child, after ruling out aa.'],
    ],
    example: {
      title: 'Two carriers',
      q: 'Carriers are 1 in 25. How often is a child affected?',
      a: r`$(1/25)^2\times\tfrac14=1/2500$.`,
    },
    pitfall: ['“An unaffected sibling has a 50 % chance of being a carrier.”', 'Observing that they are unaffected removes one of the four genotypes, which raises it to 2/3.'],
    extension: ['Why consanguinity matters most for the rarest alleles', 'The chance two unrelated people carry the same allele goes as q², while for cousins it goes as q times a fixed coefficient of relationship, so the rarer the allele the larger the ratio.'],
    checks: [
      { p: 'Carriers are 1 in 25. One in how many couples are both carriers?', hint: 'Square the frequency.', num: 625, tol: 1, why: '25² = 625.' },
      { p: 'Both parents are carriers of a recessive allele. What percentage of their children are affected?', hint: 'A quarter.', num: 25, tol: 0.1, why: 'Aa × Aa gives aa one time in four.' },
    ],
    qs: [
      nq('application', 'A disease allele is at q = 0.02 under Hardy–Weinberg. What percentage of people are carriers? Two decimals.', 3.92, 0.01, r`$2pq=2(0.98)(0.02)=0.0392$.`, 'Carrier'),
      nq('application', 'An unaffected sibling of a child affected by a recessive condition, both parents carriers. What is the chance they are a carrier, in %? One decimal.', 66.7, 0.1, r`Two of the three remaining genotypes: $2/3$.`, 'Pedigree'),
      nq('application', 'A dominant allele shows 80 % penetrance. What percentage of a heterozygote’s children show the trait?', 40, 0.5, r`$0.5\times0.8=0.4$.`, 'Penetrance'),
      mc('concept', 'Why does consanguinity raise the risk of a recessive condition much more for a rare allele than for a common one?', [
        ['Relatives share alleles by descent, so the chance both carry the same rare allele falls off more slowly than q²', 'Correct.'],
        ['Related parents have more children', 'Family size is not the mechanism.'],
        ['Mutation rates rise in related couples', 'They do not.'],
        ['Rare alleles are more harmful', 'Severity is a separate question.'],
      ], 'Unrelated carriers meet as q²; relatives meet as q times a relationship coefficient.', 'Consanguinity'),
      mc('transfer', 'A condition appears only in males across three generations and never passes from father to son. What does that pattern indicate?', [
        ['X-linked recessive inheritance', 'Correct.'],
        ['Autosomal recessive inheritance', 'That affects both sexes about equally.'],
        ['Autosomal dominant inheritance', 'That would affect half of all children of either sex.'],
        ['Incomplete penetrance of a dominant allele', 'That would not produce a sex bias.'],
      ], 'Fathers give sons a Y, so no father-to-son transmission is the signature.', 'Autosomal recessive'),
      mc('interpretation', 'A dominant condition appears to skip a generation. What is the simplest explanation?', [
        ['Incomplete penetrance: the allele was carried but not expressed', 'Correct.'],
        ['The allele mutated back and then forward again', 'Far less likely than incomplete penetrance.'],
        ['The condition is recessive after all', 'Possible, but the pedigree pattern would differ.'],
        ['A new mutation arose twice in one family', 'Far less likely.'],
      ], 'Penetrance below one breaks the one-to-one link between genotype and phenotype.', 'Penetrance'),
    ],
  },
  {
    id: 'ggen-u3-3-1',
    title: 'Polygenic Traits',
    core: r`**Many genes, one trait.** Height, seed weight or skin colour vary continuously because many genes contribute. In the simplest model each of $n$ loci has a “plus” and a “minus” allele with **additive effects**: each plus allele adds the same amount.

**Classes.** Crossing two lines that differ at $n$ loci and then making an F2 gives $2n+1$ **phenotypic classes** (0 to $2n$ plus alleles). The number of plus alleles is binomial with $2n$ trials and $p=\tfrac12$, so for three loci the middle class (3 of 6) holds $\binom63/64=20/64\approx31\%$, and each extreme only $(1/4)^n$: 1/256 for four loci.

**Variance.** With allele frequency $p$ and effect $a$ per allele, each locus contributes $2p(1-p)a^2$ to the genetic variance, so $V_G=2np(1-p)a^2$: 10 loci with $p=\tfrac12$ and $a=1$ give $V_G=5$. **Environmental variance** $V_E$ adds to it: $V_P=V_G+V_E$. Together they smooth the classes into a **normal distribution**.

**Counting loci.** The Castle–Wright estimator uses the difference $D$ between the parental lines and the extra variance of the F2 over the F1: $n\approx D^2/(8V_{\text{seg}})$. A difference of 20 units with $V_{\text{seg}}=10$ suggests about 5 loci (a minimum, since unequal effects lower the estimate).`,
    terms: [
      ['Polygenic trait', 'A trait influenced by many genes.'],
      ['Additive effect', 'The contribution of each allele, adding to the others.'],
      ['Phenotypic class', 'A group of individuals with the same number of plus alleles.'],
      ['Environmental variance', 'Variation in a trait caused by differences in conditions.'],
      ['Normal distribution', 'The bell-shaped distribution that many small additive effects produce.'],
    ],
    math: [
      [r`V_G=2np(1-p)a^2,\qquad V_P=V_G+V_E`, 'Genetic and phenotypic variance for n additive loci.'],
      [r`n\approx\frac{D^2}{8V_{\text{seg}}}`, 'Castle–Wright estimate of the number of loci.'],
    ],
    example: {
      title: 'The middle class',
      q: 'Three additive loci segregate in an F2. What fraction has exactly three plus alleles?',
      a: r`$\binom63/2^6=20/64\approx31.3\%$.`,
    },
    pitfall: ['“A continuous trait cannot be genetic.”', 'Many Mendelian genes plus the environment produce continuous variation.'],
    extension: ['Thresholds', 'Some all-or-nothing traits, such as the number of bristles reaching a cut-off, sit on an underlying continuous liability.'],
    checks: [
      { p: 'How many phenotypic classes appear in an F2 for 3 additive loci?', hint: '2n + 1.', num: 7, tol: 0, why: '0 to 6 plus alleles.' },
      { p: 'For 4 additive loci, what percentage of the F2 sits at one extreme? Two decimals.', hint: '(1/4)ⁿ.', num: 0.39, tol: 0.005, why: '1/256 ≈ 0.39 %.' },
    ],
    qs: [
      nq('application', 'With 3 loci, what percentage of the F2 has exactly 3 plus alleles? One decimal.', 31.3, 0.1, r`$20/64\approx31.3\%$.`, 'Phenotypic class'),
      nq('application', 'What is V_G for 10 additive loci with p = ½ and a = 1?', 5, 0.01, r`$2\times10\times0.25\times1=5$.`, 'Additive effect'),
      nq('application', 'Parental lines differ by 20 units and V_seg = 10. About how many loci does Castle–Wright suggest?', 5, 0.01, r`$400/80=5$.`, 'Polygenic trait'),
      mc('concept', 'Why does a polygenic trait look continuous rather than in classes?', [
        ['Many classes plus environmental variation blur into a smooth curve', 'Correct.'],
        ['Each gene has infinitely many alleles', 'Two alleles per locus are enough.'],
        ['Polygenic traits do not follow Mendel’s laws', 'Each locus does.'],
        ['Only the environment matters', 'Genes contribute too.'],
      ], 'Classes overlap once V_E is added.', 'Normal distribution'),
      mc('transfer', 'Genetically identical plants grown in one field still differ in height. Why?', [
        ['Environmental variance', 'Correct.'],
        ['Additive genetic variance', 'They are genetically identical.'],
        ['Independent assortment', 'No segregation occurs among clones.'],
        ['Dominance', 'They share genotypes.'],
      ], 'Clones show only V_E.', 'Environmental variance'),
      mc('interpretation', 'The F2 of two inbred lines is far more variable than the F1. What causes the difference?', [
        ['Segregation of the loci in the F2', 'Correct.'],
        ['The F1 had a better environment', 'Both share the environment.'],
        ['Mutation in the F2', 'Too rare to matter.'],
        ['The F1 is not uniform genetically', 'F1 of inbreds are identical.'],
      ], 'F1 variance is V_E; the F2 adds segregating V_G.', 'Polygenic trait'),
    ],
  },
  {
    id: 'ggen-u3-3-2',
    title: 'Heritability and Response to Selection',
    core: r`**Heritability.** The narrow-sense **heritability** $h^2=V_A/V_P$ is the share of phenotypic variance due to additive genetic effects: the part that parents pass on predictably. It belongs to a population in its environment, not to a trait in general.

**Measuring it.** In a **parent–offspring regression**, the slope of offspring on the mid-parent value equals $h^2$; on one parent it is $h^2/2$. A one-parent slope of 0.3 means $h^2=0.6$.

**The breeder’s equation.** If the parents chosen for breeding exceed the population mean by the **selection differential** $S$, the offspring mean shifts by the **response to selection**
$$R=h^2S.$$
With $h^2=0.4$ and $S=10$, $R=4$; reaching a 20-unit gain then takes five generations. Turned around, $h^2=R/S$ gives the realised heritability: a response of 3 to a selection differential of 12 means $h^2=0.25$.

**Truncation selection.** Keeping the top fraction $P$ of a normal population gives $S=i\sigma$, where the intensity $i=\varphi(z)/P$ and $z$ is the cut-off in standard units. Keeping the top 20 % ($z=0.842$) gives $i\approx1.40$, so with $\sigma=10$, $S\approx14.0$.`,
    terms: [
      ['Heritability', 'The share of phenotypic variance due to additive genetic variance, h² = V_A/V_P.'],
      ['Breeder’s equation', 'R = h²S.'],
      ['Selection differential', 'How far the selected parents’ mean is above the population mean.'],
      ['Response to selection', 'The change in mean from one generation to the next.'],
      ['Parent–offspring regression', 'Slope of offspring values on parents’ values, which estimates h².'],
    ],
    math: [
      [r`R=h^2S`, 'Breeder’s equation.'],
      [r`S=i\sigma,\qquad i=\frac{\varphi(z)}{P}`, 'Selection differential under truncation selection.'],
    ],
    example: {
      title: 'One generation of selection',
      q: 'h² = 0.4 and the chosen parents average 10 units above the mean. What is the response?',
      a: r`$R=0.4\times10=4$ units.`,
    },
    pitfall: ['“Heritability tells how much of one person’s trait is genetic.”', 'Heritability describes variance in a population; it says nothing about an individual and changes with the environment.'],
    extension: ['Long-term selection', 'The Illinois maize experiment has selected for oil content since 1896 and still responds, long after simple models predicted exhaustion.'],
    checks: [
      { p: 'With h² = 0.4 and S = 10, what is the response R?', hint: 'R = h²S.', num: 4, tol: 0.01, why: '0.4 × 10 = 4.' },
      { p: 'A response of 3 follows a selection differential of 12. What is the realised heritability? Two decimals.', hint: 'h² = R/S.', num: 0.25, tol: 0.005, why: '3/12 = 0.25.' },
    ],
    qs: [
      nq('application', 'The slope of offspring on one parent is 0.3. What is h²? One decimal.', 0.6, 0.005, r`$h^2=2\times0.3=0.6$.`, 'Parent–offspring regression'),
      nq('application', 'Keeping the top 20 % of a normal population with σ = 10, what is S? One decimal.', 14.0, 0.05, r`$i=\varphi(0.842)/0.2\approx1.40$, so $S\approx14.0$.`, 'Selection differential'),
      nq('application', 'With R = 4 per generation, how many generations give a 20-unit gain?', 5, 0, r`$20/4=5$.`, 'Response to selection'),
      mc('concept', 'Why is the response to selection smaller than the selection differential?', [
        ['Only the additive genetic part of the parents’ advantage is passed on', 'Correct.'],
        ['Offspring always regress fully to the mean', 'They regress partly.'],
        ['Selection removes genetic variance completely', 'Not in one generation.'],
        ['The environment improves', 'Environment is assumed unchanged.'],
      ], 'R = h²S with h² < 1.', 'Breeder’s equation'),
      mc('transfer', 'A trait has h² = 0 in a population. What happens if breeders select the largest individuals?', [
        ['No response: offspring average the same as before', 'Correct.'],
        ['Full response', 'That needs h² = 1.'],
        ['The mean falls', 'There is no reason for it to fall.'],
        ['Variance doubles', 'Selection does not do that.'],
      ], 'With no additive variance nothing is passed on.', 'Heritability'),
      mc('interpretation', 'Two populations of one species show h² = 0.8 and 0.3 for the same trait. What can explain this?', [
        ['Different genetic and environmental variances in each population', 'Correct.'],
        ['The trait is different', 'It is the same trait.'],
        ['Heritability is fixed for a trait', 'It depends on the population.'],
        ['One population has no genes', 'Both have genes.'],
      ], 'h² is a ratio of variances, specific to a population and environment.', 'Heritability'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ggen-u4-4-1',
    title: 'Hardy–Weinberg Equilibrium',
    core: r`**Allele and genotype frequencies.** In a population with alleles $A$ and $a$ at **allele frequencies** $p$ and $q=1-p$, random mating gives **genotype frequencies** $p^2$, $2pq$ and $q^2$ in one generation, and they stay there: **Hardy–Weinberg equilibrium**. It holds if the population is large, mates at random and has no selection, mutation or migration.

**An example: the MN blood group.** Among 1000 people, 298 are MM, 489 MN and 213 NN. Counting alleles, $p_M=(2\times298+489)/2000=0.5425$. The expected counts are 294.3, 496.4 and 209.3; the **goodness of fit** test gives $\chi^2\approx0.22$ with 1 degree of freedom (three classes, minus one, minus one estimated frequency), far below 3.84.

**Hidden alleles.** If a recessive phenotype occurs at 1 %, then $q=0.1$ and heterozygous carriers make up $2pq=18\%$ of the population, 18 times as many as show the trait.

**Heterozygosity.** The expected **heterozygosity** is $1-\sum p_i^2$. Two alleles give at most 0.5 (at $p=q=\tfrac12$); three equally common alleles give $1-3\times(1/3)^2\approx0.667$. Heterozygosity is 40 % when $2q(1-q)=0.4$, at $q\approx0.276$.`,
    terms: [
      ['Allele frequency', 'The share of all copies of a gene in a population that are a given allele.'],
      ['Genotype frequency', 'The share of individuals with a given genotype.'],
      ['Hardy–Weinberg equilibrium', 'Genotype frequencies p², 2pq and q² under random mating without evolutionary forces.'],
      ['Heterozygosity', 'The share of individuals expected to be heterozygous, 1 − Σpᵢ².'],
      ['Goodness of fit', 'How well observed counts match expected ones, tested with χ².'],
    ],
    math: [
      [r`p^2+2pq+q^2=1`, 'Hardy–Weinberg genotype frequencies.'],
      [r`H=1-\sum_i p_i^2`, 'Expected heterozygosity.'],
    ],
    example: {
      title: 'Carriers of a recessive trait',
      q: 'A recessive phenotype occurs in 1 % of a population in equilibrium. What share are carriers?',
      a: r`$q=0.1$, so $2pq=2\times0.9\times0.1=18\%$.`,
    },
    pitfall: ['“Dominant alleles become more common over time.”', 'Without selection, allele frequencies stay constant whether alleles are dominant or recessive.'],
    extension: ['Inbreeding', 'Mating between relatives raises homozygosity by a factor F: genotype frequencies become p² + Fpq, 2pq(1 − F) and q² + Fpq.'],
    checks: [
      { p: 'With 298 MM, 489 MN and 213 NN, what is the frequency of M? Three decimals.', hint: '(2 × 298 + 489)/2000.', num: 0.543, tol: 0.001, why: '1085/2000 = 0.5425.' },
      { p: 'How many MN people are expected in 1000 under Hardy–Weinberg? One decimal.', hint: '2pq × 1000.', num: 496.4, tol: 0.1, why: '2 × 0.5425 × 0.4575 × 1000 ≈ 496.4.' },
    ],
    qs: [
      nq('application', 'What is χ² for the MN counts against Hardy–Weinberg expectations? Two decimals.', 0.22, 0.01, r`$\sum(O-E)^2/E\approx0.22$.`, 'Goodness of fit'),
      nq('application', 'A recessive phenotype occurs in 1 % of a population. What percentage are carriers?', 18, 0.1, r`$2\times0.9\times0.1=0.18$.`, 'Hardy–Weinberg equilibrium'),
      nq('application', 'What is the expected heterozygosity with three equally common alleles? Three decimals.', 0.667, 0.001, r`$1-3/9=0.667$.`, 'Heterozygosity'),
      mc('concept', 'Why does one generation of random mating restore Hardy–Weinberg proportions?', [
        ['Random union of gametes with frequencies p and q gives p², 2pq and q²', 'Correct.'],
        ['Selection removes extra homozygotes', 'No selection is assumed.'],
        ['Mutation balances the genotypes', 'No mutation is needed.'],
        ['It takes many generations', 'One generation suffices for one gene.'],
      ], 'Genotypes are combinations of two random gametes.', 'Hardy–Weinberg equilibrium'),
      mc('transfer', 'A population shows far fewer heterozygotes than 2pq predicts. Which explanation fits best?', [
        ['Inbreeding or hidden subdivision of the population', 'Correct.'],
        ['Random mating', 'That gives 2pq.'],
        ['A very large population', 'Size alone does not reduce heterozygotes.'],
        ['Dominance of one allele', 'Dominance does not change genotype frequencies.'],
      ], 'Non-random mating raises homozygosity.', 'Genotype frequency'),
      mc('interpretation', 'An allele is rare and recessive. Where are most copies of it found?', [
        ['In heterozygotes', 'Correct.'],
        ['In homozygotes', 'q² is tiny when q is small.'],
        ['Equally in both', '2pq is far larger than q² when q is small.'],
        ['Nowhere, because it is lost', 'Rare alleles persist.'],
      ], 'For small q, 2pq ≫ q².', 'Allele frequency'),
    ],
  },
  {
    id: 'ggen-u4-4-2',
    title: 'Drift, Selection and Divergence',
    core: r`**Drift.** In a finite population allele frequencies change by chance: **genetic drift**. Its strength depends on the **effective population size** $N_e$, which can be much smaller than the census size. Over fluctuating generations $N_e$ is the harmonic mean: sizes of 1000, 100 and 1000 give $N_e=3/(1/1000+1/100+1/1000)=250$, dominated by the bottleneck.

**Losing variation.** Heterozygosity falls by a factor $1-1/(2N_e)$ each generation: $H_t=H_0(1-1/2N_e)^t$. With $N_e=100$, $H$ falls from 0.5 to about 0.39 in 50 generations, and halves in about $2N_e\ln2$ generations.

**The fate of a new allele.** A new neutral mutation in a diploid population of $N$ has **fixation probability** $1/(2N)$: 0.1 % for $N=500$. With a selective advantage $s$, Kimura’s formula gives
$$u=\frac{1-e^{-2s}}{1-e^{-4N_es}},$$
about $2s$ in large populations: for $s=0.01$ and $N=500$, $u\approx1.98\%$. Most beneficial mutations are still lost by chance.

**Divergence.** Neutral mutations arise at rate $\mu$ per site per generation and each fixes with chance $1/(2N)$, so substitutions accumulate at rate $2N\mu\times1/(2N)=\mu$, independent of population size. Two species that split $t$ generations ago differ at a fraction $2\mu t$ of sites: with $\mu=10^{-8}$ and $t=5\times10^6$, 10 %.`,
    terms: [
      ['Genetic drift', 'Random change in allele frequencies from sampling in a finite population.'],
      ['Effective population size', 'The size of an ideal population that would drift at the same rate.'],
      ['Fixation probability', 'The chance that a new allele eventually replaces all others.'],
      ['Selection coefficient', 'The fractional fitness advantage s of an allele.'],
      ['Neutral substitution rate', 'The rate at which neutral mutations become fixed, equal to the mutation rate.'],
    ],
    math: [
      [r`H_t=H_0\left(1-\frac{1}{2N_e}\right)^t`, 'Loss of heterozygosity by drift.'],
      [r`u=\frac{1-e^{-2s}}{1-e^{-4N_es}}`, 'Kimura’s fixation probability for a new allele.'],
    ],
    example: {
      title: 'A bottleneck',
      q: 'A population is 1000, then 100, then 1000. What is its effective size over the three generations?',
      a: r`$3/(0.001+0.01+0.001)=250$.`,
    },
    pitfall: ['“A beneficial mutation always spreads.”', 'A new allele starts as a single copy and is usually lost by chance; with s = 0.01 only about 2 % fix.'],
    extension: ['Nearly neutral', 'Slightly harmful mutations behave almost neutrally when N_e s is much less than 1, so small populations accumulate more of them.'],
    checks: [
      { p: 'What is the fixation probability of a new neutral allele in a diploid population of 500, in %?', hint: '1/(2N).', num: 0.1, tol: 0.001, why: '1/1000.' },
      { p: 'What is N_e for sizes of 1000, 100 and 1000 over three generations?', hint: 'Harmonic mean.', num: 250, tol: 0.5, why: '3/0.012 = 250.' },
    ],
    qs: [
      nq('application', 'H₀ = 0.5 and N_e = 100. What is H after 50 generations? Three decimals.', 0.389, 0.001, r`$0.5\times(1-1/200)^{50}\approx0.389$.`, 'Genetic drift'),
      nq('application', 'By Kimura’s formula, what is the fixation probability of a new allele with s = 0.01 in N = 500, in %? Two decimals.', 1.98, 0.01, r`$(1-e^{-0.02})/(1-e^{-20})\approx0.0198$.`, 'Fixation probability'),
      nq('application', 'With μ = 10⁻⁸ per site per generation, two species split 5 × 10⁶ generations ago. What percentage of neutral sites differ?', 10, 0.05, r`$2\mu t=0.1$.`, 'Neutral substitution rate'),
      mc('concept', 'Why is the neutral substitution rate independent of population size?', [
        ['More mutations arise in large populations, but each is less likely to fix', 'Correct.'],
        ['Drift is absent in large populations', 'It is weaker, not absent.'],
        ['Large populations have no mutations', 'They have more.'],
        ['Selection fixes neutral alleles', 'Neutral alleles are not selected.'],
      ], '2Nμ × 1/(2N) = μ.', 'Neutral substitution rate'),
      mc('transfer', 'A population of 10 000 passed through a bottleneck of 20 individuals for one generation. What do you expect?', [
        ['A lasting loss of genetic variation', 'Correct.'],
        ['No effect, as the census size recovered', 'Lost alleles do not return.'],
        ['More heterozygosity', 'Drift reduces it.'],
        ['Faster neutral substitution', 'The rate stays μ.'],
      ], 'A bottleneck dominates the harmonic mean.', 'Effective population size'),
      mc('interpretation', 'An allele with s = 0.01 is lost in most populations where it arises. What does this show?', [
        ['Drift dominates while an allele is rare', 'Correct.'],
        ['The allele is harmful', 's > 0 means it is beneficial.'],
        ['Selection does not exist', 'It raises the fixation chance from 1/(2N) to about 2s.'],
        ['The population is infinite', 'Loss shows chance at work.'],
      ], 'A single copy is easily lost by chance.', 'Selection coefficient'),
    ],
  },
];
