/**
 * Extra Biology questions, units 5–8, plus the note for 7.11 Extinction,
 * which the original seed curriculum was missing.
 */
import type { NoteSpec, QSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

export const extinctionNote: NoteSpec = {
  id: 'bio-u7-extinction',
  title: 'Extinction',
  core: r`**Extinction** is the loss of every individual of a species. It is a normal part of the history of life: most species that ever lived are extinct. Species disappear at a low **background rate** all the time, when their environment changes faster than they can adapt or when a competitor, predator or disease arrives.

The fossil record shows **five mass extinctions**, short periods when a large fraction of species vanished at once. The best known ended the Cretaceous about 66 million years ago, after an asteroid impact, and removed the non-avian dinosaurs. The largest, at the end of the Permian about 252 million years ago, removed roughly 90% of marine species.

Extinctions **open niches**. After each mass extinction, surviving lineages went through **adaptive radiation**, diversifying quickly into the vacant roles. Mammals radiated after the dinosaurs disappeared.

Today, human activity raises extinction rates far above background: **habitat loss**, **overharvesting**, **invasive species**, **pollution** and **climate change**. Small, isolated populations with little genetic variation are the most at risk, because they cannot adapt and they lose alleles by drift.

Speciation and extinction together set **biodiversity**: diversity rises when speciation outpaces extinction and falls when extinction wins.`,
  terms: [
    ['Background extinction', 'The ordinary, ongoing rate at which species go extinct.'],
    ['Mass extinction', 'A geologically brief event in which a large share of all species disappears.'],
    ['Adaptive radiation', 'Rapid diversification of a lineage into many forms filling different niches, often after an extinction.'],
    ['Extinction vortex', 'A small population shrinks further through inbreeding, drift and chance events, which make it even smaller.'],
  ],
  example: {
    title: 'Reading a diversity curve',
    q: 'The number of marine families rises slowly for 50 million years, falls by half in 2 million years, then climbs past its old level within 30 million years. Describe what happened.',
    a: 'A mass extinction removed half the families in a geologically short time. Survivors then underwent adaptive radiation into the emptied niches, so speciation outpaced extinction and diversity recovered and exceeded its earlier level.',
  },
  pitfall: ['"Extinction only happens because of humans."', 'Extinction has always occurred, both in the background and in mass events. Humans have raised the current rate well above the background rate, which is why it matters now.'],
  extension: ['Why small populations are fragile', 'Few individuals means drift removes alleles fast, inbreeding exposes harmful recessive alleles, and one storm or disease can wipe out the rest. Conservation tries to keep populations large and connected so gene flow restores variation.'],
  connect: ['Biodiversity depends on speciation minus extinction.', ['bio-u7-7-10', 'bio-u8-8-6', 'bio-u7-7-11']],
  checks: [
    {
      p: 'Roughly what fraction of marine species disappeared at the end of the Permian?',
      hint: 'It was the largest of the five.',
      choices: ['About 90%', 'About 10%', 'About 50%', 'All of them'],
      correct: 0,
      why: 'The end-Permian extinction removed roughly nine in ten marine species.',
    },
    {
      p: 'What usually follows a mass extinction in the fossil record?',
      hint: 'Think about empty niches.',
      choices: ['Adaptive radiation of survivors', 'No new species for hundreds of millions of years', 'All survivors go extinct too', 'Species stop changing'],
      correct: 0,
      why: 'Vacated niches are filled by rapid diversification of surviving groups.',
    },
  ],
  qs: [
    {
      stem: 'Which statement about extinction is correct?',
      opts: [
        ['Extinction has occurred throughout Earth’s history, at a background rate and in mass events', 'Correct.'],
        ['Extinction only began when humans appeared', 'The fossil record shows extinction long before humans.'],
        ['Mass extinctions happen every few thousand years', 'There have been five in about 500 million years.'],
        ['Extinct species can come back naturally', 'Once all individuals are gone, the lineage is lost.'],
      ],
      sol: 'Extinction is ongoing and natural, but rates vary enormously over time.',
      concept: 'Background vs mass extinction',
      d: 1,
    },
    {
      stem: 'After the non-avian dinosaurs went extinct 66 million years ago, mammals diversified into many new forms. What is this called, and why did it happen?',
      skill: 'application',
      opts: [
        ['Adaptive radiation, because many niches became vacant', 'Correct.'],
        ['Convergent evolution, because mammals copied dinosaurs', 'Convergence is unrelated groups evolving similar traits; it does not explain the burst of diversity.'],
        ['Genetic drift, because mammal populations were large', 'Drift is strongest in small populations and is random.'],
        ['Artificial selection by early humans', 'Humans did not exist yet.'],
      ],
      sol: 'With competitors and predators gone, survivors could exploit new resources and diverged quickly.',
      concept: 'Adaptive radiation after extinction',
    },
    {
      stem: 'A graph of species richness shows a steady rise, a sharp drop of 70% within a short time, then a slower recovery. Which interpretation fits best?',
      skill: 'interpretation',
      opts: [
        ['A mass extinction, followed by speciation outpacing extinction during recovery', 'Correct.'],
        ['Background extinction alone', 'Background extinction does not remove 70% of species quickly.'],
        ['A period in which speciation stopped but nothing went extinct', 'A drop requires extinctions.'],
        ['Hardy–Weinberg equilibrium', 'H–W concerns allele frequencies within one population.'],
      ],
      sol: 'Diversity = speciation − extinction over time. A sudden large loss is a mass extinction; the rebound is diversification.',
      concept: 'Reading diversity over time',
    },
    {
      stem: 'An island bird species is down to 40 individuals with very low genetic variation. A new mosquito-borne disease arrives. Why is this species at especially high risk of extinction?',
      skill: 'transfer',
      opts: [
        ['Few or no individuals are likely to carry resistance alleles, and chance events can wipe out a small population', 'Correct.'],
        ['Small populations mutate faster, producing harmful alleles', 'Mutation rate per individual is not higher in small populations.'],
        ['Birds cannot evolve resistance to disease', 'Larger, variable bird populations can and do.'],
        ['Island species are always immune to new diseases', 'Island species are often especially vulnerable.'],
      ],
      sol: 'Low variation removes the raw material for natural selection, and small numbers make chance losses decisive (the extinction vortex).',
      concept: 'Genetic variation, population size and extinction risk',
    },
  ],
};

export const bioQ2: Record<string, QSpec[]> = {
  'bio-u5-5-1': [
    mc('interpretation', 'A cell has 4 chromosomes after DNA replication, arranged as 2 homologous pairs that line up together at the middle of the cell. Which stage is this?', [
      ['Metaphase I of meiosis', 'Correct: homologues line up as pairs only in meiosis I.'],
      ['Metaphase of mitosis', 'In mitosis, chromosomes line up singly.'],
      ['Metaphase II of meiosis', 'In meiosis II, homologues are already separated.'],
      ['Interphase', 'Chromosomes are not condensed and aligned in interphase.'],
    ], 'Paired homologues (tetrads) at the metaphase plate are the signature of meiosis I.', 'Distinguishing meiosis I from mitosis'),
    mc('concept', 'Why is meiosis described as a reduction division?', [
      ['It halves the chromosome number, from diploid to haploid', 'Correct.'],
      ['It reduces the amount of cytoplasm', 'The name refers to chromosome number.'],
      ['It produces fewer cells than mitosis', 'It produces four cells, more than mitosis.'],
      ['It removes mutations', 'Meiosis does not remove mutations.'],
    ], 'Separating homologues in meiosis I halves the number of chromosome sets.', 'Purpose of meiosis', 1),
  ],
  'bio-u5-5-2': [
    mc('interpretation', 'Humans have 23 chromosome pairs. Ignoring crossing over, about how many different chromosome combinations can one person’s gametes have?', [
      ['2²³, about 8.4 million', 'Correct: each pair orients independently.'],
      ['23', 'This ignores the two possible orientations of each pair.'],
      ['46', 'This counts chromosomes, not combinations.'],
      ['23²', 'The combinations multiply as 2 × 2 × … (23 times).'],
    ], 'Independent assortment gives 2ⁿ combinations; crossing over adds far more.', 'Independent assortment'),
    mc('transfer', 'Aphids reproduce asexually in stable summers but sexually before autumn. Why might sex be favoured when conditions are about to change?', [
      ['Sexual reproduction creates varied offspring, so some may suit the new conditions', 'Correct: variation is insurance against change.'],
      ['Sexual reproduction is faster', 'Asexual reproduction is usually faster.'],
      ['Sexual reproduction produces identical offspring', 'It produces varied offspring.'],
      ['Sexual reproduction avoids the need for meiosis', 'Sex requires meiosis.'],
    ], 'Crossing over, independent assortment and random fertilisation create diversity for selection to act on.', 'Value of genetic diversity'),
  ],
  'bio-u5-5-3': [
    nq('application', 'Two heterozygotes (Aa × Aa) have 4 children. What is the probability that all four show the recessive phenotype? (4 decimal places)', 0.0039, 0.0001, 'P(aa) = 1/4 per child, and children are independent: (1/4)⁴ = 1/256 ≈ 0.0039.', 'Multiplication rule'),
    mc('concept', 'What does Mendel’s law of segregation state?', [
      ['The two alleles for a gene separate into different gametes', 'Correct.'],
      ['Genes on different chromosomes are inherited together', 'That contradicts independent assortment.'],
      ['Dominant alleles are more common', 'Dominance does not decide frequency.'],
      ['Offspring are a blend of parents', 'Mendel showed inheritance is particulate.'],
    ], 'Each gamete carries one allele of each gene, because homologues separate in meiosis I.', 'Law of segregation', 1),
  ],
  'bio-u5-5-4': [
    mc('concept', 'Red and white snapdragons produce pink offspring. What is this inheritance pattern?', [
      ['Incomplete dominance', 'Correct: the heterozygote is intermediate.'],
      ['Codominance', 'In codominance both traits show fully, e.g. red and white patches.'],
      ['Complete dominance', 'Then heterozygotes would match one parent.'],
      ['Sex linkage', 'Flower colour here is autosomal.'],
    ], 'Pink plants crossed together give 1 red : 2 pink : 1 white.', 'Incomplete dominance', 1),
    mc('application', 'A trait is passed from mother to all her children but never from father to children. What type of inheritance fits?', [
      ['Mitochondrial (maternal) inheritance', 'Correct: mitochondria come from the egg.'],
      ['X-linked recessive', 'Fathers pass X-linked alleles to daughters.'],
      ['Autosomal dominant', 'Fathers would pass it on too.'],
      ['Y-linked', 'Y-linked traits pass from fathers to sons.'],
    ], 'Sperm contribute essentially no mitochondria, so mitochondrial genes are maternal.', 'Non-nuclear inheritance'),
  ],
  'bio-u5-5-5': [
    mc('application', 'Hydrangeas with the same genotype have blue flowers in acidic soil and pink flowers in alkaline soil. What does this show?', [
      ['Phenotype can depend on environment as well as genotype', 'Correct.'],
      ['Soil pH changes the plants’ DNA', 'The genotype is the same.'],
      ['Flower colour is not genetic', 'Genes still set the possible range.'],
      ['The plants are different species', 'They are the same genotype.'],
    ], 'The environment influences how genes are expressed.', 'Phenotypic plasticity', 1),
    mc('transfer', 'Identical twins raised apart differ in height by 6 cm. What can you conclude about height?', [
      ['Height depends on environment (e.g. nutrition) as well as genes', 'Correct: same genotype, different phenotype.'],
      ['Height is determined only by genes', 'Then identical twins would be identical in height.'],
      ['Height is not inherited at all', 'Twins are still much more similar than strangers.'],
      ['One twin had a mutation in every cell', 'That is very unlikely and unnecessary to explain the data.'],
    ], 'Differences between genetically identical individuals must come from the environment (or chance).', 'Genotype–environment interaction'),
  ],
  'bio-u5-5-6': [
    mc('application', 'A colour-blind man (XᵇY) and a carrier woman (XᴮXᵇ) have a son. What is the chance he is colour-blind?', [
      ['1/2', 'Correct: the son gets Y from dad, and either X from mum.'],
      ['1/4', 'That is the chance for a random child to be a colour-blind son, not for a son.'],
      ['0', 'The mother can pass Xᵇ.'],
      ['1', 'The mother may pass Xᴮ.'],
    ], 'Sons inherit their X from their mother: Xᴮ or Xᵇ with equal chance.', 'X-linked inheritance'),
    mc('concept', 'Why are X-linked recessive conditions more common in males?', [
      ['Males have one X, so a single recessive allele is expressed', 'Correct.'],
      ['Males have two X chromosomes', 'Males are XY.'],
      ['The Y chromosome carries the same genes as the X', 'The Y carries few genes.'],
      ['Females cannot inherit X-linked alleles', 'Females can be carriers or affected.'],
    ], 'Males are hemizygous for X-linked genes.', 'Hemizygosity', 1),
  ],
  'bio-u6-6-1': [
    mc('concept', 'What holds the two strands of a DNA double helix together?', [
      ['Hydrogen bonds between complementary bases', 'Correct.'],
      ['Covalent bonds between bases', 'Bases pair by hydrogen bonds.'],
      ['Peptide bonds', 'Peptide bonds are in proteins.'],
      ['Ionic bonds between phosphates', 'Phosphates repel each other.'],
    ], 'A–T pairs have 2 H-bonds, G–C pairs have 3.', 'DNA structure', 1),
    mc('application', 'In Griffith’s experiment, heat-killed virulent bacteria mixed with live harmless bacteria killed mice. What happened?', [
      ['A molecule from the dead bacteria transformed the harmless ones', 'Correct: later shown to be DNA.'],
      ['The dead bacteria came back to life', 'Heat-killed cells do not revive.'],
      ['The mice were already sick', 'Controls ruled this out.'],
      ['Heat created a new toxin', 'Heat-killed virulent cells alone were harmless.'],
    ], 'Transformation shows genetic material can pass between cells.', 'Evidence DNA is genetic material'),
  ],
  'bio-u6-6-2': [
    mc('interpretation', 'A cell lacks functional DNA ligase. What would you see after replication?', [
      ['Many unjoined fragments on the lagging strand', 'Correct: ligase seals Okazaki fragments.'],
      ['No primers made', 'Primase makes primers.'],
      ['The helix cannot be unwound', 'Helicase does that.'],
      ['Leading strand made in fragments', 'The leading strand is continuous.'],
    ], 'Ligase joins the sugar–phosphate backbone between fragments.', 'Replication enzymes'),
    mc('concept', 'In which direction does DNA polymerase build a new strand?', [
      ['5′ → 3′, adding nucleotides to the 3′ end', 'Correct.'],
      ['3′ → 5′', 'Polymerase can only extend a 3′ end.'],
      ['Either direction', 'Polymerase is directional.'],
      ['From the middle outwards on one strand only', 'Replication runs both ways from an origin, but each strand grows 5′→3′.'],
    ], 'This is why one strand must be made in pieces.', 'Directionality of replication', 1),
  ],
  'bio-u6-6-3': [
    mc('concept', 'Which modifications are made to eukaryotic pre-mRNA before it leaves the nucleus?', [
      ['A 5′ cap, a poly-A tail and removal of introns', 'Correct.'],
      ['Adding introns', 'Introns are removed.'],
      ['Converting uracil to thymine', 'mRNA keeps uracil.'],
      ['Adding amino acids', 'That happens in translation.'],
    ], 'The cap and tail protect mRNA and help export and translation; splicing removes introns.', 'RNA processing', 1),
    mc('transfer', 'A mutation destroys the promoter of a gene. What happens?', [
      ['RNA polymerase cannot bind, so the gene is not transcribed', 'Correct.'],
      ['The mRNA is made but not spliced', 'No mRNA is made without a promoter.'],
      ['Translation starts at a different codon', 'There is no mRNA to translate.'],
      ['The protein gains one amino acid', 'The protein is not made.'],
    ], 'The promoter is where transcription starts; without it the gene is silent.', 'Promoters'),
  ],
  'bio-u6-6-4': [
    nq('application', 'An mRNA coding region has 900 nucleotides from the start codon up to and including the stop codon. How many amino acids are in the protein?', 299, 0, '900 / 3 = 300 codons. The stop codon codes for no amino acid, so 299.', 'Codons and protein length'),
    mc('concept', 'What is the role of tRNA?', [
      ['Carrying a specific amino acid and pairing its anticodon with an mRNA codon', 'Correct.'],
      ['Carrying the genetic code from the nucleus', 'That is mRNA.'],
      ['Forming the ribosome structure', 'That is rRNA.'],
      ['Joining Okazaki fragments', 'That is DNA ligase.'],
    ], 'tRNAs are adaptors between nucleotide and amino-acid languages.', 'tRNA function', 1),
  ],
  'bio-u6-6-5': [
    mc('concept', 'In the trp operon, what happens when tryptophan is abundant?', [
      ['Tryptophan binds the repressor, which then blocks the operator, so the genes are off', 'Correct.'],
      ['Tryptophan activates RNA polymerase', 'It acts as a co-repressor.'],
      ['The genes are switched on to make more tryptophan', 'That would waste energy.'],
      ['The operon is deleted', 'Regulation is reversible.'],
    ], 'Repressible operons are off when the end product is plentiful.', 'Repressible operons', 1),
    mc('application', 'A transcription factor is needed to activate a gene in liver cells. Skin cells contain the same gene but do not express it. Why?', [
      ['Skin cells do not make that transcription factor', 'Correct.'],
      ['Skin cells lack the gene', 'All cells have the same genome.'],
      ['Skin cells cannot transcribe any genes', 'They transcribe many genes.'],
      ['The gene is mutated in skin cells', 'Differential expression, not mutation, explains this.'],
    ], 'Which transcription factors are present decides which genes are on.', 'Transcription factors'),
  ],
  'bio-u6-6-6': [
    mc('interpretation', 'Bone-marrow stem cells grown with one set of signalling molecules become red blood cells; with another, white blood cells. What does this show?', [
      ['Signals from the environment change which genes are expressed, directing differentiation', 'Correct.'],
      ['The cells’ DNA is rewritten by the signals', 'The DNA sequence stays the same.'],
      ['Stem cells contain only blood-cell genes', 'They have the full genome.'],
      ['Differentiation is random', 'The outcome depends on the signals.'],
    ], 'Cell fate is set by signalling and transcription factors acting on the same genome.', 'Differentiation by gene regulation'),
    mc('transfer', 'A whole carrot plant can be grown from a single root cell. What does this tell you about differentiated plant cells?', [
      ['They keep the complete genome and can re-activate other genes', 'Correct.'],
      ['They lose genes as they specialise', 'If so, a whole plant could not regrow.'],
      ['Root cells contain only root genes', 'They contain all genes.'],
      ['Plants do not use gene regulation', 'Specialisation relies on it.'],
    ], 'Specialisation is regulation, not loss of DNA (with rare exceptions such as antibody genes).', 'Genomic equivalence'),
  ],
  'bio-u6-6-7': [
    mc('interpretation', 'A base substitution changes GAA to GAG. Both code for glutamic acid. What is the effect on the protein?', [
      ['None: it is a silent mutation', 'Correct: the code is redundant.'],
      ['The protein is shortened', 'There is no stop codon.'],
      ['Every amino acid after it changes', 'That is a frameshift.'],
      ['One amino acid changes', 'The amino acid is the same.'],
    ], 'Many amino acids have several codons; changes in the third base are often silent.', 'Silent mutations'),
    mc('transfer', 'Bacteria exposed to UV light show far more antibiotic-resistant colonies than unexposed bacteria. What best explains this?', [
      ['UV damages DNA, increasing the mutation rate and so the chance of a resistance mutation', 'Correct.'],
      ['UV teaches bacteria to resist antibiotics', 'Mutations are random, not directed.'],
      ['UV destroys the antibiotic', 'The antibiotic was added after exposure.'],
      ['UV kills only resistant bacteria', 'That would reduce resistant colonies.'],
    ], 'Mutagens raise mutation frequency; selection by the antibiotic reveals the resistant ones.', 'Mutagens and variation'),
  ],
  'bio-u6-6-8': [
    mc('application', 'Why are restriction enzymes useful for making recombinant DNA?', [
      ['They cut DNA at specific sequences, often leaving sticky ends that can pair with other DNA cut the same way', 'Correct.'],
      ['They copy DNA', 'That is DNA polymerase.'],
      ['They translate DNA', 'Translation uses mRNA and ribosomes.'],
      ['They cut DNA randomly', 'They are sequence-specific.'],
    ], 'Matching sticky ends let a gene be inserted into a plasmid, sealed by ligase.', 'Restriction enzymes'),
    mc('transfer', 'Bacteria given a plasmid with an ampicillin-resistance gene and a human insulin gene are spread on ampicillin plates. Why?', [
      ['Only bacteria that took up the plasmid survive, so the plate selects transformed cells', 'Correct.'],
      ['Ampicillin helps make insulin', 'Ampicillin kills cells without the plasmid.'],
      ['To kill the plasmids', 'Plasmids with the gene protect the bacteria.'],
      ['To stop insulin breaking down', 'It is a selection step.'],
    ], 'Marker genes let you find the rare cells that were transformed.', 'Selecting transformed cells'),
  ],
  'bio-u7-7-1': [
    mc('interpretation', 'In a population of mice, dark mice on dark lava survive owl predation better than light mice. After many generations, which change is expected?', [
      ['The frequency of dark-fur alleles increases', 'Correct: selection changes allele frequencies.'],
      ['Individual light mice turn dark', 'Individuals do not evolve.'],
      ['The owls become dark', 'The selection is on the mice.'],
      ['No change, because fur colour is not inherited', 'Fur colour is heritable in these mice.'],
    ], 'Heritable variation plus differential survival leads to evolution of the population.', 'Natural selection acts on populations'),
    mc('concept', 'Which condition is NOT required for natural selection?', [
      ['Organisms deliberately trying to adapt', 'Correct: no intention is involved.'],
      ['Variation among individuals', 'Variation is required.'],
      ['Heritability of traits', 'Traits must be passed on.'],
      ['More offspring than can survive', 'Competition is required.'],
    ], 'Variation, heredity, overproduction and differential reproduction are enough.', 'Requirements for natural selection', 1),
  ],
  'bio-u7-7-2': [
    mc('concept', 'Male peacocks with longer tails attract more mates despite being more visible to predators. This is an example of', [
      ['sexual selection', 'Correct.'],
      ['artificial selection', 'Humans are not choosing.'],
      ['genetic drift', 'The pattern is non-random.'],
      ['stabilising selection', 'Long tails are favoured, which is directional.'],
    ], 'Traits that increase mating success can spread even if they reduce survival.', 'Sexual selection', 1),
    mc('application', 'A bird population has beak sizes that are mainly small or large, with few medium ones, after medium seeds became rare. Which selection occurred?', [
      ['Disruptive selection', 'Correct: both extremes favoured.'],
      ['Stabilising selection', 'That favours the middle.'],
      ['Directional selection', 'That favours one extreme.'],
      ['No selection', 'The distribution changed.'],
    ], 'Disruptive selection splits a distribution into two peaks.', 'Modes of selection'),
  ],
  'bio-u7-7-3': [
    mc('transfer', 'Farmers spray the same herbicide every year and weeds become resistant. How is this similar to artificial selection?', [
      ['Humans create a pressure that leaves only individuals with certain heritable traits to reproduce', 'Correct.'],
      ['Farmers choose which weeds to breed', 'They do not choose deliberately, but the effect is the same.'],
      ['The herbicide causes resistance mutations', 'Resistance existed or arose randomly.'],
      ['Weeds learn to avoid the spray', 'Plants do not learn.'],
    ], 'Human-caused selection changes allele frequencies just as breeding does.', 'Human-driven selection'),
    mc('interpretation', 'Dogs show more variation in body size than wolves, despite descending from wolves. What best explains this?', [
      ['Breeders selected different traits in different lines for thousands of years', 'Correct.'],
      ['Dogs mutate faster than wolves', 'Mutation rate is similar.'],
      ['Wolves have no genetic variation', 'Wolves vary, but selection favoured a narrower range.'],
      ['Dogs evolved from many different species', 'Dogs descend from wolves.'],
    ], 'Artificial selection can push traits far in different directions quickly.', 'Results of artificial selection'),
  ],
  'bio-u7-7-4': [
    mc('interpretation', 'A few birds colonise an island. The island population has an unusually high frequency of a rare allele from the mainland. Which process explains this?', [
      ['Founder effect', 'Correct: the founders were a non-random sample by chance.'],
      ['Gene flow', 'Gene flow would make it more like the mainland.'],
      ['Natural selection for the allele', 'No evidence the allele helps.'],
      ['Hardy–Weinberg equilibrium', 'H–W means no change.'],
    ], 'Small founding groups carry allele frequencies that differ by chance.', 'Founder effect'),
    mc('concept', 'Why does genetic drift have a bigger effect in small populations?', [
      ['Chance events change a larger proportion of a small gene pool', 'Correct.'],
      ['Small populations mutate more', 'Mutation is not why.'],
      ['Selection is stronger in small populations', 'Drift is random, not selection.'],
      ['Drift only happens in small populations', 'It happens in all, but matters most in small ones.'],
    ], 'Random sampling error shrinks as population size grows.', 'Drift and population size', 1),
  ],
  'bio-u7-7-5': [
    nq('application', 'In a population at Hardy–Weinberg equilibrium, 16% of individuals show the recessive phenotype. What is the frequency of the dominant allele, p?', 0.6, 0.001, 'q² = 0.16, so q = 0.4 and p = 1 − 0.4 = 0.6.', 'Hardy–Weinberg calculations'),
    mc('concept', 'Which is a condition for Hardy–Weinberg equilibrium?', [
      ['Random mating', 'Correct.'],
      ['Small population size', 'A very large population is needed.'],
      ['Strong natural selection', 'There must be no selection.'],
      ['High migration', 'There must be no gene flow.'],
    ], 'Conditions: large population, random mating, no mutation, no migration, no selection.', 'H–W conditions', 1),
  ],
  'bio-u7-7-6': [
    mc('concept', 'Whales have tiny pelvic bones that do not support legs. These are', [
      ['vestigial structures', 'Correct.'],
      ['analogous structures', 'Analogous structures have a similar function but different origin.'],
      ['acquired characteristics', 'They are inherited.'],
      ['fossil evidence only', 'They are found in living whales.'],
    ], 'Reduced structures with little function point to ancestors that used them.', 'Vestigial structures', 1),
    mc('application', 'Dolphin flippers and shark fins look alike but have different bone structures and origins. What do they show?', [
      ['Convergent evolution under similar selection pressures', 'Correct: analogous structures.'],
      ['Close common ancestry', 'Their internal structure differs.'],
      ['Homology', 'Homologous structures share ancestry.'],
      ['Genetic drift', 'Similar shapes from similar demands are not random.'],
    ], 'Similar environments shape unrelated lineages similarly.', 'Analogous structures'),
  ],
  'bio-u7-7-7': [
    mc('transfer', 'The same Pax6 gene controls eye development in mice and flies, and the mouse gene can trigger eye growth in flies. What does this suggest?', [
      ['Mice and flies share an ancient common ancestor with this regulatory gene', 'Correct.'],
      ['Flies evolved from mice', 'Neither descends from the other.'],
      ['Eyes evolved only once, so all eyes are the same', 'Eyes differ greatly in structure.'],
      ['Genes can be borrowed by any species naturally', 'Horizontal transfer in animals is rare; this is shared ancestry.'],
    ], 'Deeply conserved genes are evidence of common descent.', 'Conserved genes as evidence'),
    mc('interpretation', 'All living organisms use DNA, the same genetic code and ATP. What is the most reasonable conclusion?', [
      ['All life shares a common ancestor', 'Correct.'],
      ['Life arose many times independently with the same chemistry by chance', 'Shared arbitrary features are much better explained by common descent.'],
      ['Only eukaryotes are related', 'Prokaryotes share these features too.'],
      ['These features are required by physics', 'The genetic code is largely arbitrary.'],
    ], 'Shared, arbitrary molecular features point to one origin.', 'Universal features of life'),
  ],
  'bio-u7-7-8': [
    mc('interpretation', 'HIV in a patient becomes resistant to a single drug within weeks, but much more slowly when three drugs are combined. Why?', [
      ['A virus needs several mutations at once to resist all three, which is much less likely', 'Correct.'],
      ['Three drugs stop all mutation', 'Mutation still happens.'],
      ['The patient’s immune system becomes resistant', 'The virus evolves, not the patient.'],
      ['Combination drugs are not selection pressures', 'They are stronger selection pressures.'],
    ], 'Multiple simultaneous mutations are rare, slowing evolution of resistance.', 'Evolution of drug resistance'),
    mc('concept', 'Why is evolution still happening today?', [
      ['Populations keep varying and environments keep changing', 'Correct.'],
      ['Evolution only happened in the past', 'It is observed now (e.g. resistance).'],
      ['Humans have stopped natural selection completely', 'Selection still acts.'],
      ['All species have reached perfection', 'There is no perfect end-state.'],
    ], 'Change continues as long as variation, inheritance and selection exist.', 'Ongoing evolution', 1),
  ],
  'bio-u7-7-9': [
    mc('application', 'Species A and B differ at 3 DNA positions, A and C at 12, and B and C at 11. Which pair is most closely related?', [
      ['A and B', 'Correct: fewest differences.'],
      ['A and C', 'They differ most.'],
      ['B and C', 'They differ at 11 positions.'],
      ['All equally', 'The numbers differ.'],
    ], 'Fewer molecular differences suggest a more recent common ancestor.', 'Molecular phylogeny'),
    mc('concept', 'What is a clade?', [
      ['An ancestor and all of its descendants', 'Correct.'],
      ['Any group of similar-looking species', 'Similar looks can be convergence.'],
      ['Only living species', 'Clades include extinct ones.'],
      ['Two species that cannot interbreed', 'That is about species, not clades.'],
    ], 'A clade is a monophyletic group.', 'Clades', 1),
  ],
  'bio-u7-7-10': [
    mc('interpretation', 'Squirrels on two sides of the Grand Canyon look different and no longer interbreed when brought together. How did this most likely arise?', [
      ['Allopatric speciation after a geographic barrier separated them', 'Correct.'],
      ['Sympatric speciation in the same habitat', 'They were separated.'],
      ['Gene flow across the canyon', 'Gene flow would keep them similar.'],
      ['Artificial selection', 'No human breeding was involved.'],
    ], 'Separated populations diverge until they are reproductively isolated.', 'Allopatric speciation'),
    mc('transfer', 'A plant’s chromosomes double by error, producing a tetraploid that can self-fertilise but not breed with the diploid parent. What has happened?', [
      ['Sympatric speciation by polyploidy', 'Correct: a new species in one generation.'],
      ['Allopatric speciation', 'There was no geographic barrier.'],
      ['Hybrid vigour', 'There is no hybrid here.'],
      ['Gene flow', 'Gene flow is blocked.'],
    ], 'Polyploids are instantly isolated because crosses with diploids give sterile triploids.', 'Polyploidy and speciation'),
  ],
  'bio-u7-7-11': [
    mc('interpretation', 'Cheetahs accept skin grafts from unrelated cheetahs without rejection. What does this suggest about the species?', [
      ['They have very low genetic diversity, probably after a past bottleneck', 'Correct.'],
      ['They have very high genetic diversity', 'Then grafts would be rejected.'],
      ['Their immune systems do not work', 'They fight infections normally.'],
      ['They are a new species', 'Age does not explain it.'],
    ], 'Matching immune genes in unrelated animals means little variation, raising extinction risk.', 'Genetic diversity and bottlenecks'),
    mc('transfer', 'Seed banks store seeds from thousands of wild relatives of crops. How does this protect future food supply?', [
      ['It preserves genetic variation that breeders can use if new diseases or climates appear', 'Correct.'],
      ['It stops all crop diseases', 'It provides options, not immunity.'],
      ['It increases the mutation rate of crops', 'Storage does not mutate seeds.'],
      ['It replaces the need for farming', 'Seed banks support farming.'],
    ], 'Variation is the raw material for adapting to change.', 'Value of genetic variation'),
  ],
  'bio-u7-7-12': [
    mc('interpretation', 'Clay minerals can catalyse the joining of nucleotides into short RNA chains. Why is this result relevant to the origin of life?', [
      ['It shows how polymers could form without cells or enzymes', 'Correct.'],
      ['It proves life arrived from space', 'It says nothing about space.'],
      ['It shows DNA came before RNA', 'It concerns RNA.'],
      ['It shows clay is alive', 'Clay is a catalyst, not alive.'],
    ], 'Abiotic polymerisation is a key step between simple molecules and self-replicating systems.', 'Abiotic synthesis of polymers'),
    mc('transfer', 'Lipids in water spontaneously form small bubbles (protocells) that can grow and split. Why does this matter for early life?', [
      ['It shows membranes could form on their own, enclosing reactions and molecules', 'Correct.'],
      ['It shows the first cells had nuclei', 'There was no nucleus.'],
      ['It proves the first cells were eukaryotes', 'The first cells were simpler.'],
      ['It shows lipids carry genetic information', 'Lipids do not store information.'],
    ], 'Compartments keep useful molecules together, allowing selection at the level of protocells.', 'Protocells'),
  ],
  'bio-u8-8-1': [
    mc('concept', 'A plant’s stem grows toward light. This response is', [
      ['phototropism', 'Correct.'],
      ['photoperiodism', 'That is a response to day length.'],
      ['kinesis', 'Kinesis is random movement change in animals.'],
      ['taxis away from light', 'The stem grows toward light.'],
    ], 'Auxin redistributes to the shaded side, which elongates more.', 'Tropisms', 1),
    mc('transfer', 'Some plants flower only when nights are shorter than a critical length. How does this help their fitness?', [
      ['They flower at the same season as other members of their species and pollinators', 'Correct.'],
      ['It lets them flower in any season', 'Day length restricts flowering to one season.'],
      ['It increases photosynthesis at night', 'There is no night-time photosynthesis.'],
      ['It prevents pollination', 'It aims to synchronise pollination.'],
    ], 'Photoperiodism times reproduction to favourable conditions.', 'Timing responses and fitness'),
  ],
  'bio-u8-8-2': [
    nq('application', 'Producers in a food chain capture 20,000 kcal. Using the 10% rule, how much energy reaches tertiary consumers?', 20, 0, 'Primary 2000, secondary 200, tertiary 20 kcal.', '10% rule', 'kcal'),
    mc('concept', 'What happens to most of the energy that is not passed to the next trophic level?', [
      ['It is lost as heat from respiration, or stays in undigested or uneaten material', 'Correct.'],
      ['It is recycled back to producers', 'Energy flows; matter recycles.'],
      ['It is stored forever in top predators', 'Top predators get the least energy.'],
      ['It is destroyed', 'Energy is conserved but becomes unusable heat.'],
    ], 'Energy flows one way through ecosystems; nutrients cycle.', 'Energy flow', 1),
  ],
  'bio-u8-8-3': [
    mc('concept', 'Which survivorship curve fits a species that makes thousands of eggs with almost no parental care?', [
      ['Type III: high mortality early in life', 'Correct.'],
      ['Type I: low mortality until old age', 'That fits humans and elephants.'],
      ['Type II: constant mortality', 'That fits some birds.'],
      ['No mortality', 'Every population has mortality.'],
    ], 'Most offspring die young; the few survivors live longer.', 'Survivorship curves', 1),
    nq('application', 'A population has 500 individuals. In one year there are 80 births and 30 deaths, with no migration. What is the per capita growth rate r for that year?', 0.1, 0.001, 'r = (B − D)/N = (80 − 30)/500 = 0.1.', 'Per capita growth rate'),
  ],
  'bio-u8-8-4': [
    nq('application', 'A logistic population has r = 0.4, K = 1000 and N = 500. What is dN/dt?', 100, 0, 'dN/dt = rN(1 − N/K) = 0.4 × 500 × 0.5 = 100.', 'Logistic growth'),
    mc('transfer', 'A deer population above carrying capacity overgrazes its habitat, and K itself falls the next year. Why?', [
      ['Damaged plants regrow less, so the habitat can support fewer deer', 'Correct: K depends on resources.'],
      ['K is a fixed property of deer', 'K depends on the environment.'],
      ['More deer always means higher K', 'Overshoot degrades resources.'],
      ['Predators raise K', 'Predators lower population, not K directly.'],
    ], 'Carrying capacity reflects resources, which can be damaged by overshoot.', 'Carrying capacity is dynamic'),
  ],
  'bio-u8-8-5': [
    mc('application', 'Two barnacle species compete for rock space. When one is removed, the other spreads into a wider zone. What does this show?', [
      ['Its realised niche was smaller than its fundamental niche because of competition', 'Correct.'],
      ['The species are mutualists', 'They compete.'],
      ['The removed species was a predator', 'They are competitors.'],
      ['Competition never limits distribution', 'This experiment shows it does.'],
    ], 'Competitive exclusion restricts where species live.', 'Niches and competition'),
    mc('concept', 'Cattle egrets eat insects stirred up by grazing cattle, without affecting the cattle. This is', [
      ['commensalism', 'Correct: one benefits, the other is unaffected.'],
      ['mutualism', 'The cattle do not benefit.'],
      ['parasitism', 'The cattle are not harmed.'],
      ['competition', 'They do not compete for resources.'],
    ], 'Classify by effect on each partner: +/0 is commensalism.', 'Species interactions', 1),
  ],
  'bio-u8-8-6': [
    mc('interpretation', 'Forest A has 5 tree species in equal numbers; forest B has the same 5 species but 96% of trees are one species. Which is more diverse, and why?', [
      ['Forest A, because it has the same richness but much greater evenness', 'Correct.'],
      ['Forest B, because it has more of one species', 'Dominance lowers diversity.'],
      ['They are equally diverse because richness is the same', 'Diversity includes evenness.'],
      ['Neither can be compared', 'Diversity indices compare them.'],
    ], 'Diversity combines richness (number of species) and evenness.', 'Species richness and evenness'),
    mc('transfer', 'After a forest is cut into small, isolated patches, many species disappear from the patches over the next decades. Why?', [
      ['Small isolated populations are vulnerable to chance events and cannot be re-colonised easily', 'Correct.'],
      ['Small patches always have more resources', 'They have fewer.'],
      ['Species leave to avoid crowding', 'Many cannot move between patches.'],
      ['Patches have no edges', 'Fragmentation creates more edge habitat.'],
    ], 'Habitat fragmentation lowers population sizes and gene flow, increasing local extinction.', 'Habitat fragmentation and biodiversity'),
  ],
  'bio-u8-8-7': [
    mc('concept', 'An invasive species often spreads rapidly in a new habitat. Why?', [
      ['It often lacks natural predators, parasites or competitors there', 'Correct.'],
      ['It mutates faster in new habitats', 'This is not the main reason.'],
      ['It is always better adapted than every native species', 'It escapes natural controls.'],
      ['Native species help it spread', 'Natives usually compete with it.'],
    ], 'Enemy release lets invasive populations grow without the usual checks.', 'Invasive species', 1),
    mc('transfer', 'Increasing CO₂ dissolves in oceans, lowering pH. Why does this threaten corals and shellfish?', [
      ['Lower pH reduces carbonate ions they need to build calcium carbonate shells and skeletons', 'Correct.'],
      ['CO₂ is toxic to all marine life at any level', 'The concern is chemistry of carbonate, not direct toxicity.'],
      ['Acid makes the water warmer', 'Acidification and warming are separate effects.'],
      ['It increases salt concentration', 'Salinity is unaffected.'],
    ], 'Ocean acidification shifts carbonate chemistry, making calcification harder.', 'Ocean acidification'),
  ],
};
