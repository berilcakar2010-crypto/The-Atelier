import type { NoteSpec } from './build';

const r = String.raw;

/** AP Biology Units 5–8. */
export const bioB: NoteSpec[] = [
  /* ---------------- Unit 5: Heredity ---------------- */
  {
    id: 'bio-u5-5-1',
    title: 'Meiosis',
    core: r`**Meiosis** makes gametes (eggs, sperm) with half the chromosome number: diploid (2n) → four haploid (n) cells, each genetically different. Fertilisation restores the diploid number.

It has one round of DNA replication followed by two divisions:
- **Meiosis I** separates **homologous chromosomes** (one from each parent). In prophase I homologues pair up (synapsis) and exchange segments (**crossing over**). In metaphase I they line up as pairs; in anaphase I the pairs separate. Result: two haploid cells, each chromosome still made of two sister chromatids.
- **Meiosis II** separates **sister chromatids**, like mitosis. Result: four haploid cells.

| | Mitosis | Meiosis |
|---|---|---|
| Divisions | 1 | 2 |
| Daughter cells | 2, diploid, identical | 4, haploid, different |
| Homologues pair? | No | Yes (prophase I) |
| Purpose | Growth, repair | Gametes |`,
    terms: [
      ['Homologous chromosomes', 'A pair of chromosomes, one from each parent, with the same genes at the same loci (possibly different alleles).'],
      ['Haploid / diploid', 'Haploid (n): one set of chromosomes. Diploid (2n): two sets.'],
    ],
    checks: [{ p: 'A cell with 2n = 8 undergoes meiosis. How many chromosomes are in each cell at the end of meiosis I?', hint: 'Meiosis I separates homologues.', num: 4, tol: 0, why: 'Homologue pairs separate, so each cell has n = 4 chromosomes (each still with two chromatids).' }],
    qs: [
      {
        stem: 'Which event happens in meiosis I but not in mitosis?',
        opts: [
          ['Homologous chromosomes pair and separate', 'Correct.'],
          ['Sister chromatids separate', 'This happens in mitosis and meiosis II.'],
          ['The nuclear envelope breaks down', 'This happens in both.'],
          ['DNA is replicated', 'Replication happens before both.'],
        ],
        sol: 'Synapsis, crossing over and separation of homologues are unique to meiosis I.',
        concept: 'Meiosis I separates homologues',
      },
      {
        stem: 'A species has 2n = 24. How many chromosomes are in one of its gametes?',
        skill: 'application',
        num: 12,
        tol: 0,
        sol: 'Gametes are haploid: n = 24 / 2 = 12.',
        concept: 'Gametes are haploid',
      },
    ],
  },
  {
    id: 'bio-u5-5-2',
    title: 'Meiosis and Genetic Diversity',
    core: r`Sexual reproduction creates variation in three ways:

1. **Crossing over** (prophase I): homologous chromatids swap segments, making recombinant chromosomes with new combinations of alleles.
2. **Independent assortment** (metaphase I): each homologous pair lines up independently, so the maternal and paternal chromosomes are shuffled. With $n$ pairs there are $2^n$ possible combinations; for humans, $2^{23} \approx 8.4$ million.
3. **Random fertilisation**: any sperm can fuse with any egg, giving about $(2^{23})^2 \approx 7\times10^{13}$ combinations even before crossing over.

**Nondisjunction**, the failure of homologues or chromatids to separate, produces gametes with an extra or missing chromosome (e.g. trisomy 21).`,
    math: [[r`\text{combinations from independent assortment}=2^{n}`, 'n = number of homologous pairs']],
    checks: [{ p: 'An organism has 2n = 6. How many chromosome combinations can its gametes have from independent assortment alone?', hint: 'n = 3 pairs.', num: 8, tol: 0, why: '2³ = 8.' }],
    qs: [
      {
        stem: 'Which process produces chromosomes that carry a combination of maternal and paternal alleles?',
        opts: [
          ['Crossing over', 'Correct: segments are exchanged between homologues.'],
          ['Independent assortment', 'This shuffles whole chromosomes, not alleles within one.'],
          ['Mitosis', 'Mitosis produces identical copies.'],
          ['DNA replication', 'Replication copies, it does not recombine.'],
        ],
        sol: 'Crossing over creates recombinant chromosomes.',
        concept: 'Sources of variation',
      },
      {
        stem: 'Nondisjunction in meiosis I produces gametes that are',
        skill: 'application',
        d: 3,
        opts: [
          ['all abnormal: two with an extra chromosome, two missing one', 'Correct: the homologue pair goes to one cell.'],
          ['all normal', 'Nondisjunction produces abnormal gametes.'],
          ['half normal, half abnormal', 'This is the outcome of nondisjunction in meiosis II.'],
          ['triploid', 'Only one chromosome is affected.'],
        ],
        sol: 'If a homologue pair fails to separate in meiosis I, every resulting gamete has n+1 or n−1.',
        concept: 'Nondisjunction',
      },
    ],
  },
  {
    id: 'bio-u5-5-3',
    title: 'Mendelian Genetics',
    core: r`Mendel’s laws:
- **Segregation**: each individual carries two alleles for a gene, which separate into different gametes.
- **Independent assortment**: alleles of genes on different chromosomes are inherited independently.

Vocabulary: **genotype** (alleles, e.g. Aa) vs **phenotype** (trait). **Homozygous** (AA or aa) vs **heterozygous** (Aa). A **dominant** allele shows its phenotype in heterozygotes.

Standard ratios: monohybrid Aa × Aa gives genotypes 1 AA : 2 Aa : 1 aa and phenotypes 3 : 1. Dihybrid AaBb × AaBb gives 9 : 3 : 3 : 1. A **test cross** (unknown × homozygous recessive) reveals whether a dominant-phenotype individual is AA or Aa.

**Probability rules**: for independent events, P(A and B) = P(A)·P(B) (product rule). For mutually exclusive ways, P(A or B) = P(A) + P(B) (sum rule).

Data from crosses are tested against expected ratios with a **chi-square test**: $\chi^2=\sum\frac{(o-e)^2}{e}$, with degrees of freedom = number of categories − 1.`,
    math: [[r`\chi^2=\sum\frac{(o-e)^2}{e}`, 'Compare with the critical value (e.g. 3.84 for 1 df at p = 0.05).']],
    example: {
      title: 'Product rule',
      q: 'From AaBbCc × AaBbCc, what fraction of offspring are aabbcc?',
      a: 'Each gene independently gives aa with probability 1/4. So (1/4)³ = 1/64.',
    },
    checks: [{ p: 'In Aa × Aa, what fraction of offspring with the dominant phenotype are heterozygous?', hint: 'Among AA, Aa, Aa, only the dominant-phenotype ones count.', num: 0.6667, tol: 0.005, why: '2 of the 3 dominant-phenotype offspring are Aa: 2/3.' }],
    qs: [
      {
        stem: 'AaBb × aabb (genes on different chromosomes). What fraction of offspring are Aabb?',
        skill: 'application',
        num: 0.25,
        tol: 0.001,
        sol: 'P(Aa) from Aa × aa = 1/2; P(bb) from Bb × bb = 1/2; product = 1/4.',
        concept: 'Product rule for independent genes',
      },
      {
        stem: 'A cross gives 290 purple and 110 white flowers; a 3 : 1 ratio is expected. What is χ²?',
        skill: 'interpretation',
        d: 3,
        num: 1.333,
        tol: 0.01,
        sol: 'Expected: 300 and 100. χ² = (290−300)²/300 + (110−100)²/100 = 0.333 + 1 = 1.333. With 1 df, 1.33 < 3.84, so the data fit 3 : 1.',
        concept: 'Chi-square goodness of fit',
      },
    ],
  },
  {
    id: 'bio-u5-5-4',
    title: 'Non-Mendelian Genetics',
    core: r`Many traits do not follow simple Mendelian ratios:

- **Incomplete dominance**: heterozygote is intermediate (red × white snapdragons → pink; F₂ 1 : 2 : 1).
- **Codominance**: both alleles fully expressed (AB blood type).
- **Multiple alleles**: more than two alleles in the population (Iᴬ, Iᴮ, i for ABO).
- **Sex-linked** genes on the X chromosome: males (XY) have one copy, so recessive X-linked traits (colour blindness, haemophilia) are more common in males and are passed from mothers to sons.
- **Linked genes**: genes close together on one chromosome tend to be inherited together, so dihybrid ratios depart from 9 : 3 : 3 : 1. Recombinants arise by crossing over, and **recombination frequency** = recombinants / total × 100%. 1% = 1 **map unit** (centimorgan); further apart means more recombination (up to 50%).
- **Polygenic** traits (height, skin colour) are controlled by many genes and show continuous variation.
- **Mitochondrial (and chloroplast) DNA** is inherited from the mother only.`,
    example: {
      title: 'Map distance',
      q: 'A test cross gives 420 parental-type and 80 recombinant offspring. How far apart are the genes?',
      a: 'Recombination frequency = 80/500 = 16%, so the genes are 16 map units apart.',
    },
    checks: [{ p: 'A colour-blind man (XᶜY) and a carrier woman (XᶜX) have a son. What is the probability the son is colour-blind?', hint: 'A son gets his X from his mother.', num: 0.5, tol: 0.001, why: 'The son receives Xᶜ or X from his mother with equal probability: 1/2.' }],
    qs: [
      {
        stem: 'A woman with type A blood (Iᴬi) and a man with type B (Iᴮi) have a child. What is the probability the child is type O?',
        skill: 'application',
        num: 0.25,
        tol: 0.001,
        sol: 'Type O requires ii: 1/2 × 1/2 = 1/4.',
        concept: 'Multiple alleles and codominance',
      },
      {
        stem: 'A dihybrid test cross gives many more parental phenotypes than the expected 1 : 1 : 1 : 1. Why?',
        skill: 'interpretation',
        opts: [
          ['The genes are linked on the same chromosome', 'Correct.'],
          ['The genes show incomplete dominance', 'Incomplete dominance changes phenotypes, not parental vs recombinant frequencies.'],
          ['The genes are on different chromosomes', 'Then they would assort independently.'],
          ['The traits are sex-linked', 'Sex linkage alone does not produce excess parental types.'],
        ],
        sol: 'Linked genes travel together unless separated by crossing over.',
        concept: 'Linkage',
      },
    ],
  },
  {
    id: 'bio-u5-5-5',
    title: 'Environmental Effects on Phenotype',
    core: r`Phenotype results from genotype **and** environment. The same genotype can produce different phenotypes in different environments (**phenotypic plasticity**).

Examples:
- **Hydrangea** flower colour depends on soil pH (blue in acidic soil, pink in alkaline).
- **Himalayan rabbits and Siamese cats** have a temperature-sensitive pigment enzyme that works only in cooler body parts, so ears, nose and paws are dark.
- Seasonal colour in arctic foxes and some butterflies changes with day length or temperature.
- **Phenylketonuria (PKU)**: people homozygous for a faulty enzyme can avoid harm with a low-phenylalanine diet.
- Height in humans depends on many genes and on nutrition.`,
    terms: [['Phenotypic plasticity', 'The ability of one genotype to produce different phenotypes in different environments.']],
    qs: [
      {
        stem: 'A Himalayan rabbit has a patch of white fur shaved on its back and an ice pack kept on the spot. The fur grows back dark. What does this show?',
        skill: 'interpretation',
        opts: [
          ['The pigment enzyme is temperature-sensitive, so environment affects phenotype', 'Correct.'],
          ['The ice pack caused a mutation', 'Cold does not cause targeted mutations.'],
          ['The rabbit’s genotype changed', 'Genotype is unchanged.'],
          ['Dark fur is dominant', 'This is not about dominance.'],
        ],
        sol: 'The enzyme is active only at low temperature; cooling the skin allows pigment production.',
        concept: 'Environment influences gene expression',
      },
      {
        stem: 'Why can a person with PKU avoid its symptoms?',
        opts: [
          ['Limiting dietary phenylalanine prevents it from building up', 'Correct: an environmental change alters the phenotype.'],
          ['The faulty allele is repaired by diet', 'Diet does not change DNA.'],
          ['PKU is not genetic', 'PKU is a recessive genetic disorder.'],
          ['Symptoms only appear in males', 'PKU is autosomal.'],
        ],
        sol: 'Environment (diet) changes the phenotype without changing the genotype.',
        concept: 'Gene–environment interaction',
      },
    ],
  },
  {
    id: 'bio-u5-5-6',
    title: 'Chromosomal Inheritance',
    core: r`Genes are on chromosomes, so the behaviour of chromosomes in meiosis explains inheritance patterns. **Pedigrees** trace traits through families:

- **Autosomal recessive**: can skip generations; two unaffected parents can have an affected child (both carriers). Affects both sexes equally (e.g. cystic fibrosis, sickle-cell disease).
- **Autosomal dominant**: does not skip generations; every affected person has an affected parent (e.g. Huntington’s disease).
- **X-linked recessive**: mostly males affected; affected sons usually have carrier mothers; an affected father passes the allele to all daughters but no sons.

Changes in chromosome **number** (aneuploidy, from nondisjunction) cause disorders: Down syndrome (trisomy 21), Turner syndrome (XO), Klinefelter syndrome (XXY). A **karyotype** (image of chromosomes) detects them.`,
    qs: [
      {
        stem: 'Two unaffected parents have an affected daughter. Which inheritance pattern is most likely?',
        skill: 'interpretation',
        opts: [
          ['Autosomal recessive', 'Correct: both parents are carriers.'],
          ['Autosomal dominant', 'An affected child would need an affected parent.'],
          ['X-linked recessive', 'An affected daughter would need an affected father.'],
          ['Y-linked', 'Daughters have no Y chromosome.'],
        ],
        sol: 'Unaffected parents with an affected daughter point to autosomal recessive inheritance.',
        concept: 'Reading pedigrees',
      },
      {
        stem: 'A karyotype shows 47 chromosomes with three copies of chromosome 21. What caused this?',
        opts: [
          ['Nondisjunction during meiosis in a parent', 'Correct.'],
          ['Crossing over', 'Crossing over does not change chromosome number.'],
          ['A point mutation', 'Point mutations change bases, not chromosome number.'],
          ['Independent assortment', 'This shuffles chromosomes but keeps the number right.'],
        ],
        sol: 'An extra chromosome results from failure to separate in meiosis.',
        concept: 'Aneuploidy',
      },
    ],
  },

  /* ---------------- Unit 6: Gene Expression and Regulation ---------------- */
  {
    id: 'bio-u6-6-1',
    title: 'DNA and RNA Structure',
    core: r`DNA is the hereditary material of all cells, shown by experiments such as Griffith (transformation), Avery–MacLeod–McCarty (the transforming principle is DNA) and Hershey–Chase (phage DNA, not protein, enters bacteria).

Genome organisation differs:
- **Prokaryotes**: usually a single circular chromosome, plus small circular **plasmids** that often carry genes such as antibiotic resistance.
- **Eukaryotes**: multiple linear chromosomes in the nucleus, wrapped around **histone** proteins (chromatin). Mitochondria and chloroplasts carry small circular DNA.

RNA differs from DNA: single-stranded, ribose sugar, uracil instead of thymine. Types: **mRNA** (carries the code), **tRNA** (brings amino acids), **rRNA** (part of ribosomes). Some viruses use RNA as their genome.`,
    connect: ['See base pairing and Chargaff’s rule in topic 1.6.', ['bio-u1-1-6']],
    qs: [
      {
        stem: 'In the Hershey–Chase experiment, radioactivity from ³²P-labelled phage was found inside bacteria, while ³⁵S stayed outside. What did this show?',
        skill: 'interpretation',
        opts: [
          ['DNA, not protein, is the genetic material that enters the cell', 'Correct.'],
          ['Protein is the genetic material', 'Protein (³⁵S) stayed outside.'],
          ['Bacteria make phage DNA from sulfur', 'Not supported.'],
          ['Phage have no DNA', 'Phage DNA was labelled with ³²P.'],
        ],
        sol: '³²P labels DNA; finding it inside the cells showed DNA carries the hereditary information.',
        concept: 'Evidence that DNA is the genetic material',
      },
      {
        stem: 'Which is found in prokaryotic but NOT eukaryotic nuclear genomes?',
        opts: [
          ['Plasmids', 'Correct: small extra circular DNA, common in bacteria.'],
          ['Histones wrapping linear chromosomes', 'This is eukaryotic.'],
          ['A nuclear envelope', 'Prokaryotes lack a nucleus.'],
          ['Introns in most genes', 'Introns are mainly eukaryotic.'],
        ],
        sol: 'Plasmids are characteristic of prokaryotes.',
        concept: 'Prokaryotic vs eukaryotic genomes',
      },
    ],
  },
  {
    id: 'bio-u6-6-2',
    title: 'Replication',
    core: r`DNA replication is **semiconservative**: each new double helix has one original (parental) strand and one new strand, as shown by Meselson and Stahl using heavy nitrogen.

Key enzymes:
- **Helicase** unwinds and separates the strands at the replication fork. **Topoisomerase** relieves twisting ahead of the fork.
- **Primase** lays down a short RNA **primer**, because DNA polymerase can only add to an existing 3′ end.
- **DNA polymerase III** adds nucleotides only in the **5′→3′ direction**. The **leading strand** is made continuously toward the fork; the **lagging strand** is made in short **Okazaki fragments** away from the fork.
- **DNA polymerase I** replaces RNA primers with DNA; **ligase** joins the fragments.

DNA polymerase proofreads, giving an error rate of about one per billion nucleotides after repair.`,
    terms: [
      ['Semiconservative replication', 'Each daughter molecule keeps one parental strand.'],
      ['Okazaki fragment', 'Short DNA segment made on the lagging strand.'],
    ],
    qs: [
      {
        stem: 'Why is the lagging strand made in fragments?',
        opts: [
          ['DNA polymerase can only add nucleotides to a 3′ end, so on this strand it must work away from the fork', 'Correct.'],
          ['Helicase only opens short stretches on this strand', 'Helicase opens both strands together.'],
          ['The lagging strand has no template', 'It does have a template.'],
          ['Ligase cuts it into pieces', 'Ligase joins pieces.'],
        ],
        sol: 'Antiparallel strands plus 5′→3′ synthesis force discontinuous replication on one strand.',
        concept: 'Leading and lagging strands',
      },
      {
        stem: 'Bacteria grown in heavy ¹⁵N are moved to light ¹⁴N and allowed to replicate once. What DNA is found?',
        skill: 'application',
        opts: [
          ['All hybrid (one heavy and one light strand)', 'Correct: semiconservative replication.'],
          ['Half heavy, half light', 'This would be conservative replication.'],
          ['All light', 'Each molecule keeps one parental heavy strand.'],
          ['All heavy', 'New strands are made from light nitrogen.'],
        ],
        sol: 'After one round, every molecule has one parental (heavy) and one new (light) strand.',
        concept: 'Meselson–Stahl experiment',
      },
    ],
  },
  {
    id: 'bio-u6-6-3',
    title: 'Transcription and RNA Processing',
    core: r`**Transcription** copies a gene’s DNA into RNA. **RNA polymerase** binds a **promoter**, unwinds the DNA, and builds RNA 5′→3′ using the **template (antisense) strand**. The RNA has the same sequence as the other, **coding (sense) strand**, with U in place of T.

In eukaryotes the primary transcript (pre-mRNA) is processed in the nucleus:
- A **5′ cap** (modified guanine) and a **poly-A tail** at the 3′ end protect the mRNA and help export and translation.
- **Splicing** removes **introns** and joins **exons**. **Alternative splicing** joins different combinations of exons, so one gene can make several proteins.

Prokaryotes do not process mRNA this way, and they can translate it while it is still being transcribed.`,
    terms: [
      ['Template strand', 'The DNA strand read by RNA polymerase; complementary to the mRNA.'],
      ['Intron / exon', 'Intron: non-coding region removed by splicing. Exon: region kept in mature mRNA.'],
    ],
    checks: [{ p: 'The template strand reads 3′-TACGGA-5′. What is the mRNA (5′→3′)?', hint: 'Pair each base, using U instead of T.', choices: ['5′-AUGCCU-3′', '5′-UACGGA-3′', '5′-ATGCCT-3′', '5′-UCCGUA-3′'], correct: 0, why: 'T→A, A→U, C→G, G→C gives AUGCCU, written 5′→3′.' }],
    qs: [
      {
        stem: 'A gene makes three different proteins in three different tissues. Which process most likely explains this?',
        skill: 'interpretation',
        opts: [
          ['Alternative splicing', 'Correct.'],
          ['DNA replication', 'Replication does not create different proteins.'],
          ['Addition of a 5′ cap', 'The cap does not change the coding sequence.'],
          ['Mutation in each tissue', 'Not a regular mechanism.'],
        ],
        sol: 'Different exon combinations give different mRNAs and proteins.',
        concept: 'Alternative splicing',
      },
      {
        stem: 'The coding strand of DNA reads 5′-ATGCAT-3′. What does the mRNA read?',
        skill: 'application',
        opts: [
          ['5′-AUGCAU-3′', 'Correct: mRNA matches the coding strand with U for T.'],
          ['5′-UACGUA-3′', 'This is complementary to the coding strand.'],
          ['5′-ATGCAT-3′', 'RNA contains U, not T.'],
          ['3′-AUGCAU-5′', 'Direction reversed.'],
        ],
        sol: 'mRNA has the same sequence as the coding strand, with uracil.',
        concept: 'Coding vs template strand',
      },
    ],
  },
  {
    id: 'bio-u6-6-4',
    title: 'Translation',
    core: r`**Translation** turns the mRNA base sequence into an amino-acid sequence at the **ribosome**.

- The code is read in **codons** of three bases. 4³ = 64 codons code for 20 amino acids plus stop signals, so the code is **redundant** (several codons per amino acid) but not ambiguous. It is nearly **universal**, evidence of common ancestry.
- **AUG** is the start codon (methionine). **UAA, UAG, UGA** are stop codons.
- **tRNA** molecules carry a specific amino acid and have an **anticodon** that pairs with the codon.

Stages: **initiation** (small subunit binds mRNA, initiator tRNA pairs with AUG, large subunit joins), **elongation** (tRNAs enter the A site, peptide bonds form, ribosome moves along 5′→3′; P site holds the growing chain; E site exit), **termination** (a stop codon binds a release factor; the polypeptide is released).`,
    terms: [
      ['Codon', 'A three-base sequence of mRNA specifying an amino acid or stop.'],
      ['Anticodon', 'Three bases on tRNA complementary to a codon.'],
    ],
    checks: [{ p: 'An mRNA coding region (start to stop codon, inclusive) is 303 nucleotides long. How many amino acids are in the polypeptide?', hint: 'The stop codon does not code for an amino acid.', num: 100, tol: 0, why: '303 / 3 = 101 codons, one is the stop: 100 amino acids.' }],
    qs: [
      {
        stem: 'A codon is 5′-GCU-3′. What is the tRNA anticodon (written 3′→5′)?',
        skill: 'application',
        opts: [
          ['3′-CGA-5′', 'Correct.'],
          ['3′-GCU-5′', 'The anticodon is complementary.'],
          ['3′-CGT-5′', 'RNA contains U, not T, and A pairs with U.'],
          ['5′-CGA-3′', 'Direction reversed: the anticodon is antiparallel.'],
        ],
        sol: 'G–C, C–G, U–A, antiparallel: 3′-CGA-5′.',
        concept: 'Codon–anticodon pairing',
      },
      {
        stem: 'A human gene inserted into bacteria is translated into the correct protein. What does this demonstrate?',
        skill: 'interpretation',
        opts: [
          ['The genetic code is nearly universal', 'Correct.'],
          ['Bacteria splice introns', 'Bacteria generally cannot; inserted genes are usually intron-free cDNA.'],
          ['Human and bacterial ribosomes are identical', 'They differ, but they read the same code.'],
          ['The code is ambiguous', 'It is redundant, not ambiguous.'],
        ],
        sol: 'The same codons specify the same amino acids across life.',
        concept: 'Universality of the code',
      },
    ],
  },
  {
    id: 'bio-u6-6-5',
    title: 'Regulation of Gene Expression',
    core: r`Cells express only some of their genes at a time.

**Prokaryotes** group related genes into **operons** under one promoter, controlled by an **operator**:
- The **lac operon** is *inducible*: a repressor normally blocks the operator; lactose (allolactose) binds the repressor and releases it, so lactose-digesting enzymes are made only when lactose is present.
- The **trp operon** is *repressible*: tryptophan binds and activates the repressor, switching off tryptophan synthesis when there is enough.

**Eukaryotes** regulate at many levels:
- **Chromatin**: **acetylation** of histones loosens chromatin and allows transcription; **DNA methylation** usually silences genes.
- **Transcription factors** bind promoters and distant **enhancers**; combinations of factors determine which genes a cell expresses.
- After transcription: alternative splicing, mRNA stability, small RNAs (miRNA) that block translation or trigger mRNA breakdown.`,
    terms: [
      ['Operon', 'A cluster of prokaryotic genes transcribed together from one promoter and regulated by one operator.'],
      ['Transcription factor', 'A protein that binds DNA regulatory sequences to control transcription.'],
    ],
    qs: [
      {
        stem: 'E. coli is grown with lactose and no glucose. What is the state of the lac operon?',
        skill: 'application',
        opts: [
          ['On: allolactose inactivates the repressor', 'Correct.'],
          ['Off: lactose activates the repressor', 'In the lac operon lactose *inactivates* the repressor.'],
          ['Off: the operator is missing', 'There is no reason for that.'],
          ['On: tryptophan binds the operator', 'Tryptophan regulates the trp operon.'],
        ],
        sol: 'The lac operon is inducible by lactose.',
        concept: 'Inducible operons',
      },
      {
        stem: 'A drug blocks histone deacetylase, so histones stay acetylated. What is the likely effect on nearby genes?',
        skill: 'interpretation',
        d: 3,
        opts: [
          ['Increased transcription, because chromatin stays loose', 'Correct.'],
          ['Decreased transcription, because chromatin condenses', 'Acetylation loosens chromatin.'],
          ['DNA sequence changes', 'Acetylation is epigenetic; the sequence is unchanged.'],
          ['No effect: histones do not influence transcription', 'They do.'],
        ],
        sol: 'Acetylated histones bind DNA less tightly, allowing access for transcription machinery.',
        concept: 'Epigenetic regulation',
      },
    ],
  },
  {
    id: 'bio-u6-6-6',
    title: 'Gene Expression and Cell Specialization',
    core: r`All cells in an organism carry (almost) the same DNA, yet a liver cell and a neuron are very different. **Differential gene expression** explains this: each cell type has a different combination of active **transcription factors**, so it transcribes a different set of genes.

During development, signals between cells and gradients of molecules switch on cascades of regulatory genes. **Homeotic (Hox) genes** specify body regions; mutations can put structures in the wrong place (legs growing from a fly’s head). Gene expression is also shaped by **non-coding RNAs** and epigenetic marks that can persist through cell divisions.`,
    qs: [
      {
        stem: 'Why does a muscle cell make myosin while a skin cell from the same person does not?',
        opts: [
          ['The muscle cell has transcription factors that activate the myosin gene', 'Correct.'],
          ['Skin cells lack the myosin gene', 'All cells have the same genes.'],
          ['Muscle cells have more DNA', 'DNA content is the same.'],
          ['Skin cells cannot do translation', 'All cells translate mRNA.'],
        ],
        sol: 'Differential gene expression, driven by transcription factors, produces specialisation.',
        concept: 'Differential gene expression',
      },
      {
        stem: 'A fruit fly has legs where its antennae should be. Which kind of gene is most likely mutated?',
        skill: 'application',
        opts: [
          ['A homeotic (Hox) gene', 'Correct.'],
          ['A gene for a digestive enzyme', 'Not involved in body plan.'],
          ['A tRNA gene', 'Would affect all protein synthesis.'],
          ['A mitochondrial gene', 'Not responsible for body-region identity.'],
        ],
        sol: 'Hox genes specify which structures form in each body segment.',
        concept: 'Developmental regulatory genes',
      },
    ],
  },
  {
    id: 'bio-u6-6-7',
    title: 'Mutations',
    core: r`A **mutation** is a change in DNA sequence. Causes include replication errors, radiation (UV causes thymine dimers) and chemical mutagens.

Point mutations:
- **Silent**: codon changes but codes the same amino acid (redundancy).
- **Missense**: one amino acid changes (sickle-cell: GAG→GTG, glutamate→valine).
- **Nonsense**: creates a stop codon, truncating the protein.
- **Frameshift**: insertion or deletion of bases not in multiples of three shifts the reading frame and usually changes every amino acid after it.

Mutations are random with respect to need, but they are the ultimate source of new alleles. Their effect depends on the environment: sickle-cell carriers are partly protected against malaria. In bacteria, variation also arises by horizontal gene transfer (**transformation, transduction, conjugation**); viruses mutate rapidly, especially RNA viruses.`,
    terms: [['Frameshift mutation', 'Insertion or deletion that changes the grouping of codons downstream.']],
    qs: [
      {
        stem: 'Which mutation is most likely to have the greatest effect on a protein?',
        skill: 'application',
        opts: [
          ['Deleting one base near the start of the coding sequence', 'Correct: frameshift alters every downstream codon.'],
          ['Substituting the third base of a codon', 'Often silent because of redundancy.'],
          ['Deleting three bases near the end', 'Removes one amino acid without a frameshift.'],
          ['Substituting a base in an intron', 'Introns are removed, so usually little effect.'],
        ],
        sol: 'Early frameshifts change the reading frame of almost the whole protein.',
        concept: 'Frameshift mutations',
      },
      {
        stem: 'A codon changes from UAC (tyrosine) to UAA. What type of mutation is this?',
        opts: [
          ['Nonsense', 'Correct: UAA is a stop codon.'],
          ['Silent', 'The meaning changed.'],
          ['Missense', 'No amino acid replaces it; translation stops.'],
          ['Frameshift', 'No bases were added or removed.'],
        ],
        sol: 'A change to a stop codon is a nonsense mutation.',
        concept: 'Types of point mutation',
      },
    ],
  },
  {
    id: 'bio-u6-6-8',
    title: 'Biotechnology',
    core: r`Tools for analysing and changing DNA:

- **Gel electrophoresis** separates DNA fragments by size: DNA is negative and moves toward the positive electrode; smaller fragments move faster and further. A ladder of known sizes is used to estimate fragment lengths.
- **PCR** (polymerase chain reaction) copies a target DNA region millions of times: cycles of denaturation (~95 °C), primer annealing (~55–65 °C) and extension by heat-stable Taq polymerase (~72 °C). Each cycle doubles the target: $2^n$ copies after $n$ cycles.
- **Restriction enzymes** cut DNA at specific sequences, often leaving "sticky ends"; **ligase** joins fragments, allowing genes to be inserted into **plasmids** and introduced into bacteria (**transformation**), e.g. to make human insulin.
- **DNA sequencing** reads the order of bases.
- **CRISPR-Cas9** uses a guide RNA to direct a nuclease to a precise site for gene editing.`,
    math: [[r`\text{copies after } n \text{ cycles} = 2^n \times \text{starting copies}`]],
    connect: ['Run the Gel Electrophoresis practical in the Laboratory to size a fragment yourself.', ['bio-u6-6-1']],
    checks: [{ p: 'Starting from one DNA molecule, how many copies of the target exist after 10 PCR cycles?', hint: 'Doubling each cycle.', num: 1024, tol: 0, why: '2¹⁰ = 1024.' }],
    qs: [
      {
        stem: 'In gel electrophoresis, fragment X travels further than fragment Y. What can you conclude?',
        skill: 'interpretation',
        opts: [
          ['X is smaller than Y', 'Correct.'],
          ['X is larger than Y', 'Larger fragments move more slowly.'],
          ['X is positively charged', 'All DNA is negatively charged.'],
          ['X has more G–C pairs', 'Base composition does not determine distance in a standard gel.'],
        ],
        sol: 'Smaller fragments pass through the gel pores more easily.',
        concept: 'Gel electrophoresis separates by size',
      },
      {
        stem: 'Why does PCR use a DNA polymerase from a hot-spring bacterium?',
        opts: [
          ['It is not denatured at the ~95 °C step used to separate strands', 'Correct.'],
          ['It works faster at room temperature', 'PCR runs at high temperatures.'],
          ['It does not need primers', 'All DNA polymerases need a primer.'],
          ['It copies RNA', 'Taq copies DNA.'],
        ],
        sol: 'Heat-stable Taq survives every denaturation cycle.',
        concept: 'PCR',
      },
    ],
  },

  /* ---------------- Unit 7: Natural Selection ---------------- */
  {
    id: 'bio-u7-7-1',
    title: 'Introduction to Natural Selection',
    core: r`**Natural selection** is the main mechanism of evolution. Darwin’s reasoning:
1. Individuals in a population **vary**, and much of the variation is **heritable**.
2. More offspring are produced than can survive (**competition** for limited resources).
3. Individuals with traits better suited to the environment tend to **survive and reproduce more** (differential reproductive success).
4. So favourable heritable traits become **more common** over generations.

Natural selection acts on **phenotypes**, but it is **populations** that evolve, not individuals. Environment determines which traits are favourable, and that can change.`,
    pitfall: ['Organisms evolve traits because they need them.', 'Mutations arise randomly; selection only changes the frequency of traits that already exist in the population.'],
    qs: [
      {
        stem: 'Which statement about natural selection is correct?',
        opts: [
          ['It acts on individuals’ phenotypes, but it is the population whose allele frequencies change', 'Correct.'],
          ['Individuals evolve during their lifetimes', 'Individuals do not evolve.'],
          ['It creates new mutations when they are needed', 'Mutations are random.'],
          ['It always leads to more complex organisms', 'It leads to adaptation to the current environment.'],
        ],
        sol: 'Selection changes the composition of populations over generations.',
        concept: 'Populations evolve',
      },
      {
        stem: 'A population of insects is sprayed with a pesticide. After several generations, most insects are resistant. What is the best explanation?',
        skill: 'application',
        opts: [
          ['A few insects already had resistance alleles; they survived and reproduced more', 'Correct.'],
          ['The pesticide caused resistance mutations in every insect', 'Mutations are not directed by need.'],
          ['Insects learned to avoid the pesticide', 'Learned behaviour is not inherited this way.'],
          ['Resistant insects migrated in from elsewhere', 'Possible but not the standard explanation.'],
        ],
        sol: 'Selection increased the frequency of pre-existing resistance alleles.',
        concept: 'Selection on existing variation',
      },
    ],
  },
  {
    id: 'bio-u7-7-2',
    title: 'Natural Selection',
    core: r`Selection can shift the distribution of a quantitative trait in different ways:

- **Directional selection** favours one extreme (e.g. larger beaks in finches after a drought left only hard seeds).
- **Stabilising selection** favours intermediate values (human birth weight).
- **Disruptive selection** favours both extremes over the middle (seed-eating birds with either small or large beaks).

**Sexual selection** favours traits that improve mating success, even if they reduce survival (peacock tails). Environmental change, such as the darkening of tree bark by pollution (peppered moths), changes which phenotypes are favoured, so the direction of selection can reverse.`,
    qs: [
      {
        stem: 'After a drought, only large, hard seeds were available and the average beak depth of finches increased in the next generation. What type of selection is this?',
        skill: 'interpretation',
        opts: [
          ['Directional', 'Correct.'],
          ['Stabilising', 'Stabilising favours the middle.'],
          ['Disruptive', 'Disruptive favours both extremes.'],
          ['Sexual', 'This is about food, not mates.'],
        ],
        sol: 'One extreme (deep beaks) was favoured, shifting the mean.',
        concept: 'Modes of selection',
      },
      {
        stem: 'Very small and very large human babies have lower survival rates than average-weight babies. This is',
        opts: [
          ['stabilising selection', 'Correct.'],
          ['directional selection', 'The mean is not shifted.'],
          ['disruptive selection', 'Extremes are disfavoured.'],
          ['genetic drift', 'Drift is random, not survival-based.'],
        ],
        sol: 'Selection against both extremes narrows variation around the mean.',
        concept: 'Stabilising selection',
      },
    ],
  },
  {
    id: 'bio-u7-7-3',
    title: 'Artificial Selection',
    core: r`In **artificial selection** humans choose which individuals breed, selecting for traits they want. Over generations this can produce dramatic changes: all dog breeds from wolves; broccoli, cabbage, cauliflower and kale from one wild mustard species; high-yield crops.

It demonstrates that selection on heritable variation can change populations, which supported Darwin’s argument for natural selection. **Convergent evolution** (similar traits evolving independently in similar environments) is the natural counterpart showing the power of selection.`,
    qs: [
      {
        stem: 'Broccoli, kale and cabbage were all bred from one wild mustard species. What does this show?',
        opts: [
          ['Selection on existing variation can produce large changes in a few thousand years', 'Correct.'],
          ['These plants evolved from different ancestors', 'They share one ancestor.'],
          ['Humans caused specific mutations in each plant', 'Breeders selected naturally occurring variation.'],
          ['Natural selection does not occur in plants', 'It does.'],
        ],
        sol: 'Artificial selection is a demonstration of selection’s power.',
        concept: 'Artificial selection',
      },
      {
        stem: 'How does artificial selection differ from natural selection?',
        opts: [
          ['Humans, not environmental conditions, decide which individuals reproduce', 'Correct.'],
          ['It does not need heritable variation', 'It does.'],
          ['It changes individual organisms during their lives', 'It changes populations over generations.'],
          ['It only works on animals', 'It works on any organism.'],
        ],
        sol: 'The selecting agent is human choice.',
        concept: 'Artificial vs natural selection',
      },
    ],
  },
  {
    id: 'bio-u7-7-4',
    title: 'Population Genetics',
    core: r`Evolution is a change in **allele frequencies** in a population’s **gene pool** over time. Besides natural selection, other mechanisms change allele frequencies:

- **Genetic drift**: random changes, strongest in small populations. The **bottleneck effect** (a disaster leaves few survivors) and **founder effect** (a few individuals start a new population) reduce genetic variation.
- **Gene flow**: movement of alleles between populations by migration, making populations more alike.
- **Mutation**: the original source of new alleles (slow on its own).
- **Non-random mating** changes genotype frequencies.

Reduced genetic variation makes a population less able to adapt to change (e.g. cheetahs, northern elephant seals).`,
    terms: [
      ['Genetic drift', 'Random change in allele frequencies, especially in small populations.'],
      ['Gene flow', 'Transfer of alleles between populations.'],
    ],
    qs: [
      {
        stem: 'A storm kills 90% of a beetle population at random. The survivors’ allele frequencies differ from the original population. This is',
        skill: 'application',
        opts: [
          ['a bottleneck (genetic drift)', 'Correct: the survivors were random.'],
          ['natural selection', 'Survival was random, not based on traits.'],
          ['gene flow', 'No migration occurred.'],
          ['mutation', 'No new alleles were created.'],
        ],
        sol: 'Random survival of a small subset changes frequencies by chance.',
        concept: 'Bottleneck effect',
      },
      {
        stem: 'Which mechanism tends to make two neighbouring populations more genetically similar?',
        opts: [
          ['Gene flow', 'Correct.'],
          ['Genetic drift', 'Drift tends to make populations diverge.'],
          ['Founder effect', 'A form of drift.'],
          ['Disruptive selection', 'This pushes traits apart.'],
        ],
        sol: 'Migration exchanges alleles, reducing differences.',
        concept: 'Gene flow',
      },
    ],
  },
  {
    id: 'bio-u7-7-5',
    title: 'Hardy–Weinberg Equilibrium',
    core: r`For a gene with two alleles, let $p$ = frequency of the dominant allele and $q$ = frequency of the recessive allele:
$$p+q=1\qquad p^2+2pq+q^2=1$$
where $p^2$, $2pq$ and $q^2$ are the frequencies of the homozygous dominant, heterozygous and homozygous recessive genotypes.

A population stays in **Hardy–Weinberg equilibrium** (no evolution) only if: (1) no mutation, (2) random mating, (3) no natural selection, (4) a very large population (no drift), (5) no gene flow. Real populations rarely meet all five, so H–W serves as a **null model**: if observed genotype frequencies differ from those predicted, some mechanism of evolution is acting.

Method: start from the homozygous recessive frequency ($q^2$), since it is the only genotype identifiable from phenotype.`,
    math: [[r`p+q=1,\qquad p^2+2pq+q^2=1`]],
    example: {
      title: 'Carrier frequency',
      q: '1 in 2500 people in a population has cystic fibrosis (recessive). What fraction are carriers?',
      a: r`$q^2 = 1/2500 = 0.0004$, so $q = 0.02$ and $p = 0.98$. Carriers $= 2pq = 2(0.98)(0.02) \approx 0.039$, about 1 in 25.`,
    },
    checks: [
      { p: 'In a population, 16% of individuals show the recessive phenotype. What is q?', hint: 'q² = 0.16.', num: 0.4, tol: 0.001, why: 'q = √0.16 = 0.4.' },
      { p: 'Using q = 0.4, what is the frequency of heterozygotes?', hint: 'p = 1 − q.', num: 0.48, tol: 0.001, why: '2pq = 2(0.6)(0.4) = 0.48.' },
    ],
    qs: [
      {
        stem: 'In a population of 1000 flowers, 90 are white (recessive, aa). Assuming H–W equilibrium, how many are heterozygous?',
        skill: 'application',
        d: 3,
        num: 420,
        tol: 2,
        sol: 'q² = 0.09, q = 0.3, p = 0.7. 2pq = 0.42, so 0.42 × 1000 = 420.',
        concept: 'Hardy–Weinberg calculations',
      },
      {
        stem: 'Observed genotype frequencies in a population differ significantly from H–W predictions. What can you conclude?',
        skill: 'interpretation',
        opts: [
          ['At least one H–W condition is violated, so the population may be evolving', 'Correct.'],
          ['The population is in equilibrium', 'The data disagree with equilibrium.'],
          ['The alleles must be codominant', 'Not implied.'],
          ['The calculations are always wrong for real populations', 'H–W is a valid null model.'],
        ],
        sol: 'H–W is the no-evolution baseline; departures indicate evolutionary forces.',
        concept: 'H–W as a null model',
      },
    ],
  },
  {
    id: 'bio-u7-7-6',
    title: 'Evidence of Evolution',
    core: r`Several independent lines of evidence support evolution:

- **Fossils**: show change over time and transitional forms (e.g. *Tiktaalik*, early whales with legs). Dated by radiometric dating and rock layers.
- **Comparative anatomy**: **homologous structures** (same underlying structure, different function, e.g. the forelimb bones of humans, bats, whales) indicate common ancestry; **vestigial structures** (whale pelvis) are remnants; **analogous structures** (bird and insect wings) show convergent evolution, not shared ancestry.
- **Molecular evidence**: all life uses DNA, the same genetic code, ribosomes and ATP. The number of differences in DNA or protein sequences reflects how long ago species shared an ancestor.
- **Embryology**: early vertebrate embryos share features such as pharyngeal pouches and tails.
- **Biogeography**: species on islands resemble those on the nearest mainland.`,
    qs: [
      {
        stem: 'Human arms, bat wings and whale flippers have the same arrangement of bones. These are',
        opts: [
          ['homologous structures, evidence of common ancestry', 'Correct.'],
          ['analogous structures, evidence of convergent evolution', 'Analogous structures have different origins.'],
          ['vestigial structures', 'They are fully functional.'],
          ['unrelated by evolution', 'The shared pattern reflects ancestry.'],
        ],
        sol: 'Same structure, different functions → inherited from a common ancestor.',
        concept: 'Homologous structures',
      },
      {
        stem: 'Cytochrome c differs by 1 amino acid between humans and rhesus monkeys and by 13 between humans and dogs. What does this suggest?',
        skill: 'interpretation',
        opts: [
          ['Humans share a more recent common ancestor with rhesus monkeys than with dogs', 'Correct.'],
          ['Dogs evolved from rhesus monkeys', 'Not implied.'],
          ['Cytochrome c is not used by dogs', 'It is used by all aerobic eukaryotes.'],
          ['Humans evolved from rhesus monkeys', 'Shared ancestry, not descent from a living species.'],
        ],
        sol: 'Fewer molecular differences indicate more recent divergence.',
        concept: 'Molecular evidence',
      },
    ],
  },
  {
    id: 'bio-u7-7-7',
    title: 'Common Ancestry',
    core: r`Shared, fundamental features of all living things point to a **common ancestor** of all life:
- DNA (or RNA) as genetic material and the same (nearly universal) genetic code.
- Ribosomes and the same basic machinery for transcription and translation.
- Core metabolic pathways such as glycolysis.
- Cell membranes made of phospholipid bilayers.

Features shared by all **eukaryotes** (membrane-bound organelles, linear chromosomes, introns, a cytoskeleton) indicate that eukaryotes share a more recent common ancestor with each other than with prokaryotes.`,
    qs: [
      {
        stem: 'Which feature best supports the idea that all living organisms share a common ancestor?',
        opts: [
          ['A nearly universal genetic code', 'Correct.'],
          ['All organisms have a nucleus', 'Prokaryotes do not.'],
          ['All organisms photosynthesise', 'Most do not.'],
          ['All organisms are multicellular', 'Many are single-celled.'],
        ],
        sol: 'The same code in all life is unlikely to have arisen independently many times.',
        concept: 'Evidence for common ancestry',
      },
      {
        stem: 'Which feature is shared by eukaryotes but not prokaryotes?',
        opts: [
          ['Membrane-bound organelles such as a nucleus', 'Correct.'],
          ['Ribosomes', 'All cells have ribosomes.'],
          ['DNA as genetic material', 'All cells use DNA.'],
          ['A plasma membrane', 'All cells have one.'],
        ],
        sol: 'Membrane-bound organelles define eukaryotes.',
        concept: 'Eukaryotic shared features',
      },
    ],
  },
  {
    id: 'bio-u7-7-8',
    title: 'Continuing Evolution',
    core: r`Evolution is happening now and can be observed:
- **Antibiotic resistance** in bacteria (e.g. MRSA) evolves within years because bacteria reproduce rapidly and selection by antibiotics is strong.
- **Pesticide and herbicide resistance** in insects and weeds.
- **Viral evolution**: influenza and SARS-CoV-2 accumulate mutations that let them evade immunity, so vaccines are updated.
- Changes in beak size in Galápagos finches tracked over droughts.

The fossil record and genomic data show that populations continue to change as environments change.`,
    qs: [
      {
        stem: 'Why should a patient finish a full course of antibiotics?',
        skill: 'application',
        opts: [
          ['To kill the less-susceptible bacteria too, reducing selection for resistant strains', 'Correct.'],
          ['To make the bacteria mutate faster', 'The aim is the opposite.'],
          ['Because antibiotics work only after a week', 'Not the reason.'],
          ['To build immunity to the antibiotic', 'People do not become immune to antibiotics.'],
        ],
        sol: 'Stopping early leaves the most resistant survivors to multiply.',
        concept: 'Antibiotic resistance',
      },
      {
        stem: 'Why do new flu vaccines have to be made every year?',
        opts: [
          ['The virus evolves quickly, changing its surface proteins', 'Correct.'],
          ['Vaccines expire after a year on the shelf', 'Not the main reason.'],
          ['Humans lose all memory cells each year', 'Not correct.'],
          ['The virus never changes', 'It does.'],
        ],
        sol: 'Rapid mutation and selection change flu antigens.',
        concept: 'Viral evolution',
      },
    ],
  },
  {
    id: 'bio-u7-7-9',
    title: 'Phylogeny',
    core: r`**Phylogenetic trees** and **cladograms** show hypothesised evolutionary relationships.

- Each **branch point (node)** represents a most recent common ancestor.
- Groups that share a node are more closely related. **Sister taxa** share an immediate common ancestor.
- A **clade** is an ancestor and all its descendants.
- **Shared derived characters** (traits that evolved in the group’s ancestor) define clades. An **outgroup** lacks them and helps identify which traits are ancestral.

Trees are built from morphology and, increasingly, from DNA and protein sequences; molecular data are often more reliable. Trees are hypotheses that change with new evidence. **Maximum parsimony** prefers the tree requiring the fewest evolutionary changes. Rotating branches around a node does not change relationships.`,
    terms: [
      ['Clade', 'A group consisting of an ancestor and all its descendants.'],
      ['Shared derived character', 'A trait that originated in the most recent common ancestor of a group.'],
    ],
    qs: [
      {
        stem: 'On a cladogram, lizards and birds share a more recent node than lizards and mammals. What does this mean?',
        skill: 'interpretation',
        opts: [
          ['Lizards share a more recent common ancestor with birds than with mammals', 'Correct.'],
          ['Lizards evolved from birds', 'Living groups do not descend from each other.'],
          ['Birds and lizards look most similar', 'Trees show ancestry, not similarity of appearance.'],
          ['Mammals are the oldest group', 'Trees do not rank living groups by age.'],
        ],
        sol: 'Recency of a shared node indicates closeness of relationship.',
        concept: 'Reading phylogenetic trees',
      },
      {
        stem: 'Why is an outgroup included in a cladogram?',
        opts: [
          ['To show which traits are ancestral, so derived traits can be identified', 'Correct.'],
          ['To show the most advanced species', 'There is no “most advanced” species.'],
          ['Because it is the common ancestor of all other groups', 'It is a relative, not the ancestor.'],
          ['To add more data points for statistics', 'Not the purpose.'],
        ],
        sol: 'Comparing with the outgroup reveals which character states are ancestral.',
        concept: 'Outgroups',
      },
    ],
  },
  {
    id: 'bio-u7-7-10',
    title: 'Speciation',
    core: r`By the **biological species concept**, a species is a group of populations whose members can interbreed and produce **fertile** offspring. **Speciation** happens when **reproductive isolation** stops gene flow.

- **Allopatric speciation**: a geographic barrier separates populations; they diverge by selection, drift and mutation.
- **Sympatric speciation**: occurs without geographic separation, e.g. by **polyploidy** in plants or by habitat/behaviour differences.

**Prezygotic barriers** prevent mating or fertilisation: habitat, temporal (breeding at different times), behavioural (courtship), mechanical (incompatible structures), gametic (gametes cannot fuse). **Postzygotic barriers** act after fertilisation: reduced hybrid viability, **hybrid sterility** (mules), hybrid breakdown.

Tempo: **gradualism** (slow, steady change) vs **punctuated equilibrium** (long stasis with brief rapid change). **Adaptive radiation** is rapid diversification into many niches.`,
    qs: [
      {
        stem: 'A horse and a donkey produce a mule, which is sterile. Which barrier keeps horses and donkeys separate species?',
        opts: [
          ['Postzygotic: hybrid sterility', 'Correct.'],
          ['Prezygotic: temporal isolation', 'They can mate.'],
          ['Prezygotic: gametic isolation', 'Fertilisation happens.'],
          ['Geographic isolation', 'They can be kept together.'],
        ],
        sol: 'The hybrid forms but cannot reproduce.',
        concept: 'Reproductive barriers',
      },
      {
        stem: 'Two frog species in the same pond breed at different times of year. This is',
        skill: 'application',
        opts: [
          ['temporal isolation, a prezygotic barrier', 'Correct.'],
          ['mechanical isolation', 'Mechanical isolation involves incompatible structures.'],
          ['hybrid breakdown', 'That is postzygotic.'],
          ['allopatric speciation', 'They live in the same place.'],
        ],
        sol: 'Different breeding seasons prevent mating.',
        concept: 'Prezygotic barriers',
      },
    ],
  },
  {
    id: 'bio-u7-7-11',
    title: 'Variations in Populations',
    core: r`**Genetic diversity** within a population increases its ability to respond to environmental change. When conditions change (new disease, climate shift), populations with little variation may have no individuals with suitable traits and may go extinct.

Examples: the Irish potato famine (genetically uniform potatoes all susceptible to blight); cheetahs’ low diversity after past bottlenecks; banana monocultures threatened by fungal disease. Sexual reproduction and recombination maintain variation; conservation programmes try to preserve it.`,
    qs: [
      {
        stem: 'Why are genetically uniform crops (monocultures) vulnerable to disease?',
        skill: 'application',
        opts: [
          ['If one plant is susceptible, nearly all are, so a pathogen can destroy the whole crop', 'Correct.'],
          ['Uniform crops produce no seeds', 'Not true.'],
          ['Uniform crops mutate faster', 'Not true.'],
          ['Pathogens cannot infect diverse crops at all', 'They can, but some plants usually survive.'],
        ],
        sol: 'Low genetic variation means no resistant individuals.',
        concept: 'Genetic variation and resilience',
      },
      {
        stem: 'Which population is most likely to survive a new disease?',
        opts: [
          ['A large population with high genetic diversity', 'Correct.'],
          ['A small inbred population', 'Low diversity.'],
          ['A population of clones', 'No diversity.'],
          ['A population that has just gone through a bottleneck', 'Diversity is reduced.'],
        ],
        sol: 'More variation increases the chance some individuals resist.',
        concept: 'Diversity and survival',
      },
    ],
  },
  {
    id: 'bio-u7-7-12',
    title: 'Origins of Life on Earth',
    core: r`Earth formed about 4.6 billion years ago; the earliest evidence of life dates to about 3.5–3.9 billion years ago. Hypotheses for how life began:

1. **Abiotic synthesis of small organic molecules**: the **Miller–Urey** experiment (1953) produced amino acids from simple gases and electric sparks under conditions thought to resemble early Earth. Hydrothermal vents and meteorites are other possible sources.
2. **Assembly of polymers** on clay or hot surfaces.
3. **Protocells**: lipid vesicles that enclose molecules and maintain an internal chemistry.
4. **Self-replicating RNA**: the **RNA world** hypothesis proposes RNA was the first genetic material because RNA can store information *and* catalyse reactions (ribozymes).`,
    qs: [
      {
        stem: 'Why is RNA, rather than DNA or protein, proposed as the first genetic molecule?',
        opts: [
          ['RNA can both store information and catalyse reactions', 'Correct: ribozymes.'],
          ['RNA is more stable than DNA', 'RNA is less stable.'],
          ['RNA contains thymine', 'RNA contains uracil.'],
          ['RNA is made of amino acids', 'RNA is made of nucleotides.'],
        ],
        sol: 'Ribozymes show RNA can act as an enzyme and as a template.',
        concept: 'RNA world hypothesis',
      },
      {
        stem: 'What did the Miller–Urey experiment demonstrate?',
        opts: [
          ['Organic molecules such as amino acids can form from inorganic precursors under simulated early-Earth conditions', 'Correct.'],
          ['Life can arise in a flask in a week', 'Only small molecules formed.'],
          ['DNA formed spontaneously', 'No DNA was made.'],
          ['Early Earth’s atmosphere contained lots of oxygen', 'It assumed little or no oxygen.'],
        ],
        sol: 'Abiotic synthesis of monomers is possible.',
        concept: 'Abiotic synthesis',
      },
    ],
  },

  /* ---------------- Unit 8: Ecology ---------------- */
  {
    id: 'bio-u8-8-1',
    title: 'Responses to the Environment',
    core: r`Organisms respond to environmental cues to increase survival and reproduction.

- **Behavioural responses**: **taxis** (directed movement toward/away from a stimulus), **kinesis** (random movement whose rate changes with conditions), migration, hibernation.
- **Plant responses**: **phototropism** (growth toward light, driven by auxin), **photoperiodism** (flowering in response to night length).
- **Communication**: visual, auditory, tactile and chemical (pheromones) signals coordinate mating, warn of predators and organise group behaviour (honeybee waggle dance).
- **Cooperative behaviour**, including altruism toward relatives, can increase the fitness of related individuals (kin selection).

Innate behaviours are inherited; learned behaviours (imprinting, classical and operant conditioning) depend on experience.`,
    qs: [
      {
        stem: 'Woodlice move faster in dry areas and slow down in damp areas, so they end up in damp places. This behaviour is',
        skill: 'interpretation',
        opts: [
          ['kinesis', 'Correct: speed changes, direction is random.'],
          ['taxis', 'Taxis is directed movement.'],
          ['imprinting', 'A form of learning.'],
          ['phototropism', 'A plant growth response.'],
        ],
        sol: 'Non-directional change in activity in response to a stimulus is kinesis.',
        concept: 'Kinesis vs taxis',
      },
      {
        stem: 'Worker bees help raise their sister’s offspring instead of reproducing. Which idea best explains this?',
        skill: 'application',
        d: 3,
        opts: [
          ['Kin selection: helping close relatives passes on shared alleles', 'Correct.'],
          ['Workers are physically unable to help themselves', 'Not the evolutionary explanation.'],
          ['Group selection always beats individual selection', 'Not a reliable explanation.'],
          ['Workers learn it from humans', 'No.'],
        ],
        sol: 'Altruism toward relatives can increase inclusive fitness.',
        concept: 'Kin selection',
      },
    ],
  },
  {
    id: 'bio-u8-8-2',
    title: 'Energy Flow Through Ecosystems',
    core: r`Energy enters ecosystems mainly through **primary producers** (autotrophs), which capture light (photosynthesis) or chemical energy (chemosynthesis). Energy then passes through **trophic levels**: primary consumers (herbivores), secondary consumers, tertiary consumers. **Decomposers** recycle matter from all levels.

At each transfer, most energy is lost as heat from respiration or is not eaten/digested. Roughly **10%** passes to the next level (the "10% rule", an approximation), which limits the number of levels and produces energy pyramids.

Organisms use energy for metabolism, growth and reproduction. **Endotherms** (birds, mammals) generate heat metabolically and use more energy per gram than **ectotherms**; smaller endotherms have higher metabolic rates per gram because of their larger SA:V.

**Gross primary productivity (GPP)** is total energy captured by producers; **net primary productivity (NPP)** = GPP − energy used in producers’ respiration.`,
    math: [[r`NPP = GPP - R`, 'R = respiratory losses of the producers']],
    checks: [{ p: 'Producers in an ecosystem capture 20,000 kcal. Using the 10% rule, how much reaches secondary consumers?', hint: 'Two transfers.', num: 200, tol: 0, why: '20,000 → 2,000 (primary) → 200 (secondary).' }],
    qs: [
      {
        stem: 'A forest has GPP of 30,000 kcal/m²/yr and producers use 12,000 kcal/m²/yr in respiration. What is NPP?',
        skill: 'application',
        num: 18000,
        tol: 0,
        unit: 'kcal/m²/yr',
        sol: 'NPP = 30,000 − 12,000 = 18,000 kcal/m²/yr.',
        concept: 'Net primary productivity',
      },
      {
        stem: 'Why does a mouse need more food per gram of body mass than an elephant?',
        skill: 'interpretation',
        opts: [
          ['Its larger surface-area-to-volume ratio means it loses heat faster, so it has a higher metabolic rate per gram', 'Correct.'],
          ['Mice are ectotherms', 'Mice are endotherms.'],
          ['Elephants photosynthesise', 'No.'],
          ['Mice digest food less efficiently', 'Not the main reason.'],
        ],
        sol: 'Small endotherms lose heat faster and must burn more energy per gram.',
        concept: 'Metabolic rate and body size',
      },
    ],
  },
  {
    id: 'bio-u8-8-3',
    title: 'Population Ecology',
    core: r`A **population** is a group of one species in one area. Growth depends on births (B), deaths (D), immigration and emigration.

- **Exponential growth** occurs when resources are unlimited: $\dfrac{dN}{dt}=r_{max}N$, giving a J-shaped curve. The per capita growth rate $r = (B-D)/N$.
- Populations reproduce at different rates; species with many offspring and little care (r-selected) contrast with species with few offspring and much care (K-selected).

Example: a population of 1000 with $r = 0.05$ per year grows by about $0.05 \times 1000 = 50$ individuals in a year at the start.`,
    math: [[r`\frac{dN}{dt}=r_{max}N`, 'Exponential growth']],
    checks: [{ p: 'A population of 500 has 60 births and 35 deaths in a year. What is r (per capita growth rate)?', hint: 'r = (B − D)/N.', num: 0.05, tol: 0.0005, why: '(60 − 35)/500 = 0.05 per year.' }],
    qs: [
      {
        stem: 'A bacterial population of 200 grows exponentially with r = 0.3 per hour. What is dN/dt at this moment?',
        skill: 'application',
        num: 60,
        tol: 0,
        unit: 'cells/hour',
        sol: 'dN/dt = rN = 0.3 × 200 = 60 cells per hour.',
        concept: 'Exponential growth equation',
      },
      {
        stem: 'A population grows exponentially. What happens to the number of individuals added each year?',
        skill: 'interpretation',
        opts: [
          ['It increases, because the same per capita rate applies to a larger population', 'Correct.'],
          ['It stays constant', 'That describes linear growth.'],
          ['It decreases', 'That happens as a population nears carrying capacity.'],
          ['It becomes zero immediately', 'No.'],
        ],
        sol: 'dN/dt = rN grows with N.',
        concept: 'Exponential growth',
      },
    ],
  },
  {
    id: 'bio-u8-8-4',
    title: 'Effect of Density of Populations',
    core: r`Resources are limited, so growth slows as a population approaches its **carrying capacity** ($K$), the maximum population the environment can sustain. **Logistic growth**:
$$\frac{dN}{dt}=r_{max}N\left(\frac{K-N}{K}\right)$$
gives an S-shaped curve. Growth is fastest at $N = K/2$ and approaches zero as $N \to K$.

**Density-dependent factors** have stronger effects in crowded populations: competition, predation, disease, waste build-up. **Density-independent factors** affect populations regardless of density: weather, natural disasters, fire.`,
    math: [[r`\frac{dN}{dt}=r_{max}N\frac{K-N}{K}`, 'Logistic growth']],
    checks: [{ p: 'r = 0.4, K = 1000, N = 250. What is dN/dt?', hint: 'Multiply rN by (K − N)/K.', num: 75, tol: 0.01, why: '0.4 × 250 × 750/1000 = 75.' }],
    qs: [
      {
        stem: 'At what population size does a logistically growing population add individuals fastest?',
        skill: 'interpretation',
        opts: [
          ['K/2', 'Correct.'],
          ['K', 'Growth is zero at K.'],
          ['Close to zero', 'Few individuals to reproduce.'],
          ['2K', 'Above K the population declines.'],
        ],
        sol: 'rN(K − N)/K is maximised at N = K/2.',
        concept: 'Logistic growth',
      },
      {
        stem: 'Which is a density-dependent factor?',
        opts: [
          ['An infectious disease that spreads faster in crowded populations', 'Correct.'],
          ['A hurricane', 'Density-independent.'],
          ['A severe frost', 'Density-independent.'],
          ['A volcanic eruption', 'Density-independent.'],
        ],
        sol: 'Disease transmission depends on contact rate, which rises with density.',
        concept: 'Density-dependent limiting factors',
      },
    ],
  },
  {
    id: 'bio-u8-8-5',
    title: 'Community Ecology',
    core: r`A **community** is all the populations interacting in an area. Interactions:
- **Competition** (−/−): species using the same limited resource. **Competitive exclusion**: two species cannot share exactly the same niche indefinitely; **resource partitioning** lets similar species coexist.
- **Predation / herbivory** (+/−), **parasitism** (+/−).
- **Mutualism** (+/+): pollinators and flowers, mycorrhizae and roots.
- **Commensalism** (+/0).

**Keystone species** have effects far larger than their abundance (sea otters control urchins, protecting kelp forests). **Trophic cascades** occur when changes at one level ripple through others. Community structure is described by **species diversity** (richness and evenness), often measured with Simpson’s diversity index: $D = 1-\sum (n/N)^2$.`,
    math: [[r`D = 1-\sum\left(\frac{n}{N}\right)^2`, "Simpson's diversity index (higher = more diverse)"]],
    checks: [{ p: 'A community has 3 species with 50, 30 and 20 individuals. What is Simpson’s diversity index D?', hint: 'Proportions are 0.5, 0.3, 0.2.', num: 0.62, tol: 0.001, why: '1 − (0.25 + 0.09 + 0.04) = 0.62.' }],
    qs: [
      {
        stem: 'Removing sea otters leads to more sea urchins and the loss of kelp forests. Sea otters are a',
        skill: 'interpretation',
        opts: [
          ['keystone species', 'Correct.'],
          ['primary producer', 'Kelp is the producer.'],
          ['invasive species', 'They are native.'],
          ['decomposer', 'They are predators.'],
        ],
        sol: 'A keystone species has a disproportionate effect on its community.',
        concept: 'Keystone species',
      },
      {
        stem: 'Bees get nectar from flowers and pollinate them. This interaction is',
        opts: [
          ['mutualism', 'Correct: both benefit.'],
          ['commensalism', 'Both benefit, not just one.'],
          ['parasitism', 'Neither is harmed.'],
          ['competition', 'They are not competing for a resource.'],
        ],
        sol: '+/+ interactions are mutualism.',
        concept: 'Species interactions',
      },
    ],
  },
  {
    id: 'bio-u8-8-6',
    title: 'Biodiversity',
    core: r`**Biodiversity** includes genetic diversity within species, species diversity, and ecosystem diversity. Ecosystems with higher diversity tend to be more **resilient**: they recover more readily after disturbance because more species can fill similar roles.

Loss of keystone species or producers can collapse food webs. Diversity also matters for humans: many medicines come from wild species, and diverse crop varieties provide genes for disease resistance.`,
    qs: [
      {
        stem: 'Two grasslands are hit by the same drought. One has 30 plant species, the other 4. Which is likely to recover faster, and why?',
        skill: 'application',
        opts: [
          ['The 30-species grassland, because some species are likely drought-tolerant and can maintain productivity', 'Correct.'],
          ['The 4-species grassland, because there is less competition', 'Low diversity makes it less resilient.'],
          ['Neither: drought affects all equally', 'Diversity affects resilience.'],
          ['The 4-species grassland, because each species is more abundant', 'Abundance does not guarantee tolerance.'],
        ],
        sol: 'Diversity provides functional redundancy.',
        concept: 'Diversity and resilience',
      },
      {
        stem: 'Which describes ecosystem resilience?',
        opts: [
          ['The ability to recover after a disturbance', 'Correct.'],
          ['The number of individuals of one species', 'That is population size.'],
          ['The total energy captured by producers', 'That is GPP.'],
          ['The number of trophic levels', 'Not resilience.'],
        ],
        sol: 'Resilience is recovery capacity.',
        concept: 'Resilience',
      },
    ],
  },
  {
    id: 'bio-u8-8-7',
    title: 'Disruptions to Ecosystems',
    core: r`Ecosystems are disrupted by natural events (fire, volcanoes, droughts) and human activities:

- **Invasive species** without natural predators can outcompete natives (cane toads in Australia, zebra mussels).
- **Habitat destruction and fragmentation** are the leading causes of extinction.
- **Pollution**: **eutrophication** from fertiliser runoff causes algal blooms; when algae die, decomposers use up oxygen, killing fish ("dead zones"). **Biomagnification**: fat-soluble toxins (DDT, mercury) become more concentrated at higher trophic levels.
- **Climate change** from increased CO₂ shifts species’ ranges and timing.

After disturbance, communities change through **ecological succession**: **primary** (on bare rock, starting with pioneer species like lichens) or **secondary** (soil remains, e.g. after a fire).`,
    qs: [
      {
        stem: 'Fertiliser runs into a lake, algae bloom, and then fish die. What directly kills the fish?',
        skill: 'application',
        opts: [
          ['Low oxygen, used up by decomposers breaking down dead algae', 'Correct.'],
          ['The fertiliser is toxic to fish', 'The main cause is oxygen depletion.'],
          ['The algae eat the fish', 'No.'],
          ['Too much oxygen from photosynthesis', 'The problem is too little oxygen.'],
        ],
        sol: 'Decomposition of algal biomass consumes dissolved oxygen.',
        concept: 'Eutrophication',
      },
      {
        stem: 'Why do top predators such as eagles have the highest concentrations of DDT?',
        skill: 'interpretation',
        opts: [
          ['DDT is stored in fat and accumulates at each trophic level (biomagnification)', 'Correct.'],
          ['Eagles produce DDT', 'No.'],
          ['DDT is sprayed only on eagles', 'No.'],
          ['DDT breaks down faster in small animals', 'Not the explanation.'],
        ],
        sol: 'Each predator eats many prey and keeps their stored toxin.',
        concept: 'Biomagnification',
      },
    ],
  },
];
