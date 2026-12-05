import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * General Biology Units 5–8: genetics, evolution, form and function, and
 * ecology. Constants: g = 9.81 m/s², ρ_water = 1000 kg/m³,
 * water 18.015 g/mol.
 */
export const gbioB: NoteSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'gbio-u5-5-1',
    title: 'Mendelian Inheritance',
    core: r`**Mendel’s peas.** Gregor Mendel crossed true-breeding pea plants and counted offspring. Crossing purple with white flowers gave all-purple hybrids (F₁); letting those self-fertilise gave about 3 purple : 1 white (F₂).

**Alleles and segregation.** Each individual carries two **alleles** of a gene, one from each parent. A **dominant** allele (A) masks a **recessive** one (a). The **law of segregation** says the two alleles separate into different gametes, each gamete carrying one. An Aa × Aa cross therefore gives AA : Aa : aa in the ratio 1 : 2 : 1, and the recessive phenotype with probability 1/4.

**Probability rules.** For independent events multiply (the **product rule**); for mutually exclusive ways of getting the same outcome add (the **sum rule**). The chance that at least one of $n$ children of Aa × Aa parents shows the recessive trait is $1-(3/4)^n$: 90 % needs 8 children.

**Independent assortment.** Genes on different chromosomes assort independently. A dihybrid cross AaBb × AaBb gives 9 : 3 : 3 : 1, so 9/16 of offspring show both dominant traits. For three genes, aabbcc appears with probability $(1/4)^3=1/64$.

**Test crosses.** Crossing a dominant-phenotype individual with aa reveals its genotype: an Aa parent gives half recessive offspring (100 of 200), an AA parent none.

**Testing ratios.** Mendel’s dihybrid F₂ counts of 315, 108, 101 and 32 (556 plants) give $\chi^2\approx0.47$ against 9 : 3 : 3 : 1, well below the 7.81 critical value for three degrees of freedom.

**Beyond Mendel.** Incomplete dominance (pink snapdragons), codominance (AB blood group), multiple alleles, linked genes that do not assort independently, sex-linked genes and traits shaped by many genes and the environment all extend the basic rules.`,
    terms: [
      ['Allele', 'One of the alternative versions of a gene.'],
      ['Segregation', 'The separation of the two alleles of a gene into different gametes.'],
      ['Independent assortment', 'Alleles of different genes sorting into gametes independently.'],
      ['Test cross', 'A cross with a homozygous recessive to reveal an unknown genotype.'],
      ['Product rule', 'The probability of independent events together is the product of their probabilities.'],
    ],
    math: [
      [r`P(\text{aa}\mid\text{Aa}\times\text{Aa})=\tfrac14`, 'Monohybrid cross.'],
      [r`P(\text{at least one})=1-(1-p)^n`, 'At least one in n trials.'],
      [r`\chi^2=\sum\frac{(O-E)^2}{E}`, 'Chi-square test of a ratio.'],
    ],
    example: {
      title: 'Three genes',
      q: 'What fraction of AaBbCc × AaBbCc offspring are aabbcc?',
      a: r`Each gene gives 1/4, independently: $(1/4)^3=1/64$.`,
    },
    pitfall: ['“Dominant alleles are more common.”', 'Dominance is about which phenotype shows in a heterozygote, not about frequency in a population.'],
    extension: ['Linkage', 'Genes close together on one chromosome tend to be inherited together. The fraction of recombinant offspring measures their distance, which is how the first genetic maps were made.'],
    checks: [
      { p: 'What is the probability of an aa offspring from Aa × Aa? Two decimals.', hint: 'Punnett square.', num: 0.25, tol: 0.001, why: '1/2 × 1/2 = 1/4.' },
      { p: 'What fraction of AaBb × AaBb offspring show both dominant traits? Four decimals.', hint: '3/4 × 3/4.', num: 0.5625, tol: 0.0001, why: '9/16 = 0.5625.' },
    ],
    qs: [
      nq('application', 'The chance of aabbcc from AaBbCc × AaBbCc is 1 in how many?', 64, 0, r`$4^3=64$.`, 'Product rule'),
      nq('application', 'A test cross Aa × aa gives 200 offspring. How many are expected to show the recessive trait?', 100, 0, r`Half: 100.`, 'Test cross'),
      nq('application', 'What is χ² for Mendel’s counts 315, 108, 101, 32 against 9 : 3 : 3 : 1? Two decimals.', 0.47, 0.01, r`Expected 312.75, 104.25, 104.25, 34.75; $\chi^2\approx0.47$.`, 'Independent assortment'),
      mc('concept', 'Why does Aa × Aa give a 3 : 1 phenotype ratio?', [
        ['Alleles segregate into gametes that combine at random, and A masks a', 'Correct.'],
        ['A is three times as common', 'Each parent passes A or a equally.'],
        ['aa offspring die', 'Not in Mendel’s crosses.'],
        ['Genes blend', 'Mendel showed they do not.'],
      ], '1 AA : 2 Aa : 1 aa, with AA and Aa alike.', 'Segregation'),
      mc('transfer', 'A purple-flowered plant crossed with white gives 48 purple and 52 white offspring. What is its genotype?', [
        ['Aa', 'Correct.'],
        ['AA', 'Then all would be purple.'],
        ['aa', 'Then it would be white.'],
        ['It cannot be told', 'The test cross tells.'],
      ], 'Half recessive offspring means a heterozygous parent.', 'Test cross'),
      mc('interpretation', 'A dihybrid F₂ shows mostly parental combinations and few recombinants, far from 9 : 3 : 3 : 1. What is likely?', [
        ['The genes are linked on one chromosome', 'Correct.'],
        ['The genes assort independently', 'That gives 9 : 3 : 3 : 1.'],
        ['Both genes are recessive', 'Not the cause.'],
        ['Mendel’s first law fails', 'Segregation still holds.'],
      ], 'Linkage breaks independent assortment.', 'Independent assortment'),
    ],
  },
  {
    id: 'gbio-u5-5-2',
    title: 'DNA Replication and Gene Expression',
    core: r`**DNA structure.** DNA is a double helix of two antiparallel strands, with sugar–phosphate backbones outside and paired bases inside (A–T, G–C). Successive base pairs are 0.34 nm apart, so a human genome of 3.2 × 10⁹ base pairs would stretch about 1.09 m.

**Replication.** Replication is **semi-conservative**: each new double helix keeps one old strand (Meselson and Stahl). Helicase unwinds the helix at a **replication fork**; DNA polymerase adds nucleotides only to a 3′ end, so the **leading strand** is made continuously and the **lagging strand** in Okazaki fragments joined by ligase. Bacteria replicate from one origin with two forks; at 1000 nucleotides per second each, a 4.6 × 10⁶ bp genome takes about 38 minutes. Eukaryotes use many origins. Proofreading and repair keep errors to about one in 10⁹.

**Transcription.** RNA polymerase copies a gene’s template strand into RNA, 5′ to 3′, starting at a promoter. In eukaryotes the pre-mRNA gets a 5′ cap and a poly-A tail, and **introns** are spliced out.

**The genetic code.** Ribosomes read mRNA three bases at a time. There are $4^3=64$ **codons**: 61 specify the 20 amino acids and three are stop signals; AUG is the start codon (methionine). The code is redundant: leucine and serine each have 6 codons, methionine 1, so 36 different mRNA sequences encode Met–Leu–Ser.

**Translation.** tRNAs carrying amino acids pair their anticodons with codons; the ribosome joins the amino acids with peptide bonds. A coding region of 900 nucleotides (before the stop codon) makes a 300-residue protein.

**Gene regulation.** Cells control which genes are expressed: bacterial operons switch on and off with conditions (the lac operon), and eukaryotes use transcription factors, chromatin packing and RNA processing.`,
    terms: [
      ['Semi-conservative replication', 'Each daughter double helix keeps one parental strand.'],
      ['Replication fork', 'The Y-shaped region where DNA is unwound and copied.'],
      ['Codon', 'A three-base sequence in mRNA that specifies an amino acid or stop.'],
      ['Transcription', 'Copying a gene into RNA.'],
      ['Translation', 'Making a protein from mRNA at a ribosome.'],
    ],
    math: [
      [r`4^3=64\ \text{codons}`, 'Triplet code.'],
      [r`L=N_{\rm bp}\times0.34\ \text{nm}`, 'Length of DNA.'],
      [r`t=\frac{N_{\rm bp}}{n_{\rm forks}\,v}`, 'Replication time.'],
    ],
    example: {
      title: 'Copying a bacterial chromosome',
      q: 'E. coli has 4.6 × 10⁶ bp and two forks moving at 1000 nucleotides per second. How long does replication take?',
      a: r`$4.6\times10^6/2000=2300$ s ≈ 38 min.`,
    },
    pitfall: ['“Each gene is read from both strands.”', 'For a given gene only one strand, the template, is transcribed; different genes may use different strands.'],
    extension: ['Why a triplet code?', 'With 4 bases, doublets give only 16 combinations, too few for 20 amino acids; triplets give 64, enough with room for redundancy and stop signals.'],
    checks: [
      { p: 'How many different codons are there?', hint: '4 bases, 3 positions.', num: 64, tol: 0, why: '4³ = 64.' },
      { p: 'How long is 3.2 × 10⁹ base pairs of DNA at 0.34 nm per pair, in m? Two decimals.', hint: 'Multiply.', num: 1.09, tol: 0.01, why: '1.088 m.' },
    ],
    qs: [
      nq('application', 'How long does E. coli (4.6 × 10⁶ bp, two forks at 1000 nt/s) take to replicate, in minutes? One decimal.', 38.3, 0.1, r`$4.6\times10^6/2000=2300$ s.`, 'Replication fork'),
      nq('application', 'A coding region has 900 nucleotides before the stop codon. How many amino acids does it encode?', 300, 0, r`$900/3=300$.`, 'Codon'),
      nq('application', 'How many different mRNA sequences encode Met–Leu–Ser in the standard code?', 36, 0, r`$1\times6\times6=36$.`, 'Codon'),
      mc('concept', 'What did the Meselson–Stahl experiment show?', [
        ['Replication is semi-conservative', 'Correct.'],
        ['DNA is the genetic material', 'That was Avery and Hershey–Chase.'],
        ['DNA is a double helix', 'That was Watson, Crick and Franklin.'],
        ['The code is a triplet', 'That was Crick and Brenner.'],
      ], 'Intermediate-density DNA after one round.', 'Semi-conservative replication'),
      mc('transfer', 'A mutation changes one codon from GCU to GCC (both alanine). What is its effect on the protein?', [
        ['None: the code is redundant', 'Correct.'],
        ['A different amino acid', 'Both code alanine.'],
        ['A premature stop', 'GCC is not a stop.'],
        ['A frameshift', 'One base was substituted, not inserted.'],
      ], 'Synonymous changes leave the sequence unchanged.', 'Codon'),
      mc('interpretation', 'A bacterial culture makes lactose-digesting enzymes only when lactose is present. What does this show?', [
        ['Gene expression is regulated by conditions', 'Correct.'],
        ['The genes appear only with lactose', 'The genes are always there.'],
        ['Lactose is made into enzymes', 'No.'],
        ['Translation needs lactose', 'Transcription is switched on.'],
      ], 'The lac operon is induced by lactose.', 'Transcription'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'gbio-u6-6-1',
    title: 'Population Genetics',
    core: r`**Evolution in populations.** Evolution is a change in **allele frequencies** in a population over generations. Individuals do not evolve; populations do.

**Hardy–Weinberg equilibrium.** For a gene with alleles A and a at frequencies $p$ and $q=1-p$, random mating gives genotype frequencies
$$p^2+2pq+q^2=1.$$
These stay constant unless something acts: mutation, migration, selection, genetic drift or non-random mating. If 9 % of a population show a recessive trait, $q=0.3$ and carriers are $2pq=0.42$. If 16 of 400 are recessive, $q=0.2$, so about 128 of the 400 are carriers.

**Natural selection.** Individuals whose heritable traits suit the environment leave more offspring. Selection against a recessive is slow once it is rare, because most copies hide in heterozygotes: with complete selection against aa, $q_n=q_0/(1+nq_0)$, so $q$ falls only from 0.5 to 0.083 in ten generations.

**Genetic drift.** In small populations allele frequencies change by chance. Each generation the expected heterozygosity falls by a factor $1-1/(2N)$:
$$H_t=H_0\Big(1-\frac1{2N}\Big)^t.$$
With $N=50$, heterozygosity drops from 0.5 to about 0.18 in 100 generations. **Bottlenecks** and **founder effects** are drift in extreme form.

**Gene flow and mutation.** Migration mixes populations and makes them alike; mutation is the ultimate source of new alleles but changes frequencies only slowly.

**Kinds of selection.** Directional selection shifts a trait, stabilising selection favours the middle, disruptive selection favours both extremes; sexual selection acts through mate choice and competition.`,
    terms: [
      ['Allele frequency', 'The fraction of all copies of a gene in a population that are a given allele.'],
      ['Hardy–Weinberg equilibrium', 'Constant genotype frequencies p², 2pq, q² under random mating with no evolutionary forces.'],
      ['Genetic drift', 'Random change of allele frequencies, strongest in small populations.'],
      ['Natural selection', 'Differential reproduction of individuals with different heritable traits.'],
      ['Gene flow', 'Movement of alleles between populations by migration.'],
    ],
    math: [
      [r`p^2+2pq+q^2=1`, 'Hardy–Weinberg genotype frequencies.'],
      [r`q_n=\frac{q_0}{1+nq_0}`, 'Complete selection against a recessive.'],
      [r`H_t=H_0\Big(1-\frac1{2N}\Big)^t`, 'Loss of heterozygosity by drift.'],
    ],
    example: {
      title: 'Carriers of a recessive',
      q: '9 % of a population show a recessive trait. What fraction carries it unseen?',
      a: r`$q=\sqrt{0.09}=0.3$, $p=0.7$, carriers $2pq=0.42$.`,
    },
    pitfall: ['“Recessive alleles become rarer automatically.”', 'Without selection or drift, allele frequencies stay constant: dominance does not change them (Hardy–Weinberg).'],
    extension: ['Drift versus selection', 'Selection dominates when the selection coefficient s is much larger than 1/(2N); in small populations even mildly harmful alleles can drift to high frequency.'],
    checks: [
      { p: 'If q² = 0.09, what fraction of the population are heterozygous carriers? Two decimals.', hint: 'q = 0.3.', num: 0.42, tol: 0.001, why: '2 × 0.7 × 0.3 = 0.42.' },
      { p: 'If p = 0.6, what fraction is homozygous dominant? Two decimals.', hint: 'p².', num: 0.36, tol: 0.001, why: '0.6² = 0.36.' },
    ],
    qs: [
      nq('application', '16 of 400 people show a recessive trait. How many of the 400 are expected carriers?', 128, 0.5, r`$q=0.2$, $2pq=0.32$, $0.32\times400=128$.`, 'Hardy–Weinberg equilibrium'),
      nq('application', 'With complete selection against aa and q₀ = 0.5, what is q after 10 generations? Three decimals.', 0.083, 0.001, r`$0.5/(1+5)\approx0.083$.`, 'Natural selection'),
      nq('application', 'H₀ = 0.5 and N = 50. What is the expected heterozygosity after 100 generations? Three decimals.', 0.183, 0.001, r`$0.5\times0.99^{100}\approx0.183$.`, 'Genetic drift'),
      mc('concept', 'Which condition does NOT have to hold for Hardy–Weinberg equilibrium?', [
        ['The dominant allele must be the more common one', 'Correct: dominance is irrelevant.'],
        ['No selection', 'Required.'],
        ['A very large population', 'Required, to avoid drift.'],
        ['No migration', 'Required.'],
      ], 'Equilibrium needs no evolutionary forces and random mating.', 'Hardy–Weinberg equilibrium'),
      mc('transfer', 'A storm leaves 10 birds on an island, by chance mostly carrying a rare colour allele. Their descendants are often that colour. What happened?', [
        ['A founder effect: genetic drift', 'Correct.'],
        ['Natural selection for the colour', 'Survival was by chance.'],
        ['Gene flow', 'The island is isolated.'],
        ['Mutation', 'The allele already existed.'],
      ], 'A few founders carry a chance sample of alleles.', 'Genetic drift'),
      mc('interpretation', 'Two populations exchange many migrants each generation and have nearly identical allele frequencies. Why?', [
        ['Gene flow keeps them similar', 'Correct.'],
        ['Drift is strong in both', 'Drift makes them differ.'],
        ['They are under opposite selection', 'That would make them differ.'],
        ['Mutation rates are equal', 'Too slow to matter.'],
      ], 'Migration mixes allele pools.', 'Gene flow'),
    ],
  },
  {
    id: 'gbio-u6-6-2',
    title: 'Speciation and Phylogeny',
    core: r`**Evidence for evolution.** Fossils, comparative anatomy (homologous structures), embryology, biogeography and above all DNA sequences show that species share common ancestors.

**Species.** The **biological species concept** defines a species as a group of interbreeding populations reproductively isolated from others. **Prezygotic** barriers (habitat, timing, behaviour, mechanics, gamete incompatibility) prevent mating or fertilisation; **postzygotic** barriers (hybrid inviability, sterility, breakdown) make hybrids fail.

**Speciation.** In **allopatric** speciation a geographic barrier splits a population and the parts diverge; in **sympatric** speciation divergence happens in one place, for example by polyploidy in plants. Rates vary: lineages may stay similar for millions of years or radiate quickly. A single lineage growing to 1000 species in 10 million years by steady exponential diversification has a net rate $r=\ln1000/10\approx0.69$ per million years.

**Molecular clocks.** Neutral mutations accumulate roughly steadily, so sequence differences estimate divergence times. If two lineages diverge in sequence by 2 % per million years, 6 % difference means about 3 million years. Multiple changes at one site hide some differences; the **Jukes–Cantor** correction recovers the true distance from the observed fraction $p$:
$$d=-\tfrac34\ln\Big(1-\tfrac43p\Big),$$
0.383 substitutions per site for $p=0.3$.

**Phylogenetic trees.** Trees show branching relationships; branch points are common ancestors, and groups that include an ancestor and all its descendants are **clades**. The number of possible trees explodes with the number of species: for $n$ taxa there are $(2n-3)!!$ rooted trees (105 for 5) and $(2n-5)!!$ unrooted ones (105 for 6). That is why computers and careful methods (parsimony, likelihood) are needed to choose among them.`,
    terms: [
      ['Speciation', 'The origin of new species by the evolution of reproductive isolation.'],
      ['Reproductive isolation', 'Barriers that prevent gene flow between species.'],
      ['Molecular clock', 'Estimating divergence times from accumulated sequence differences.'],
      ['Clade', 'An ancestor and all its descendants.'],
      ['Phylogenetic tree', 'A branching diagram of evolutionary relationships.'],
    ],
    math: [
      [r`d=-\tfrac34\ln\Big(1-\tfrac43p\Big)`, 'Jukes–Cantor distance.'],
      [r`N_{\rm rooted}=(2n-3)!!,\qquad N_{\rm unrooted}=(2n-5)!!`, 'Numbers of bifurcating trees.'],
      [r`N(t)=e^{rt}`, 'Steady exponential diversification from one lineage.'],
    ],
    example: {
      title: 'Counting trees',
      q: 'How many rooted trees can relate 5 species?',
      a: r`$(2\times5-3)!!=7\times5\times3\times1=105$.`,
    },
    pitfall: ['“Humans evolved from chimpanzees.”', 'Humans and chimpanzees share a common ancestor; both lineages have evolved since they split.'],
    extension: ['Why correct distances?', 'At a site that changed twice, or changed and changed back, the observed sequences hide some substitutions. Models such as Jukes–Cantor estimate how many changes are hidden, and the correction grows as sequences become more different.'],
    checks: [
      { p: 'Two lineages diverge by 2 % per million years and differ by 6 %. How long ago did they split, in Myr?', hint: '6/2.', num: 3, tol: 0.001, why: '3 million years.' },
      { p: 'How many rooted bifurcating trees are there for 5 species?', hint: '(2n − 3)!!.', num: 105, tol: 0, why: '7 × 5 × 3 × 1 = 105.' },
    ],
    qs: [
      nq('application', 'How many unrooted bifurcating trees are there for 6 species?', 105, 0, r`$(2\times6-5)!!=7\times5\times3=105$.`, 'Phylogenetic tree'),
      nq('application', 'What is the Jukes–Cantor distance for an observed difference p = 0.3? Three decimals.', 0.383, 0.001, r`$-0.75\ln(0.6)\approx0.383$.`, 'Molecular clock'),
      nq('application', 'One lineage grows to 1000 species in 10 Myr. What net diversification rate is that, per Myr? Two decimals.', 0.69, 0.01, r`$\ln1000/10\approx0.69$.`, 'Speciation'),
      mc('concept', 'Which is a prezygotic barrier?', [
        ['Two species breed in different seasons', 'Correct.'],
        ['Hybrids are sterile', 'Postzygotic.'],
        ['Hybrids die young', 'Postzygotic.'],
        ['Hybrid offspring are weak in the second generation', 'Postzygotic.'],
      ], 'Temporal isolation acts before fertilisation.', 'Reproductive isolation'),
      mc('transfer', 'A river changes course and splits a population of beetles. Thousands of years later they cannot interbreed. What kind of speciation is this?', [
        ['Allopatric', 'Correct.'],
        ['Sympatric', 'They were separated geographically.'],
        ['Polyploid', 'Not indicated.'],
        ['Artificial', 'No human selection.'],
      ], 'A geographic barrier divided them.', 'Speciation'),
      mc('interpretation', 'Uncorrected sequence differences stop growing as divergence times get very long. Why?', [
        ['Multiple substitutions at the same sites hide changes', 'Correct.'],
        ['Evolution stops', 'It does not.'],
        ['The molecular clock speeds up', 'Not the cause.'],
        ['Old DNA cannot be sequenced', 'Living species are compared.'],
      ], 'Saturation: the observed p cannot exceed about 0.75.', 'Molecular clock'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'gbio-u7-7-1',
    title: 'Plant Form and Water Transport',
    core: r`**The plant body.** Plants have a root system and a shoot system (stems, leaves, flowers). Their tissues fall into three systems: **dermal** (epidermis, with stomata and a waxy cuticle), **vascular** (xylem carrying water and minerals up, phloem carrying sugars) and **ground** (photosynthesis, storage, support). Growth comes from **meristems** at shoot and root tips.

**Water potential.** Water moves from higher to lower water potential:
$$\psi=\psi_s+\psi_p,$$
where $\psi_s$ (negative) reflects solutes and $\psi_p$ is pressure. A cell with $\psi_s=-0.6$ MPa and turgor $\psi_p=0.4$ MPa has $\psi=-0.2$ MPa. Water flows from soil (about −0.3 MPa) to roots, stems, leaves and finally to air, whose water potential is often below −50 MPa.

**Cohesion–tension.** Evaporation from leaves (**transpiration**) pulls water up continuous columns in the xylem, held together by hydrogen bonds (cohesion) and to the vessel walls (adhesion). Supporting a column of height $h$ against gravity needs a tension $\rho gh$: about 1.13 MPa for a 115 m redwood, while 1 MPa supports about 102 m. Wide vessels conduct far more water, because flow grows as the fourth power of the radius (Poiseuille): doubling the radius gives 16 times the flow.

**Stomata.** Guard cells open stomata to let CO₂ in, at the cost of water out. A leaf area of 0.5 m² losing 2 mmol of water per m² per second for 10 hours loses about 650 g. Plants close stomata in drought and at night (except CAM plants).

**Phloem.** Sugars move from **sources** (leaves) to **sinks** (roots, fruits) by pressure flow: loading sugar at the source draws water in, and the pressure pushes sap towards the sink.`,
    terms: [
      ['Water potential', 'The potential energy of water per volume, ψ = ψs + ψp.'],
      ['Xylem', 'Vascular tissue that carries water and minerals upwards.'],
      ['Phloem', 'Vascular tissue that carries sugars from sources to sinks.'],
      ['Transpiration', 'Evaporation of water from leaves, which pulls water up the plant.'],
      ['Stomata', 'Pores in the leaf epidermis, opened and closed by guard cells.'],
    ],
    math: [
      [r`\psi=\psi_s+\psi_p`, 'Water potential.'],
      [r`\Delta P=\rho gh`, 'Tension to hold a water column of height h.'],
      [r`Q\propto r^4`, 'Poiseuille flow in a vessel.'],
    ],
    example: {
      title: 'Turgor',
      q: 'A cell has ψs = −0.6 MPa and ψp = 0.4 MPa. What is its water potential?',
      a: r`$\psi=-0.6+0.4=-0.2$ MPa.`,
    },
    pitfall: ['“Roots pump water up the tree.”', 'Root pressure is small. The main force is the tension created by evaporation from leaves.'],
    extension: ['Embolism', 'Under high tension, air can enter a vessel and break the column. Narrow vessels and pit membranes limit the spread; this trade-off between safety and conductance shapes wood anatomy.'],
    checks: [
      { p: 'A cell has ψs = −0.6 MPa and ψp = 0.4 MPa. What is ψ, in MPa? One decimal.', hint: 'Add them.', num: -0.2, tol: 0.001, why: '−0.6 + 0.4 = −0.2.' },
      { p: 'What height of water column does a tension of 1 MPa support (ρ = 1000 kg/m³, g = 9.81 m/s²), in m? One decimal.', hint: 'h = P/(ρg).', num: 101.9, tol: 0.1, why: '10⁶/9810 ≈ 101.9 m.' },
    ],
    qs: [
      nq('application', 'By what factor does flow rise when a vessel’s radius doubles?', 16, 0, r`$2^4=16$.`, 'Xylem'),
      nq('application', 'A 0.5 m² leaf area loses 2 mmol water per m² per second for 10 h. How many grams is that? Nearest whole number.', 649, 1, r`$2\times10^{-3}\times0.5\times36\,000=36$ mol, × 18.015 g ≈ 649 g.`, 'Transpiration'),
      nq('application', 'What tension supports water to the top of a 115 m tree, ignoring friction, in MPa? Two decimals.', 1.13, 0.01, r`$1000\times9.81\times115\approx1.13$ MPa.`, 'Transpiration'),
      mc('concept', 'What pulls water up the xylem of a tall tree?', [
        ['Tension from transpiration, transmitted by cohesion', 'Correct.'],
        ['Root pressure alone', 'Too small.'],
        ['Capillarity alone', 'Only a few cm to m.'],
        ['Phloem pressure', 'Phloem carries sugars.'],
      ], 'Cohesion–tension.', 'Transpiration'),
      mc('transfer', 'Aphids feeding on a stem tap sugary sap under pressure. Which tissue are they feeding from?', [
        ['Phloem', 'Correct.'],
        ['Xylem', 'Xylem sap is under tension and has little sugar.'],
        ['Epidermis', 'No.'],
        ['Cork', 'No.'],
      ], 'Phloem sap flows under positive pressure.', 'Phloem'),
      mc('interpretation', 'A plant’s stomata close on a hot, dry afternoon. What is the trade-off?', [
        ['Less water loss but less CO₂ uptake for photosynthesis', 'Correct.'],
        ['More water loss and more CO₂', 'The reverse.'],
        ['No effect on photosynthesis', 'CO₂ enters through stomata.'],
        ['It speeds transpiration', 'It slows it.'],
      ], 'Stomata trade water for carbon.', 'Stomata'),
    ],
  },
  {
    id: 'gbio-u7-7-2',
    title: 'Animal Form and Homeostasis',
    core: r`**Tissues.** Animal bodies are built from four tissue types: **epithelial** (covering and lining), **connective** (support: bone, cartilage, blood, fat), **muscle** (movement) and **nervous** (signalling). Organs combine tissues, and organ systems combine organs.

**Body size and surfaces.** Larger animals have less surface per unit volume: a sphere of radius 10 cm has a tenth the surface-to-volume ratio of one of 1 cm. Small animals lose heat quickly; large ones need internal exchange surfaces (lungs, gut, kidneys) and circulation.

**Metabolic scaling.** Basal metabolic rate rises less steeply than body mass, roughly as $B\propto M^{3/4}$ (Kleiber’s law). If a 70 kg mammal uses 70 W at rest, a 30 kg mammal uses about $70(30/70)^{0.75}\approx37$ W. A 70 kg human uses about 455 times as much energy as a 20 g mouse in total, but per kilogram the mouse burns about $3500^{1/4}\approx7.7$ times faster. A body releasing 100 W loses 8640 kJ of heat per day.

**Homeostasis.** Animals keep internal conditions (temperature, blood glucose, water and salt, pH) within narrow ranges. A **negative feedback** loop has a sensor, a control centre comparing to a set point, and an effector that pushes the variable back: shivering or sweating for temperature, insulin and glucagon for blood glucose. **Positive feedback** amplifies a change until an event completes, as in blood clotting or the contractions of childbirth.

**Temperature strategies.** **Endotherms** (mammals, birds) generate heat internally; **ectotherms** (most fish, reptiles, insects) rely on outside heat and behaviour. Countercurrent exchange, insulation and changing blood flow to the skin all adjust heat loss.`,
    terms: [
      ['Homeostasis', 'Keeping internal conditions within a narrow range.'],
      ['Negative feedback', 'A response that counteracts a change and returns a variable to its set point.'],
      ['Positive feedback', 'A response that amplifies a change until an endpoint is reached.'],
      ['Metabolic rate', 'The rate at which an animal uses energy.'],
      ['Endotherm', 'An animal that generates most of its heat internally.'],
    ],
    math: [
      [r`B\propto M^{3/4},\qquad \frac BM\propto M^{-1/4}`, 'Kleiber scaling of metabolic rate.'],
      [r`\frac AV=\frac3r`, 'Surface-to-volume of a sphere.'],
    ],
    example: {
      title: 'Mouse and human',
      q: 'Per kilogram, how much faster does a 20 g mouse burn energy than a 70 kg human?',
      a: r`$(70/0.02)^{1/4}=3500^{1/4}\approx7.7$ times.`,
    },
    pitfall: ['“Homeostasis means nothing changes.”', 'Variables fluctuate constantly; homeostasis keeps them within a range by continual correction.'],
    extension: ['Why 3/4?', 'The exponent may come from the geometry of branching supply networks, or from surface and volume constraints together; the explanation is still debated, but the scaling holds across many species.'],
    checks: [
      { p: 'By Kleiber’s law, how many times more energy does a 70 kg mammal use in total than a 20 g one? Nearest whole number.', hint: '(M₁/M₂)^0.75.', num: 455, tol: 1, why: '3500^0.75 ≈ 455.' },
      { p: 'By what factor is the surface-to-volume ratio of a 1 cm sphere larger than that of a 10 cm sphere?', hint: '3/r.', num: 10, tol: 0.001, why: '3/1 ÷ 3/10 = 10.' },
    ],
    qs: [
      nq('application', 'Per kilogram, how many times faster is a 20 g mouse’s metabolism than a 70 kg human’s? Two decimals.', 7.69, 0.01, r`$3500^{0.25}\approx7.69$.`, 'Metabolic rate'),
      nq('application', 'A body loses heat at 100 W. How much heat is that per day, in kJ?', 8640, 1, r`$100\times86\,400=8.64\times10^6$ J.`, 'Endotherm'),
      nq('application', 'A 70 kg mammal uses 70 W at rest. What does a 30 kg mammal use by Kleiber’s law, in W? One decimal.', 37.1, 0.1, r`$70\times(30/70)^{0.75}\approx37.1$ W.`, 'Metabolic rate'),
      mc('concept', 'Which is an example of negative feedback?', [
        ['Sweating when body temperature rises', 'Correct.'],
        ['Stronger contractions during childbirth', 'Positive feedback.'],
        ['Platelets recruiting more platelets in clotting', 'Positive feedback.'],
        ['A runaway rise in temperature', 'That is a failure of control.'],
      ], 'Sweating cools the body back towards the set point.', 'Negative feedback'),
      mc('transfer', 'Why do small mammals such as shrews eat almost constantly?', [
        ['High surface-to-volume ratio and mass-specific metabolic rate', 'Correct.'],
        ['They cannot store fat', 'Not the main reason.'],
        ['They are ectotherms', 'They are endotherms.'],
        ['They digest slowly', 'The demand is high.'],
      ], 'Small bodies lose heat fast and burn energy fast per kilogram.', 'Metabolic rate'),
      mc('interpretation', 'A lizard basks in the morning and hides in shade at noon, keeping a steady body temperature. What does this show?', [
        ['Ectotherms regulate temperature by behaviour', 'Correct.'],
        ['Lizards are endotherms', 'They rely on outside heat.'],
        ['Lizards do not regulate temperature', 'They do, behaviourally.'],
        ['Positive feedback', 'This is negative feedback.'],
      ], 'Behaviour can be the effector in a feedback loop.', 'Homeostasis'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'gbio-u8-8-1',
    title: 'Population Ecology',
    core: r`**Population size and density.** Ecologists estimate size by quadrats for plants and slow animals, and by **mark–recapture** for mobile ones. Mark $M$ animals, release them, later catch $C$, of which $R$ are marked; if marked animals mix freely,
$$N\approx\frac{MC}{R}.$$
Marking 50, then catching 40 with 10 marked, suggests 200.

**Life histories.** Survivorship curves show when individuals die: type I (most survive to old age), type II (constant risk), type III (most die young). Species trade off many small offspring against few well-provisioned ones.

**Exponential growth.** With unlimited resources a population grows at a per-capita rate $r$:
$$\frac{dN}{dt}=rN,\qquad N(t)=N_0e^{rt}.$$
1000 individuals with $r=0.1$ per year become about 2718 in 10 years. The doubling time is $\ln2/r$: 19.8 years at $r=0.035$.

**Logistic growth.** Resources limit growth near the **carrying capacity** $K$:
$$\frac{dN}{dt}=rN\Big(1-\frac NK\Big),\qquad N(t)=\frac{K}{1+\frac{K-N_0}{N_0}e^{-rt}}.$$
Growth is fastest at $N=K/2$, where it is $rK/4$: 100 per year for $r=0.4$ and $K=1000$. Starting from 100 with $r=0.5$, the population reaches about 575 after 5 years.

**Regulation.** **Density-dependent** factors (competition, predation, parasite transmission) act more strongly in crowded populations; **density-independent** ones (weather, fire) act regardless. Predator and prey populations can cycle.

**Communities.** Species interact through competition, predation, herbivory and symbiosis (mutualism, commensalism, parasitism). Keystone species have effects far larger than their abundance, and communities change through **succession** after a disturbance.`,
    terms: [
      ['Mark–recapture', 'Estimating population size from the fraction of marked animals in a later sample.'],
      ['Exponential growth', 'Growth at a constant per-capita rate, dN/dt = rN.'],
      ['Carrying capacity', 'The largest population an environment can sustain, K.'],
      ['Logistic growth', 'Growth that slows as N approaches K, dN/dt = rN(1 − N/K).'],
      ['Density dependence', 'Effects on birth or death rates that grow stronger with crowding.'],
    ],
    math: [
      [r`N\approx\frac{MC}{R}`, 'Lincoln–Petersen estimate.'],
      [r`N(t)=N_0e^{rt},\qquad t_2=\frac{\ln2}r`, 'Exponential growth and doubling time.'],
      [r`N(t)=\frac{K}{1+\frac{K-N_0}{N_0}e^{-rt}}`, 'Logistic growth.'],
    ],
    example: {
      title: 'Counting fish',
      q: '50 fish are marked and released. Later 40 are caught, 10 of them marked. Estimate the population.',
      a: r`$N\approx50\times40/10=200$.`,
    },
    pitfall: ['“A population at carrying capacity has stopped reproducing.”', 'Births continue; they are balanced by deaths.'],
    extension: ['Assumptions of mark–recapture', 'The estimate assumes a closed population, marks that neither fall off nor change survival, and equal catchability. Breaking these biases the estimate, which is why repeated samples and modern models are used.'],
    checks: [
      { p: '50 animals are marked; a later catch of 40 contains 10 marked. Estimate the population.', hint: 'MC/R.', num: 200, tol: 0.5, why: '50 × 40/10 = 200.' },
      { p: '1000 individuals grow exponentially at r = 0.1 per year. How many are there after 10 years? Nearest whole number.', hint: 'N₀e^(rt).', num: 2718, tol: 1, why: '1000e ≈ 2718.' },
    ],
    qs: [
      nq('application', 'What is the doubling time for r = 0.035 per year, in years? One decimal.', 19.8, 0.1, r`$\ln2/0.035\approx19.8$.`, 'Exponential growth'),
      nq('application', 'Logistic growth with r = 0.4 per year and K = 1000: what is dN/dt at N = 500, per year?', 100, 0.5, r`$0.4\times500\times0.5=100$.`, 'Logistic growth'),
      nq('application', 'Logistic growth from N₀ = 100 with r = 0.5 per year and K = 1000: what is N after 5 years? Nearest whole number.', 575, 1, r`$1000/(1+9e^{-2.5})\approx575$.`, 'Carrying capacity'),
      mc('concept', 'Where is a logistic population’s growth fastest?', [
        ['At half the carrying capacity', 'Correct.'],
        ['At the carrying capacity', 'Growth is zero there.'],
        ['When the population is smallest', 'Few individuals means slow growth.'],
        ['It is constant', 'It changes with N.'],
      ], 'rN(1 − N/K) peaks at N = K/2.', 'Logistic growth'),
      mc('transfer', 'A parasite spreads faster in crowded rabbit warrens than sparse ones. What kind of factor is it?', [
        ['Density-dependent', 'Correct.'],
        ['Density-independent', 'Its effect depends on crowding.'],
        ['A carrying capacity', 'It may help set K, but it is a factor.'],
        ['Exponential growth', 'No.'],
      ], 'Its effect grows with density.', 'Density dependence'),
      mc('interpretation', 'A mark–recapture study finds very few marked animals in the second sample because marks wash off. How is the estimate affected?', [
        ['The population is overestimated', 'Correct: R is too small.'],
        ['The population is underestimated', 'Smaller R gives larger N.'],
        ['There is no effect', 'R falls.'],
        ['The estimate becomes exact', 'No.'],
      ], 'N = MC/R grows as R shrinks.', 'Mark–recapture'),
    ],
  },
  {
    id: 'gbio-u8-8-2',
    title: 'Ecosystems and Energy Flow',
    core: r`**Ecosystems.** An ecosystem is a community together with its physical environment. Energy flows through it once, from sunlight to heat; matter cycles.

**Production.** Producers capture energy as **gross primary production** (GPP) and spend part of it on their own respiration $R$. What remains, **net primary production** $\mathrm{NPP}=\mathrm{GPP}-R$, is available to consumers: 2000 − 1100 = 900 units in an example ecosystem.

**Trophic levels.** Energy passes from producers to primary, secondary and tertiary consumers. Only about 10 % of the energy at one level becomes production at the next (**ecological efficiency**); the rest is lost as heat, waste and uneaten material. From 10 000 kJ of producers, about 10 kJ reach tertiary consumers. With 15 % efficiency, 0.34 % of producer energy reaches the fourth level. If 5 kJ of top predators are supported by 20 000 kJ of producers over three transfers, the average efficiency is $(5/20\,000)^{1/3}\approx6.3\%$. This is why food chains are short and why **pyramids of energy** always narrow upwards.

**Biogeochemical cycles.** Carbon, nitrogen, phosphorus and water cycle between living things, air, water and rocks. In the **carbon cycle**, photosynthesis removes CO₂ from the air; respiration, decomposition and burning return it; the oceans exchange large amounts; and sediments and fossil fuels store carbon for millions of years. The average time a carbon atom stays in a reservoir is its **residence time**, stock divided by flux: about 6 years for a reservoir of 750 Gt exchanging 120 Gt per year.

**Nitrogen.** Most organisms cannot use N₂ gas. Nitrogen-fixing bacteria convert it to ammonia; nitrifying bacteria make nitrate; denitrifying bacteria return N₂ to the air. Human fertiliser production now fixes as much nitrogen as all natural processes on land.`,
    terms: [
      ['Trophic level', 'A position in a food chain: producer, primary consumer and so on.'],
      ['Net primary production', 'Gross primary production minus the producers’ own respiration.'],
      ['Ecological efficiency', 'The fraction of energy at one trophic level that becomes production at the next.'],
      ['Residence time', 'Stock divided by flux: the average time an atom stays in a reservoir.'],
      ['Nitrogen fixation', 'Conversion of N₂ gas into ammonia by bacteria.'],
    ],
    math: [
      [r`\mathrm{NPP}=\mathrm{GPP}-R`, 'Net primary production.'],
      [r`E_n=E_1\,\varepsilon^{\,n-1}`, 'Energy at trophic level n with efficiency ε.'],
      [r`\tau=\frac{\text{stock}}{\text{flux}}`, 'Residence time.'],
    ],
    example: {
      title: 'Up the pyramid',
      q: 'Producers hold 10 000 kJ. With 10 % efficiency, how much reaches tertiary consumers?',
      a: r`Three transfers: $10\,000\times0.1^3=10$ kJ.`,
    },
    pitfall: ['“Energy is recycled in ecosystems like nutrients.”', 'Nutrients cycle, but energy flows through once and leaves as heat.'],
    extension: ['Inverted pyramids', 'Pyramids of biomass can be inverted in the ocean, where small, fast-reproducing phytoplankton support a larger standing stock of zooplankton. Pyramids of energy (production per time) are never inverted.'],
    checks: [
      { p: 'Producers hold 10 000 kJ. With 10 % transfer efficiency, how much reaches tertiary consumers, in kJ?', hint: 'Three transfers.', num: 10, tol: 0.01, why: '10 000 × 0.001 = 10.' },
      { p: 'GPP is 2000 and producer respiration 1100 (same units). What is NPP?', hint: 'GPP − R.', num: 900, tol: 0, why: '2000 − 1100 = 900.' },
    ],
    qs: [
      nq('application', '20 000 kJ of producers support 5 kJ of top predators over three transfers. What is the average efficiency, in %? One decimal.', 6.3, 0.1, r`$(5/20\,000)^{1/3}\approx0.063$.`, 'Ecological efficiency'),
      nq('application', 'A carbon reservoir holds 750 Gt and exchanges 120 Gt per year. What is its residence time, in years? Two decimals.', 6.25, 0.01, r`$750/120=6.25$.`, 'Residence time'),
      nq('application', 'With 15 % efficiency, what percentage of producer energy reaches the fourth trophic level? Two decimals.', 0.34, 0.01, r`$0.15^3\approx0.0034$.`, 'Trophic level'),
      mc('concept', 'Why are food chains rarely longer than four or five links?', [
        ['Most energy is lost at each transfer, leaving too little for higher levels', 'Correct.'],
        ['Predators cannot eat other predators', 'Many do.'],
        ['Matter runs out', 'Matter is recycled.'],
        ['Producers limit the number of species', 'Not the reason.'],
      ], 'About 90 % is lost per step.', 'Ecological efficiency'),
      mc('transfer', 'Why can more people be fed from a field of grain eaten directly than fed to cattle first?', [
        ['Eating one trophic level lower avoids a roughly tenfold energy loss', 'Correct.'],
        ['Cattle add energy', 'They lose it.'],
        ['Grain has more protein than beef', 'Not the reason.'],
        ['Cattle recycle energy', 'Energy is not recycled.'],
      ], 'Each extra step costs most of the energy.', 'Trophic level'),
      mc('interpretation', 'Atmospheric CO₂ rises every northern winter and falls every summer. Why?', [
        ['Photosynthesis in the large northern land area outpaces respiration in summer', 'Correct.'],
        ['Oceans freeze in summer', 'No.'],
        ['Fossil fuel use stops in summer', 'It does not.'],
        ['Respiration stops in winter', 'It slows but continues.'],
      ], 'Seasonal NPP drives the yearly cycle.', 'Net primary production'),
    ],
  },
];
