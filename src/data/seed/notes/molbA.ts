import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Molecular Biology Units 1–4: DNA structure and replication, repair and
 * recombination, transcription and RNA processing.
 * Constants: N_A = 6.022 × 10²³ /mol; 0.34 nm and about 650 g/mol per base
 * pair; 10.5 bp per helical turn.
 */
export const molbA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'molb-u1-1-1',
    title: 'DNA Structure',
    core: r`**The double helix.** DNA is two antiparallel strands of nucleotides wound into a right-handed helix about 2 nm across. Each nucleotide has a deoxyribose sugar, a phosphate and one of four bases. In the common B form the bases stack 0.34 nm apart and the helix turns once every 10.5 base pairs, a pitch of about 3.6 nm.

**Base pairing.** Adenine pairs with thymine by two hydrogen bonds and guanine with cytosine by three. So in double-stranded DNA [A] = [T] and [G] = [C] (**Chargaff’s rules**): a genome with 42 % G + C has 21 % each of G and C and 29 % each of A and T.

**Melting.** Heating separates the strands. G·C-rich DNA melts at a higher temperature because of the extra hydrogen bond and stronger stacking. Two classroom rules estimate the **melting temperature** $T_m$:
- for a short oligonucleotide (the Wallace rule), $T_m\approx2(A+T)+4(G+C)$ °C;
- for long DNA in standard saline (Marmur and Doty), $T_m\approx69.3+0.41\times\%GC$ °C.

**Mass and copies.** A base pair weighs about 650 g/mol, so a 3000 bp plasmid is about $1.95\times10^6$ g/mol, and 1 μg of it holds $10^{-6}/(1.95\times10^6)\times6.022\times10^{23}\approx3.09\times10^{11}$ copies.`,
    terms: [
      ['Double helix', 'Two antiparallel DNA strands wound around each other, about 2 nm across.'],
      ['Base pairing', 'A with T by two hydrogen bonds and G with C by three.'],
      ['Chargaff’s rules', 'In double-stranded DNA, [A] = [T] and [G] = [C].'],
      ['Melting temperature', 'The temperature at which half of the DNA duplexes have separated.'],
      ['Antiparallel strands', 'The two strands run in opposite 5′→3′ directions.'],
    ],
    math: [
      [r`T_m\approx2(A+T)+4(G+C)\ ^\circ\text{C}`, 'Wallace rule for short oligonucleotides.'],
      [r`T_m\approx69.3+0.41\,(\%GC)\ ^\circ\text{C}`, 'Marmur–Doty estimate for long DNA in standard saline.'],
    ],
    example: {
      title: 'A primer’s melting temperature',
      q: 'A 20-nucleotide primer has 9 G or C and 11 A or T. Estimate its melting temperature.',
      a: r`$2\times11+4\times9=58$ °C.`,
    },
    pitfall: ['“A = G because purines pair with purines.”', 'Purines pair with pyrimidines: A with T and G with C. So A = T and G = C, but A and G need not be equal.'],
    extension: ['Other helices', 'DNA can also take the wider, shorter A form (as in RNA–DNA hybrids) and the left-handed Z form in some G·C-rich stretches.'],
    checks: [
      { p: 'A double-stranded genome is 42 % G + C. What percentage of its bases is adenine?', hint: 'A = T, and A + T = 58 %.', num: 29, tol: 0.1, why: '(100 − 42)/2 = 29 %.' },
      { p: 'By the Wallace rule, what is the melting temperature of a 20-mer with 9 G or C, in °C?', hint: '2(A+T) + 4(G+C).', num: 58, tol: 0.1, why: '2 × 11 + 4 × 9 = 58 °C.' },
    ],
    qs: [
      nq('application', 'How many copies are in 1 μg of a 3000 bp plasmid at 650 g/mol per base pair, in units of 10¹¹? Two decimals.', 3.09, 0.01, r`$10^{-6}/(3000\times650)\times6.022\times10^{23}\approx3.09\times10^{11}$.`, 'Double helix'),
      nq('application', 'By the Marmur–Doty estimate, what is T_m for long DNA with 50 % G + C, in °C? One decimal.', 89.8, 0.1, r`$69.3+0.41\times50=89.8$ °C.`, 'Melting temperature'),
      nq('application', 'How many helical turns does the 4.6 × 10⁶ bp E. coli chromosome make at 10.5 bp per turn, in thousands? Nearest whole number.', 438, 1, r`$4.6\times10^6/10.5\approx438\,100$.`, 'Double helix'),
      mc('concept', 'Why does G·C-rich DNA melt at a higher temperature than A·T-rich DNA?', [
        ['G·C pairs have three hydrogen bonds and stack more strongly', 'Correct.'],
        ['G·C pairs are covalently bonded', 'Base pairs are held by hydrogen bonds.'],
        ['A·T-rich DNA has no sugar–phosphate backbone', 'Every strand has one.'],
        ['G and C are larger than the other bases', 'Size is not the reason.'],
      ], 'More hydrogen bonds and stronger stacking hold G·C pairs.', 'Melting temperature'),
      mc('transfer', 'An analysis of one DNA sample finds 30 % A and 20 % T. What does this suggest?', [
        ['The DNA is single-stranded', 'Correct.'],
        ['The DNA is double-stranded and A·T-rich', 'Double strands would give A = T.'],
        ['Chargaff’s rules are wrong', 'They hold for double-stranded DNA.'],
        ['The sample contains RNA', 'RNA would show uracil, not extra A.'],
      ], 'Only paired strands force A = T.', 'Chargaff’s rules'),
      mc('interpretation', 'A primer anneals to its template in one orientation only. Which feature of DNA explains this?', [
        ['The strands are antiparallel, so pairing needs opposite 5′→3′ directions', 'Correct.'],
        ['The helix is left-handed', 'B-DNA is right-handed.'],
        ['G pairs with T', 'G pairs with C.'],
        ['The phosphates face inward', 'They face outward.'],
      ], 'Strands pair only antiparallel.', 'Antiparallel strands'),
    ],
  },
  {
    id: 'molb-u1-1-2',
    title: 'The Replication Machinery',
    core: r`**Semiconservative copying.** Each strand serves as the template for a new one, so each daughter helix keeps one old strand. Replication starts at an **origin**, where an initiator protein opens the DNA; a **helicase** unwinds it, **primase** lays down short RNA primers, and **DNA polymerase** extends them, only in the 5′→3′ direction.

**Leading and lagging strands.** At each **replication fork** one new strand (the **leading strand**) grows continuously towards the fork. The other (the **lagging strand**) is made backwards in short **Okazaki fragments** of 1000–2000 nucleotides in bacteria and 100–200 in eukaryotes. Their primers are replaced with DNA and **ligase** seals the nicks.

**How long does it take?** *E. coli* has one origin and two forks moving at about 1000 nucleotides per second. Each fork copies half of the 4.6 Mb chromosome:
$$t=\frac{4.6\times10^6}{2\times1000}=2300\ \text{s}\approx38\ \text{min}.$$
A human genome copy of $3.2\times10^9$ bp, with forks at about 50 nucleotides per second and an 8-hour S phase, needs at least $3.2\times10^9/(2\times50\times28\,800)\approx1100$ origins; it uses tens of thousands.

**Processivity.** A sliding clamp holds the polymerase on the template, so it can add thousands of nucleotides without falling off.`,
    terms: [
      ['Replication fork', 'The Y-shaped region where the helix is opened and both strands are copied.'],
      ['Leading strand', 'The new strand made continuously towards the fork.'],
      ['Okazaki fragment', 'A short piece of the lagging strand made away from the fork.'],
      ['Origin of replication', 'A site where replication begins, with two forks moving apart.'],
      ['Processivity', 'The number of nucleotides a polymerase adds before it lets go.'],
    ],
    math: [
      [r`t=\frac{G}{n_{\text{forks}}\,v}`, 'Time to copy G base pairs with n forks at speed v.'],
      [r`n_{\text{origins}}\ge\frac{G}{2vT_S}`, 'Minimum origins to finish within the S phase T_S.'],
    ],
    example: {
      title: 'Faster forks',
      q: 'How fast would E. coli forks need to move to copy 4.6 Mb in 40 minutes?',
      a: r`$4.6\times10^6/(2\times2400\ \text{s})\approx958$ nucleotides per second.`,
    },
    pitfall: ['“The lagging strand is copied 3′→5′.”', 'Every DNA polymerase adds only to a 3′ end; the lagging strand is made 5′→3′ in short pieces that run away from the fork.'],
    extension: ['Overlapping rounds', 'Fast-growing E. coli divides every 20 minutes although copying takes about 40: new rounds start before old ones finish, so a newborn cell can carry several origins.'],
    checks: [
      { p: 'How long does E. coli take to copy 4.6 Mb with two forks at 1000 nucleotides per second, in minutes? One decimal.', hint: 'G/(2v), then divide by 60.', num: 38.3, tol: 0.1, why: '2300 s ≈ 38.3 min.' },
      { p: 'What is the minimum number of origins to copy 3.2 × 10⁹ bp in 8 h with forks at 50 nt/s? Nearest whole number.', hint: 'G/(2vT).', num: 1111, tol: 1, why: '3.2 × 10⁹/(2 × 50 × 28 800) ≈ 1111.' },
    ],
    qs: [
      nq('application', 'The lagging strands of E. coli total 4.6 × 10⁶ nucleotides. How many Okazaki fragments of 1500 nucleotides is that? Nearest whole number.', 3067, 1, r`$4.6\times10^6/1500\approx3067$.`, 'Okazaki fragment'),
      nq('application', 'A human genome copy of 3.2 × 10⁹ bp has 30 000 evenly spaced origins and forks at 50 nt/s. How long does it take, in minutes? One decimal.', 17.8, 0.1, r`$3.2\times10^9/(30\,000\times2\times50)\approx1067$ s ≈ 17.8 min.`, 'Origin of replication'),
      nq('application', 'Copying takes 40 min, division follows 20 min after copying ends, and cells divide every 20 min. How many origins does a newborn cell carry? (2 raised to (40 + 20)/20.)', 8, 0, r`$2^{(40+20)/20}=2^3=8$.`, 'Origin of replication'),
      mc('concept', 'Why is the lagging strand made in pieces?', [
        ['Polymerase adds only to 3′ ends, so on that strand it must work away from the fork', 'Correct.'],
        ['The lagging strand is damaged', 'It is a normal template.'],
        ['Helicase unwinds that strand more slowly', 'Both strands open together.'],
        ['Primase can only work on the leading strand', 'Primase works on both, mostly the lagging.'],
      ], 'The 5′→3′ rule forces discontinuous synthesis.', 'Okazaki fragment'),
      mc('transfer', 'A mutant sliding clamp binds polymerase weakly. What change do you expect?', [
        ['Lower processivity, with polymerase falling off more often', 'Correct.'],
        ['Faster replication', 'The polymerase would stall more.'],
        ['No primers made', 'Primase is separate.'],
        ['Replication in the 3′→5′ direction', 'Polymerases still add only to 3′ ends.'],
      ], 'The clamp keeps the polymerase on the template.', 'Processivity'),
      mc('interpretation', 'Human forks move 20 times slower than E. coli forks, yet a 700-times-larger genome is copied in hours. What explains this?', [
        ['Many origins fire, so thousands of forks work at once', 'Correct.'],
        ['Human DNA is copied only once per lifetime', 'It is copied every division.'],
        ['Human polymerases skip non-coding DNA', 'All DNA is copied.'],
        ['Human chromosomes are circular', 'They are linear.'],
      ], 'Parallel origins make up for slow forks.', 'Origin of replication'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'molb-u2-2-1',
    title: 'Mismatch and Excision Repair',
    core: r`**Three layers of accuracy.** Replication errors are kept rare by successive steps, each removing most of the mistakes that get past the one before. In a simple textbook model:
- base selection by the polymerase errs about once in $10^5$ nucleotides;
- **proofreading** by its 3′→5′ exonuclease removes about 99 % of those, leaving $10^{-7}$;
- **mismatch repair** finds about 99.9 % of what remains, leaving about $10^{-10}$ per base pair.

Errors multiply, so the overall rate is the product: $10^{-5}\times10^{-2}\times10^{-3}=10^{-10}$. Without mismatch repair, *E. coli* would make about $4.6\times10^6\times10^{-7}\approx0.46$ errors per round of copying.

**Mismatch repair** must tell the new strand from the old one: *E. coli* reads the methylation of GATC sites, which lags behind on the new strand; eukaryotes use nicks in the new strand.

**Excision repair** fixes damage at any time. **Base excision repair** removes a single wrong or damaged base (such as uracil from deaminated cytosine). **Nucleotide excision repair** cuts out a short stretch around a bulky lesion such as a UV-induced thymine dimer; polymerase fills the gap from the intact strand and ligase seals it.

**Counting with Poisson.** If errors are independent with mean $\lambda$ per genome copy, the chance of none is $e^{-\lambda}$.`,
    terms: [
      ['Proofreading', 'Removal of a just-added wrong nucleotide by the polymerase’s 3′→5′ exonuclease.'],
      ['Mismatch repair', 'Repair of mispaired bases left after replication, on the new strand.'],
      ['Base excision repair', 'Removal and replacement of a single damaged base.'],
      ['Nucleotide excision repair', 'Removal of a short stretch of nucleotides around a bulky lesion.'],
      ['Mutation rate', 'The number of heritable changes per base pair per generation.'],
    ],
    math: [
      [r`\varepsilon=\varepsilon_{\text{sel}}\,(1-f_{\text{proof}})\,(1-f_{\text{MMR}})`, 'Overall error rate from successive correction steps.'],
      [r`P(0)=e^{-\varepsilon G}`, 'Chance of an error-free copy of G base pairs.'],
    ],
    example: {
      title: 'Errors per human cell division',
      q: 'At 10⁻¹⁰ per base pair, how many new errors does a diploid human genome of 6.4 × 10⁹ bp gain per division?',
      a: r`$6.4\times10^9\times10^{-10}=0.64$ on average.`,
    },
    pitfall: ['“Repair makes DNA copying perfect.”', 'Each step removes most errors but not all, so a small rate always remains; it is the raw material of evolution.'],
    extension: ['Strand discrimination', 'In E. coli the Dam methylase marks GATC sites a few minutes after replication; MutS, MutL and MutH use the still-unmethylated new strand to decide which base to replace.'],
    checks: [
      { p: 'With selection at 10⁻⁵ and 99 % proofreading but no mismatch repair, how many errors does a 4.6 Mb copy carry on average? Two decimals.', hint: '4.6 × 10⁶ × 10⁻⁷.', num: 0.46, tol: 0.005, why: '4.6 × 10⁶ × 10⁻⁷ = 0.46.' },
      { p: 'At 10⁻¹⁰ per bp, how many errors does a 6.4 × 10⁹ bp diploid genome gain per division? Two decimals.', hint: 'Multiply.', num: 0.64, tol: 0.005, why: '6.4 × 10⁹ × 10⁻¹⁰ = 0.64.' },
    ],
    qs: [
      nq('application', 'At 10⁻¹⁰ per bp, what is the chance that a 4.6 Mb genome is copied with no error at all, in %? Three decimals.', 99.954, 0.001, r`$e^{-4.6\times10^{-4}}\approx0.99954$.`, 'Mutation rate'),
      nq('application', 'A cell has 2000 UV lesions, repaired with a half-life of 4 h. How many remain after 10 h? Nearest whole number.', 354, 1, r`$2000\times2^{-2.5}\approx354$.`, 'Nucleotide excision repair'),
      nq('application', 'With 0.64 new errors expected per division, what is the chance that a division adds none, in %? One decimal.', 52.7, 0.1, r`$e^{-0.64}\approx0.527$.`, 'Mutation rate'),
      mc('concept', 'How does E. coli mismatch repair know which base of a mispair to replace?', [
        ['The new strand is not yet methylated at GATC sites', 'Correct.'],
        ['It always replaces the purine', 'That would be wrong half the time.'],
        ['The old strand carries uracil', 'Uracil is not the signal.'],
        ['It replaces both bases', 'One base is correct and is kept.'],
      ], 'Hemimethylation marks the new strand.', 'Mismatch repair'),
      mc('transfer', 'A cytosine loses its amino group and becomes uracil. Which pathway most directly removes it?', [
        ['Base excision repair', 'Correct.'],
        ['Mismatch repair during the next replication', 'It would be too late: the change could be copied.'],
        ['Homologous recombination', 'That repairs breaks.'],
        ['Proofreading', 'Proofreading acts only during synthesis.'],
      ], 'A glycosylase removes the single wrong base.', 'Base excision repair'),
      mc('interpretation', 'A strain lacking mismatch repair shows about 1000 times more replication errors. What does this tell you about the step it lacks?', [
        ['That step corrects about 99.9 % of the errors that reach it', 'Correct.'],
        ['That step causes errors', 'Losing it raises them.'],
        ['Proofreading has stopped too', 'Only mismatch repair is missing.'],
        ['DNA damage has risen 1000-fold', 'These are copying errors.'],
      ], 'A thousand-fold rise means 99.9 % were being fixed.', 'Mismatch repair'),
    ],
  },
  {
    id: 'molb-u2-2-2',
    title: 'Homologous Recombination',
    core: r`**Repair by copying.** A double-strand break can be fixed accurately using an intact copy of the same sequence. The broken ends are trimmed back to single-stranded 3′ tails, coated by **RecA** (Rad51 in eukaryotes), and one tail **invades** the homologous duplex, pairing with its complementary strand. DNA synthesis extends it, and the strands become linked in four-way **Holliday junctions**, which are then cut and resolved.

**Crossing over.** In meiosis the same machinery exchanges segments between homologous chromosomes. Genes far apart on a chromosome are separated more often. The **recombination frequency** $r$ (the share of recombinant offspring) is used to map genes: 1 % recombination defines 1 **centimorgan** (cM).

**Map functions.** For distant genes, two crossovers between them restore the parental arrangement, so $r$ never exceeds 50 %. If crossovers fall at random (a Poisson process with $d$ crossovers per strand on average, d in morgans), Haldane’s map function gives
$$r=\tfrac12\left(1-e^{-2d}\right),\qquad d=-\tfrac12\ln(1-2r).$$
50 cM gives $r\approx31.6\%$, and 20 % recombinants correspond to 25.5 cM. The chance of no crossover on a 150 cM chromosome is $e^{-1.5}\approx22\%$.

**Genetic and physical distance.** In humans 1 cM averages about 1 Mb, but crossovers cluster in hotspots, so the ratio varies along the genome.`,
    terms: [
      ['Homologous recombination', 'Exchange or repair using a matching DNA sequence as template.'],
      ['Holliday junction', 'A four-way DNA junction that links two recombining duplexes.'],
      ['Crossing over', 'Exchange of segments between homologous chromosomes in meiosis.'],
      ['Recombination frequency', 'The share of offspring with a new combination of parental alleles.'],
      ['Map distance', 'Distance measured in centimorgans: the mean number of crossovers × 100.'],
    ],
    math: [
      [r`r=\tfrac12\left(1-e^{-2d}\right)`, 'Haldane’s map function (d in morgans).'],
      [r`d=-\tfrac12\ln(1-2r)`, 'Map distance from recombination frequency.'],
    ],
    example: {
      title: 'From recombinants to distance',
      q: 'A test cross gives 20 % recombinant offspring. What is the Haldane map distance?',
      a: r`$d=-\tfrac12\ln(0.6)\approx0.255$ M, about 25.5 cM.`,
    },
    pitfall: ['“Genes 80 cM apart show 80 % recombinants.”', 'Recombination frequency never passes 50 %: even numbers of crossovers restore the parental arrangement.'],
    extension: ['Interference', 'Real crossovers tend to repel each other, so double crossovers are rarer than Haldane’s model predicts; Kosambi’s map function allows for this.'],
    checks: [
      { p: 'By Haldane’s map function, what recombination frequency do genes 50 cM apart show, in %? One decimal.', hint: '½(1 − e⁻¹).', num: 31.6, tol: 0.1, why: '½(1 − 0.368) ≈ 0.316.' },
      { p: 'What Haldane distance gives 20 % recombinants, in cM? One decimal.', hint: '−½ ln(1 − 0.4).', num: 25.5, tol: 0.1, why: '−½ ln 0.6 ≈ 0.2554 M.' },
    ],
    qs: [
      nq('application', 'Two genes 12 cM apart (close enough that r ≈ d) are followed in 800 test-cross offspring. How many recombinants do you expect?', 96, 1, r`$0.12\times800=96$.`, 'Recombination frequency'),
      nq('application', 'If crossovers are Poisson, what is the chance of no crossover on a 150 cM chromosome, in %? One decimal.', 22.3, 0.1, r`$e^{-1.5}\approx0.223$.`, 'Crossing over'),
      nq('application', 'At 1.2 cM per Mb, how many megabases separate two genes 12 cM apart?', 10, 0.1, r`$12/1.2=10$ Mb.`, 'Map distance'),
      mc('concept', 'Why can recombination frequency never exceed 50 %?', [
        ['Even numbers of crossovers restore the parental arrangement', 'Correct.'],
        ['Chromosomes can only cross over once', 'They can cross over several times.'],
        ['Half the offspring die', 'Viability is not the reason.'],
        ['Recombination happens only in males', 'It happens in both sexes.'],
      ], 'Distant genes behave as if unlinked.', 'Recombination frequency'),
      mc('transfer', 'A cell lacking Rad51 is given a double-strand break. What do you expect?', [
        ['Strand invasion fails, so homologous repair cannot proceed', 'Correct.'],
        ['Faster homologous repair', 'Rad51 is needed for it.'],
        ['No change, because ligase alone repairs the break', 'Ligase cannot restore lost sequence.'],
        ['Holliday junctions form more often', 'They need strand invasion first.'],
      ], 'Rad51 coats the single strand and finds the homologue.', 'Homologous recombination'),
      mc('interpretation', 'Two loci are 2 Mb apart in a region where crossovers are rare, and show 0.2 % recombinants. What does this suggest?', [
        ['The region is a recombination coldspot', 'Correct.'],
        ['The loci are on different chromosomes', 'That would give 50 %.'],
        ['Map distance must equal physical distance', 'The ratio varies.'],
        ['Crossovers there always come in pairs', 'Rare crossovers explain it more simply.'],
      ], 'Recombination rates vary along chromosomes.', 'Map distance'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'molb-u3-3-1',
    title: 'Prokaryotic Transcription',
    core: r`**One polymerase, many sigmas.** Bacteria have a single RNA polymerase. A **sigma factor** guides it to **promoters**: the main sigma recognises the **−35 box** (TTGACA) and the **−10 box** (TATAAT), about 17 bp apart, upstream of the start site. Promoters that match the consensus better start transcription more often.

**Elongation and termination.** The polymerase opens about 13 bp of DNA and adds roughly 45 nucleotides per second, so a 3 kb operon takes about 67 s. It stops at a **terminator**: either a G·C-rich hairpin followed by a run of U (intrinsic termination) or a site where the **Rho** protein pulls the RNA away.

**A random sequence also matches.** A particular 6-base sequence occurs once every $4^6=4096$ bases by chance, so in 4.6 Mb (both strands) about 2250 random TATAAT sites appear. Real promoters also need a −35 box at the right spacing.

**Steady state.** If a promoter starts transcripts at rate $k$ and each mRNA is degraded with rate $\gamma=\ln2/t_{1/2}$, the mean number of mRNAs settles where synthesis equals decay:
$$\bar m=\frac{k}{\gamma}=\frac{k\,t_{1/2}}{\ln2}.$$
One start every 10 s with a 3-minute half-life gives about 26 mRNAs.`,
    terms: [
      ['RNA polymerase', 'The enzyme that makes RNA from a DNA template, 5′→3′.'],
      ['Sigma factor', 'A subunit that directs bacterial RNA polymerase to promoters.'],
      ['Promoter', 'The DNA sequence where RNA polymerase binds and starts transcription.'],
      ['Terminator', 'A sequence that ends transcription.'],
      ['Transcription rate', 'The number of transcripts started per unit time.'],
    ],
    math: [
      [r`\bar m=\frac{k}{\gamma},\qquad\gamma=\frac{\ln2}{t_{1/2}}`, 'Steady-state mRNA level.'],
      [r`N=\frac{2G}{4^n}`, 'Expected random matches to an n-base motif in G bp, both strands.'],
    ],
    example: {
      title: 'Polymerases on a gene',
      q: 'Polymerases start every 2 s on a 3000 nt operon and move at 45 nt/s. How many are on it at once?',
      a: r`They are spaced $2\times45=90$ nt apart, so about $3000/90\approx33$ polymerases.`,
    },
    pitfall: ['“Every TATAAT is a promoter.”', 'A 6-base motif appears thousands of times by chance; a functional promoter also needs a −35 box at the right spacing and a suitable context.'],
    extension: ['Alternative sigmas', 'Stress and starvation switch on alternative sigma factors, each recognising a different promoter set, so whole groups of genes change together.'],
    checks: [
      { p: 'How long does RNA polymerase take to transcribe 3000 nt at 45 nt/s, in seconds? One decimal.', hint: 'Length ÷ speed.', num: 66.7, tol: 0.1, why: '3000/45 ≈ 66.7 s.' },
      { p: 'A promoter starts a transcript every 10 s and the mRNA half-life is 3 min. What is the steady-state mRNA number? One decimal.', hint: 'k t½/ln 2 with k = 0.1/s.', num: 26.0, tol: 0.1, why: '0.1 × 180/0.693 ≈ 26.0.' },
    ],
    qs: [
      nq('application', 'How many chance occurrences of TATAAT do you expect on both strands of a random 4.6 Mb genome? Nearest whole number.', 2246, 1, r`$2\times4.6\times10^6/4^6\approx2246$.`, 'Promoter'),
      nq('application', 'Polymerases start every 2 s and move at 45 nt/s. How many are on a 3000 nt operon at once? One decimal.', 33.3, 0.1, r`$3000/(2\times45)\approx33.3$.`, 'RNA polymerase'),
      nq('application', 'Free RNA polymerase is at 30 nM and binds a promoter with K_d = 10 nM. What fraction of the time is the promoter occupied, in %?', 75, 0.5, r`$30/(30+10)=0.75$.`, 'Promoter'),
      mc('concept', 'What does the sigma factor do?', [
        ['Directs RNA polymerase to promoters', 'Correct.'],
        ['Adds nucleotides to the RNA', 'The core polymerase does that.'],
        ['Ends transcription at terminators', 'That is Rho or a hairpin.'],
        ['Removes introns', 'Bacteria rarely have introns, and sigma does not splice.'],
      ], 'Sigma recognises the −10 and −35 boxes.', 'Sigma factor'),
      mc('transfer', 'A mutation changes a promoter’s −10 box from TATGAT to TATAAT. What do you expect?', [
        ['More frequent initiation, as the box now matches the consensus', 'Correct.'],
        ['No transcription', 'A better match helps.'],
        ['A different protein product', 'The promoter is not translated.'],
        ['Longer transcripts', 'Length is set by the terminator.'],
      ], 'Closer matches to the consensus make stronger promoters.', 'Promoter'),
      mc('interpretation', 'A gene’s mRNA half-life doubles while its promoter is unchanged. What happens to its steady-state mRNA level?', [
        ['It doubles', 'Correct.'],
        ['It halves', 'Slower decay raises the level.'],
        ['It stays the same', 'The level is k/γ.'],
        ['It quadruples', 'It scales linearly with half-life.'],
      ], 'm = k t½/ln 2.', 'Transcription rate'),
    ],
  },
  {
    id: 'molb-u3-3-2',
    title: 'Eukaryotic Transcription',
    core: r`**Three polymerases.** Eukaryotes divide the work: RNA polymerase I makes the large ribosomal RNAs, **RNA polymerase II** makes messenger RNA precursors, and RNA polymerase III makes tRNAs and 5S rRNA.

**Assembling at a promoter.** Polymerase II cannot find promoters on its own. **General transcription factors** assemble first: TFIID binds the **TATA box** (about 30 bp upstream in many genes), then others recruit polymerase II and open the DNA. **Enhancers**, sometimes tens of thousands of base pairs away, bind activators that loop the DNA and contact the promoter complex through Mediator.

**Speed.** Polymerase II moves at about 50 nucleotides per second (3 kb per minute), so a 1 Mb gene takes over 5.5 hours to transcribe.

**Bursting.** Many genes switch between an ON state, where transcripts are made at rate $k$, and an OFF state. In this **telegraph model** the promoter turns on at rate $k_{\text{on}}$ and off at $k_{\text{off}}$, and mRNA decays at $\gamma$. Then
$$\bar m=\frac{k_{\text{on}}}{k_{\text{on}}+k_{\text{off}}}\,\frac{k}{\gamma},\qquad \text{Fano}=\frac{\sigma^2}{\bar m}=1+\frac{k\,k_{\text{off}}}{(k_{\text{on}}+k_{\text{off}})(k_{\text{on}}+k_{\text{off}}+\gamma)}.$$
A promoter that is ON 10 % of the time with $k=20$ per minute and $\gamma=0.1$ per minute has a mean of 20 mRNAs but a Fano factor near 17: cells differ far more than a steady (Poisson) promoter would allow. The mean **burst size** is $k/k_{\text{off}}$.`,
    terms: [
      ['RNA polymerase II', 'The eukaryotic polymerase that makes mRNA precursors.'],
      ['General transcription factors', 'Proteins such as TFIID that assemble polymerase II at promoters.'],
      ['Enhancer', 'A DNA element that raises transcription from a distance by binding activators.'],
      ['TATA box', 'A promoter element about 30 bp upstream, bound by TFIID.'],
      ['Transcriptional bursting', 'Transcription in episodes as the promoter switches on and off.'],
    ],
    math: [
      [r`\bar m=\frac{k_{\text{on}}}{k_{\text{on}}+k_{\text{off}}}\frac{k}{\gamma}`, 'Mean mRNA in the telegraph model.'],
      [r`\text{Fano}=1+\frac{k\,k_{\text{off}}}{(k_{\text{on}}+k_{\text{off}})(k_{\text{on}}+k_{\text{off}}+\gamma)}`, 'Variance over mean in the telegraph model.'],
    ],
    example: {
      title: 'A bursty promoter',
      q: 'k_on = 0.1, k_off = 0.9, k = 20 and γ = 0.1 per minute. What is the mean mRNA number?',
      a: r`$0.1/1.0\times20/0.1=20$ mRNAs.`,
    },
    pitfall: ['“Cells with the same genes and conditions have the same mRNA numbers.”', 'Bursting makes mRNA numbers vary widely between identical cells; the Fano factor measures by how much.'],
    extension: ['Pausing', 'In many animal genes polymerase II pauses 20–60 nucleotides downstream of the start; releasing the pause is itself a regulated step.'],
    checks: [
      { p: 'How long does polymerase II take to transcribe a 1 Mb gene at 50 nt/s, in hours? Two decimals.', hint: '10⁶/50 s.', num: 5.56, tol: 0.01, why: '20 000 s ≈ 5.56 h.' },
      { p: 'With k_on = 0.1, k_off = 0.9, k = 20 and γ = 0.1 per minute, what is the mean mRNA number?', hint: 'Fraction ON × k/γ.', num: 20, tol: 0.1, why: '0.1 × 200 = 20.' },
    ],
    qs: [
      nq('application', 'For the same promoter (k_on = 0.1, k_off = 0.9, k = 20, γ = 0.1 per minute), what is the Fano factor? One decimal.', 17.4, 0.1, r`$1+20\times0.9/(1.0\times1.1)\approx17.4$.`, 'Transcriptional bursting'),
      nq('application', 'What is the mean burst size k/k_off for k = 20 and k_off = 0.9 per minute? One decimal.', 22.2, 0.1, r`$20/0.9\approx22.2$ mRNAs per burst.`, 'Transcriptional bursting'),
      nq('application', 'While ON, polymerase II initiates every 30 s; the promoter is ON 10 % of the time. How many transcripts start per hour on average?', 12, 0.1, r`$120\times0.1=12$.`, 'General transcription factors'),
      mc('concept', 'Which polymerase makes messenger RNA precursors?', [
        ['RNA polymerase II', 'Correct.'],
        ['RNA polymerase I', 'It makes large rRNAs.'],
        ['RNA polymerase III', 'It makes tRNAs and 5S rRNA.'],
        ['Primase', 'Primase makes primers for DNA replication.'],
      ], 'Each eukaryotic polymerase has its own class of genes.', 'RNA polymerase II'),
      mc('transfer', 'Moving an enhancer 5 kb further from its promoter barely changes expression. What does this show?', [
        ['Enhancers act at a distance by DNA looping', 'Correct.'],
        ['The enhancer is not needed', 'Deleting it would test that.'],
        ['Polymerase II binds the enhancer directly', 'Activators bind it.'],
        ['The TATA box moved too', 'Only the enhancer moved.'],
      ], 'Looping brings distant activators to the promoter.', 'Enhancer'),
      mc('interpretation', 'Two promoters give the same mean mRNA, but one has a Fano factor of 1 and the other 15. What best explains the difference?', [
        ['The second transcribes in bursts; the first steadily', 'Correct.'],
        ['The second has a longer mRNA half-life', 'That would change the mean.'],
        ['The first is never transcribed', 'Its mean equals the other’s.'],
        ['Fano factors are always 1', 'Bursting raises them.'],
      ], 'Bursts add cell-to-cell variation at the same mean.', 'Transcriptional bursting'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'molb-u4-4-1',
    title: 'Capping and Polyadenylation',
    core: r`**Processing begins during transcription.** A eukaryotic **pre-mRNA** is modified while polymerase II is still making it, and only a fully processed mRNA leaves the nucleus.

**The cap.** After about 25 nucleotides, a 7-methylguanosine is joined to the 5′ end through an unusual 5′–5′ triphosphate bridge. The **five-prime cap** protects the RNA from 5′ exonucleases and is recognised by the factors that start translation.

**The tail.** Near the 3′ end, the sequence AAUAAA (the **cleavage and polyadenylation signal**) directs cleavage 10–30 nucleotides downstream, and **poly(A) polymerase** adds a **poly(A) tail** of about 200 adenines without a template. A 200-nucleotide tail has a mass of about $200\times329.2\approx65.8$ kDa.

**Tails measure lifetime.** In the cytoplasm deadenylases shorten the tail. When it falls to a few tens of nucleotides, the cap is removed and the mRNA is degraded. A tail shortened at 25 nucleotides per hour from 200 to 20 lasts $180/25=7.2$ h; a slower or faster rate is one way cells set **mRNA stability**.

**Chance signals.** AAUAAA occurs by chance about once every $4^6=4096$ bases, so a 10 kb transcript is expected to carry 2.4 such sequences; context decides which ones are used.`,
    terms: [
      ['Pre-mRNA', 'The primary transcript of a protein-coding gene, before processing.'],
      ['Five-prime cap', 'A 7-methylguanosine joined to the 5′ end by a 5′–5′ triphosphate bridge.'],
      ['Poly(A) tail', 'A run of about 200 adenines added to the 3′ end without a template.'],
      ['Cleavage and polyadenylation signal', 'The sequence AAUAAA that directs cleavage and tail addition.'],
      ['mRNA stability', 'How long an mRNA survives, often expressed as its half-life.'],
    ],
    math: [
      [r`t=\frac{L_0-L_{\min}}{v_{\text{deA}}}`, 'Time for a tail to shorten from L₀ to L_min at a constant rate.'],
      [r`f(t)=2^{-t/t_{1/2}}`, 'Fraction of an mRNA population remaining after time t.'],
    ],
    example: {
      title: 'Shortening the tail',
      q: 'A 200-nucleotide tail shortens at 25 nt per hour, and decay starts at 20 nt. When does decay start?',
      a: r`$(200-20)/25=7.2$ h.`,
    },
    pitfall: ['“The poly(A) tail is encoded in the gene.”', 'Poly(A) polymerase adds the tail without a template after cleavage; the gene carries only the signal.'],
    extension: ['Alternative polyadenylation', 'Many genes have several polyadenylation signals; using an earlier one gives a shorter 3′ end that may escape regulation by microRNAs.'],
    checks: [
      { p: 'How many AAUAAA sequences do you expect by chance in 10 000 nt of random RNA (one strand)? Two decimals.', hint: '10 000/4⁶.', num: 2.44, tol: 0.01, why: '10 000/4096 ≈ 2.44.' },
      { p: 'A 12 000 nt pre-mRNA loses 9300 nt of introns and gains a 200 nt tail. How long is the mature mRNA, in nt?', hint: 'Subtract and add.', num: 2900, tol: 1, why: '12 000 − 9300 + 200 = 2900.' },
    ],
    qs: [
      nq('application', 'A tail shortens from 200 to 20 nt at 25 nt per hour. How long does that take, in hours? One decimal.', 7.2, 0.1, r`$180/25=7.2$ h.`, 'Poly(A) tail'),
      nq('application', 'An mRNA has a half-life of 10 h. What percentage remains after 24 h? One decimal.', 18.9, 0.1, r`$2^{-2.4}\approx0.189$.`, 'mRNA stability'),
      nq('application', 'At 329.2 g/mol per AMP residue, what is the mass of a 200-nt poly(A) tail, in kDa? One decimal.', 65.8, 0.1, r`$200\times329.2=65\,840$ g/mol.`, 'Poly(A) tail'),
      mc('concept', 'What does the 5′ cap do?', [
        ['Protects the mRNA from 5′ exonucleases and helps start translation', 'Correct.'],
        ['Ends transcription', 'Termination follows cleavage at the 3′ end.'],
        ['Marks introns for removal', 'Splice sites do that.'],
        ['Adds the poly(A) tail', 'Poly(A) polymerase does that.'],
      ], 'The cap protects and is read by initiation factors.', 'Five-prime cap'),
      mc('transfer', 'An AAUAAA signal is mutated to AAGAAA. What do you expect?', [
        ['Cleavage and polyadenylation at that site fail or fall sharply', 'Correct.'],
        ['A longer poly(A) tail', 'The tail needs the signal to be added.'],
        ['A missing 5′ cap', 'The cap is added at the 5′ end independently.'],
        ['Faster splicing', 'The signal does not control splicing.'],
      ], 'The signal recruits the cleavage machinery.', 'Cleavage and polyadenylation signal'),
      mc('interpretation', 'Two mRNAs are made at the same rate, but one is deadenylated twice as fast. What do you expect at steady state?', [
        ['About half as many copies of the faster-deadenylated mRNA', 'Correct.'],
        ['Twice as many', 'Faster decay lowers the level.'],
        ['The same number', 'Decay rate sets the level.'],
        ['None at all', 'It is still made and survives a while.'],
      ], 'Level = synthesis × lifetime.', 'mRNA stability'),
    ],
  },
  {
    id: 'molb-u4-4-2',
    title: 'Splicing',
    core: r`**Genes in pieces.** Most eukaryotic genes contain **introns**, sequences transcribed but removed from the pre-mRNA, between **exons**, which are joined to form the mature mRNA. A typical human gene of 40 kb with ten exons of about 180 nucleotides is only 4.5 % exon.

**The spliceosome.** Introns usually start with GU and end with AG (the **splice sites**), with a branch-point adenine about 20–50 nucleotides upstream of the 3′ end. The **spliceosome**, five small nuclear RNAs and many proteins, carries out two transesterifications: the branch-point A attacks the 5′ splice site, forming a **lariat**, then the freed exon end attacks the 3′ splice site, joining the exons.

**Timing.** Splicing often happens during transcription. Polymerase II takes about $40\,000/50=800$ s, about 13 minutes, to reach the end of a 40 kb gene, so early introns can be removed before the last exon is made.

**Alternative splicing.** By including or skipping exons, one gene makes several proteins. With $n$ independent cassette exons there are $2^n$ possible isoforms; the fruit-fly *Dscam* gene, with mutually exclusive clusters of 12, 48, 33 and 2 exons, can in principle make $12\times48\times33\times2=38\,016$.`,
    terms: [
      ['Intron', 'A sequence transcribed into pre-mRNA but removed by splicing.'],
      ['Exon', 'A sequence kept in the mature RNA.'],
      ['Spliceosome', 'The RNA–protein machine that removes introns.'],
      ['Splice site', 'The GU at an intron’s 5′ end or the AG at its 3′ end.'],
      ['Alternative splicing', 'Joining different combinations of exons from one pre-mRNA.'],
    ],
    math: [
      [r`N_{\text{isoforms}}=2^{n}`, 'Isoforms from n independent cassette exons.'],
      [r`N=\prod_i m_i`, 'Isoforms from clusters of m_i mutually exclusive exons.'],
    ],
    example: {
      title: 'Counting isoforms',
      q: 'How many isoforms can five independent cassette exons make?',
      a: r`$2^5=32$.`,
    },
    pitfall: ['“Introns are junk removed after the mRNA is finished.”', 'Introns are removed mostly during transcription; they can carry regulatory sequences and allow alternative splicing.'],
    extension: ['Self-splicing', 'Some introns in rRNA and organelle genes splice themselves without any protein: the RNA is the catalyst, as the spliceosome’s own RNAs are.'],
    checks: [
      { p: 'How many isoforms can five independent cassette exons make?', hint: '2ⁿ.', num: 32, tol: 0, why: '2⁵ = 32.' },
      { p: 'How many isoforms can the Dscam clusters of 12, 48, 33 and 2 exons make?', hint: 'Multiply.', num: 38016, tol: 0, why: '12 × 48 × 33 × 2 = 38 016.' },
    ],
    qs: [
      nq('application', 'A 40 000 nt gene has 10 exons of 180 nt. What percentage of it is exon? One decimal.', 4.5, 0.05, r`$1800/40\,000=4.5\%$.`, 'Exon'),
      nq('application', 'How long does polymerase II at 50 nt/s take to reach the end of a 40 kb gene, in minutes? One decimal.', 13.3, 0.1, r`$800$ s ≈ 13.3 min.`, 'Spliceosome'),
      nq('application', 'Two cassette exons are each included in 70 % of transcripts, independently. What percentage include both?', 49, 0.5, r`$0.7^2=0.49$.`, 'Alternative splicing'),
      mc('concept', 'What attacks the 5′ splice site in the first step of splicing?', [
        ['The 2′ hydroxyl of the branch-point adenine', 'Correct.'],
        ['A water molecule', 'Splicing is a transesterification, not hydrolysis.'],
        ['The 5′ cap', 'The cap is not involved.'],
        ['A ribosome', 'Ribosomes translate mature mRNA.'],
      ], 'This step forms the lariat.', 'Spliceosome'),
      mc('transfer', 'A mutation changes an intron’s first two bases from GU to AU. What is the most likely result?', [
        ['The intron is not recognised, so it is kept or a nearby site is used', 'Correct.'],
        ['The intron is removed faster', 'The splice site is now broken.'],
        ['The poly(A) tail is lost', 'Polyadenylation is separate.'],
        ['The protein is unchanged in every case', 'Splicing usually changes.'],
      ], 'GU marks the 5′ splice site.', 'Splice site'),
      mc('interpretation', 'Brain and muscle make different proteins from the same gene, and their mRNAs differ by one exon. What best explains this?', [
        ['Alternative splicing in the two tissues', 'Correct.'],
        ['Different genes in each tissue', 'The gene is the same.'],
        ['Mutation in one tissue', 'A regulated difference is far more likely.'],
        ['Different genetic codes', 'The code is the same.'],
      ], 'Tissues choose different exons.', 'Alternative splicing'),
    ],
  },
];
