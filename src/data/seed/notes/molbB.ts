import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Molecular Biology Units 5–8: translation, gene regulation in prokaryotes
 * and eukaryotes, and molecular techniques.
 * Constants: N_A = 6.022 × 10²³ /mol; a 1 fL cell; 4 high-energy phosphate
 * bonds per amino acid added.
 */
export const molbB: NoteSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'molb-u5-5-1',
    title: 'The Genetic Code and tRNA',
    core: r`**Triplets.** Messenger RNA is read in **codons** of three nucleotides, giving $4^3=64$ codons. 61 specify amino acids and 3 (UAA, UAG and UGA) are stop signals. AUG codes for methionine and starts most proteins.

**Degeneracy.** With 61 sense codons for 20 amino acids, most amino acids have several codons: leucine, serine and arginine have six; alanine, glycine, proline, threonine and valine have four each (20 codons together); methionine and tryptophan have one. A pentapeptide Met–Leu–Ser–Trp–Gly can be encoded in $1\times6\times6\times1\times4=144$ ways.

**Reading frames.** A sequence can be read in three frames on each strand, six in all. In random sequence a stop codon appears with probability 3/64 at each position, so the chance of running $n$ codons without one is $(61/64)^n$: only 0.8 % for 100 codons. Long **open reading frames** therefore stand out as likely genes.

**Adaptors.** Each tRNA carries an anticodon that pairs with a codon. An **aminoacyl-tRNA synthetase** attaches the correct amino acid to each tRNA, using ATP; these enzymes, not the ribosome, are where the code is really defined. **Wobble** pairing at the codon’s third position lets one tRNA read several codons.`,
    terms: [
      ['Codon', 'A triplet of mRNA nucleotides that specifies an amino acid or a stop.'],
      ['Reading frame', 'One of three ways to divide a sequence into codons.'],
      ['Degeneracy', 'The coding of most amino acids by more than one codon.'],
      ['Wobble', 'Non-standard pairing at a codon’s third position that lets one tRNA read several codons.'],
      ['Aminoacyl-tRNA synthetase', 'The enzyme that attaches the right amino acid to each tRNA.'],
    ],
    math: [
      [r`P(\text{no stop in }n)=\left(\tfrac{61}{64}\right)^n`, 'Chance of n codons without a stop in random sequence.'],
      [r`\bar n=\frac{64}{3}\approx21.3`, 'Mean number of codons read before a random stop (counting the stop).'],
    ],
    example: {
      title: 'How many ways to encode a peptide?',
      q: 'How many mRNA sequences encode Met–Leu–Ser–Trp–Gly (without the stop)?',
      a: r`$1\times6\times6\times1\times4=144$.`,
    },
    pitfall: ['“Degeneracy means the code is ambiguous.”', 'Each codon has one meaning; degeneracy means several codons share a meaning, not that one codon has several.'],
    extension: ['Variant codes', 'Mitochondria and a few organisms read some codons differently: in vertebrate mitochondria UGA codes for tryptophan instead of stop.'],
    checks: [
      { p: 'What is the chance that 100 codons of random sequence contain no stop codon, in %? Two decimals.', hint: '(61/64)¹⁰⁰.', num: 0.82, tol: 0.01, why: '(61/64)¹⁰⁰ ≈ 0.0082.' },
      { p: 'What is the mean number of codons read in a random frame until (and including) a stop? One decimal.', hint: 'Geometric with p = 3/64.', num: 21.3, tol: 0.1, why: '64/3 ≈ 21.3.' },
    ],
    qs: [
      nq('application', 'How many mRNA sequences encode Met–Leu–Ser–Trp–Gly, not counting a stop?', 144, 0, r`$1\times6\times6\times1\times4=144$.`, 'Degeneracy'),
      nq('application', 'How many nucleotides of coding sequence, including the stop codon, does a 300-amino-acid protein need?', 903, 0, r`$3\times(300+1)=903$.`, 'Codon'),
      nq('application', 'How many sense codons belong to amino acids that have exactly four codons?', 20, 0, r`Ala, Gly, Pro, Thr and Val: $5\times4=20$.`, 'Degeneracy'),
      mc('concept', 'Where is the genetic code effectively enforced?', [
        ['By aminoacyl-tRNA synthetases, which attach each amino acid to its tRNAs', 'Correct.'],
        ['By the ribosome reading the amino acid', 'The ribosome reads only codon–anticodon pairing.'],
        ['By DNA polymerase', 'It copies DNA, not the code.'],
        ['By the mRNA cap', 'The cap does not read codons.'],
      ], 'Charging links each anticodon to an amino acid.', 'Aminoacyl-tRNA synthetase'),
      mc('transfer', 'An insertion of one nucleotide near the start of a coding sequence. What is the usual result?', [
        ['A frameshift that changes the downstream codons and soon meets a stop', 'Correct.'],
        ['One extra amino acid', 'That would need three nucleotides.'],
        ['No change', 'The reading frame shifts.'],
        ['A longer protein in every case', 'A premature stop is more likely.'],
      ], 'Codons are read in a fixed frame of three.', 'Reading frame'),
      mc('interpretation', 'Cells have fewer than 61 kinds of tRNA anticodon, yet every sense codon is read. What explains this?', [
        ['Wobble pairing lets one tRNA read several codons', 'Correct.'],
        ['Some codons are never used', 'All 61 are read.'],
        ['The ribosome reads codons without tRNA', 'tRNAs are required.'],
        ['Stop codons are read by tRNAs', 'Release factors read them.'],
      ], 'The third position pairs loosely.', 'Wobble'),
    ],
  },
  {
    id: 'molb-u5-5-2',
    title: 'The Ribosome and Elongation',
    core: r`**The machine.** The **ribosome** has a small subunit that holds the mRNA and checks codon–anticodon pairing, and a large subunit whose ribosomal RNA forms the **peptide bond**: it is a ribozyme. Three sites hold tRNAs: A (arriving), P (holding the growing chain) and E (exit).

**The elongation cycle.** An aminoacyl-tRNA arrives bound to EF-Tu·GTP; if its anticodon matches, GTP is hydrolysed and EF-Tu leaves; the peptide bond forms; EF-G·GTP moves the ribosome one codon on; and the empty tRNA leaves from the E site. Each amino acid costs about four high-energy phosphate bonds: two to charge the tRNA and two GTPs.

**Speed and crowding.** Bacterial ribosomes add about 20 amino acids per second and eukaryotic ones about 5. A 300-residue protein takes 15 s in bacteria. Several ribosomes read one mRNA at once (a **polysome**); the number on it is the initiation rate times the time each spends: one start every 3 s and a 15 s transit gives 5 ribosomes.

**Accuracy.** About one amino acid in $10^4$ is wrong. The chance a protein of $n$ residues is error-free is $(1-\varepsilon)^n$: about 90 % for 1000 residues, 50 % for about 2000 at $\varepsilon\approx3.5\times10^{-4}$.`,
    terms: [
      ['Ribosome', 'The RNA–protein machine that makes proteins from mRNA.'],
      ['Peptide bond', 'The amide bond joining amino acids, formed by ribosomal RNA.'],
      ['Elongation', 'The repeated cycle that adds one amino acid per codon.'],
      ['Polysome', 'An mRNA being read by several ribosomes at once.'],
      ['Translational accuracy', 'How rarely the wrong amino acid is added.'],
    ],
    math: [
      [r`P(\text{error-free})=(1-\varepsilon)^n`, 'Chance of a correct protein of n residues.'],
      [r`N_{\text{ribosomes}}=k_{\text{init}}\times\frac{n}{v}`, 'Ribosomes on an mRNA: initiation rate × transit time.'],
    ],
    example: {
      title: 'Energy for one protein',
      q: 'At four high-energy bonds per amino acid, what does a 300-residue protein cost?',
      a: r`$4\times300=1200$ ATP equivalents.`,
    },
    pitfall: ['“Ribosomal proteins make the peptide bond.”', 'The catalytic centre is ribosomal RNA; the proteins mainly support the structure.'],
    extension: ['Kinetic proofreading', 'EF-Tu’s GTP hydrolysis adds a checkpoint: a wrong tRNA is more likely to fall off both before and after it, so accuracy is better than binding energies alone allow.'],
    checks: [
      { p: 'How long does a bacterial ribosome at 20 amino acids per second take to make a 300-residue protein, in seconds?', hint: 'n/v.', num: 15, tol: 0.1, why: '300/20 = 15 s.' },
      { p: 'At one error per 10⁴ residues, what percentage of 1000-residue proteins is error-free? One decimal.', hint: '(1 − 10⁻⁴)¹⁰⁰⁰.', num: 90.5, tol: 0.1, why: '≈ e⁻⁰·¹ ≈ 0.905.' },
    ],
    qs: [
      nq('application', 'At four high-energy bonds per amino acid, how many does a 300-residue protein cost?', 1200, 1, r`$4\times300=1200$.`, 'Elongation'),
      nq('application', 'Ribosomes sit about 100 nt apart on a 1500 nt coding region. About how many are on it?', 15, 0.5, r`$1500/100=15$.`, 'Polysome'),
      nq('application', 'Ribosomes start every 3 s on an mRNA for a 300-residue protein at 20 residues per second. How many are on it at once? One decimal.', 5, 0.1, r`$(1/3)\times15=5.0$.`, 'Polysome'),
      mc('concept', 'What catalyses peptide-bond formation?', [
        ['Ribosomal RNA of the large subunit', 'Correct.'],
        ['EF-Tu', 'EF-Tu delivers tRNAs.'],
        ['The aminoacyl-tRNA synthetase', 'It charges tRNAs.'],
        ['The mRNA', 'The mRNA is the template.'],
      ], 'The ribosome is a ribozyme.', 'Peptide bond'),
      mc('transfer', 'A non-hydrolysable GTP analogue is added to a translation system. Which step stalls first?', [
        ['Release of EF-Tu after codon recognition', 'Correct.'],
        ['tRNA charging', 'That uses ATP.'],
        ['Transcription', 'It is not part of translation.'],
        ['Binding of the small subunit to mRNA', 'Elongation stalls first in an active system.'],
      ], 'EF-Tu must hydrolyse GTP to leave.', 'Elongation'),
      mc('interpretation', 'Very long proteins are rarely made error-free even with accurate ribosomes. Why?', [
        ['Small per-residue error rates compound over many residues', 'Correct.'],
        ['Long proteins use a different code', 'The code is the same.'],
        ['Ribosomes slow down on long mRNAs', 'Speed does not set accuracy here.'],
        ['tRNAs run out', 'They are recharged.'],
      ], 'P(error-free) = (1 − ε)ⁿ.', 'Translational accuracy'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'molb-u6-6-1',
    title: 'The lac Operon',
    core: r`**An operon.** In *E. coli* the genes for using lactose (*lacZ*, *lacY* and *lacA*) share one promoter and are transcribed together: an **operon**. Upstream, the **lac repressor** binds an operator overlapping the promoter and blocks transcription.

**Induction.** When lactose is present, some is converted to allolactose, an **inducer** that binds the repressor and lowers its affinity for the operator about a thousandfold. **Catabolite activation** adds a second input: when glucose is scarce, cAMP rises, and the cAMP–CAP complex helps polymerase bind. So the operon is strongly on only with lactose and without glucose.

**Counting repressors.** A cell holds about ten repressor tetramers in about 1 fL, so the repressor concentration is $10/(6.022\times10^{23}\times10^{-15})\approx16.6$ nM. If the operator binds it with $K_d=0.01$ nM, the operator is free a fraction
$$f=\frac{1}{1+[R]/K_d}\approx\frac{1}{1661}$$
of the time: **fold repression** about 1660. With inducer, $K_d$ rises to about 10 nM and $f\approx0.38$, so induction raises expression roughly 600-fold.

**Turning on.** After induction mRNA approaches its new steady state as $1-2^{-t/t_{1/2}}$: with a 2-minute half-life it is 82 % of the way after 5 minutes.`,
    terms: [
      ['Operon', 'Genes under one promoter, transcribed into one mRNA.'],
      ['Repressor', 'A protein that blocks transcription by binding an operator.'],
      ['Inducer', 'A small molecule that inactivates a repressor.'],
      ['Catabolite activation', 'Activation by cAMP–CAP when glucose is scarce.'],
      ['Fold repression', 'Expression without the repressor divided by expression with it.'],
    ],
    math: [
      [r`f_{\text{free}}=\frac{1}{1+[R]/K_d}`, 'Fraction of time the operator is free.'],
      [r`[R]=\frac{n}{N_AV}`, 'Repressor concentration from copy number.'],
    ],
    example: {
      title: 'Repressors per cell',
      q: 'What concentration do 10 repressor tetramers give in a 1 fL cell?',
      a: r`$10/(6.022\times10^{23}\times10^{-15})\approx1.66\times10^{-8}$ M, 16.6 nM.`,
    },
    pitfall: ['“Lactose itself switches the operon on whatever else is present.”', 'Glucose keeps cAMP low, so even with lactose the operon stays weak until glucose runs out.'],
    extension: ['Looping', 'The tetrameric repressor can bind two operators at once, looping the DNA between them; this raises repression further.'],
    checks: [
      { p: 'What concentration do 10 repressor tetramers give in 1 fL, in nM? One decimal.', hint: 'n/(N_A V).', num: 16.6, tol: 0.1, why: '10/(6.022 × 10⁸) M ≈ 16.6 nM.' },
      { p: 'With 16.6 nM repressor and K_d = 0.01 nM, what is the fold repression, 1 + [R]/K_d? Nearest whole number.', hint: '1 + 16.6/0.01.', num: 1661, tol: 2, why: '1 + 1660.6 ≈ 1661.' },
    ],
    qs: [
      nq('application', 'With inducer the K_d rises to 10 nM. What fraction of time is the operator free at 16.6 nM repressor, in %? One decimal.', 37.6, 0.1, r`$1/(1+1.66)\approx0.376$.`, 'Inducer'),
      nq('application', 'What is the induction ratio, the free fraction with inducer (K_d = 10 nM) over that without (K_d = 0.01 nM)? Nearest whole number.', 625, 2, r`$0.3759/(1/1661.6)\approx625$.`, 'Inducer'),
      nq('application', 'After induction, an mRNA with a 2-minute half-life approaches its new level. What percentage of the way is it after 5 minutes? One decimal.', 82.3, 0.1, r`$1-2^{-2.5}\approx0.823$.`, 'Operon'),
      mc('concept', 'When is the lac operon most strongly expressed?', [
        ['With lactose present and glucose absent', 'Correct.'],
        ['With glucose present and lactose absent', 'The repressor is bound and cAMP is low.'],
        ['With both sugars present', 'Low cAMP keeps it weak.'],
        ['With neither sugar', 'The repressor is bound.'],
      ], 'It needs the inducer and cAMP–CAP.', 'Catabolite activation'),
      mc('transfer', 'A mutant operator cannot bind the repressor. What happens without lactose and without glucose?', [
        ['The operon is expressed', 'Correct.'],
        ['The operon is silent', 'Nothing blocks it.'],
        ['Only lacA is expressed', 'All three genes share one promoter.'],
        ['Glucose is now required', 'Glucose lowers expression.'],
      ], 'Without a working operator the repressor cannot act.', 'Repressor'),
      mc('interpretation', 'Doubling the number of repressors in a cell roughly halves basal expression. Why?', [
        ['The free fraction 1/(1 + [R]/K_d) falls about twofold when [R]/K_d is large', 'Correct.'],
        ['Repressors also degrade mRNA', 'They block transcription.'],
        ['The operator is copied twice', 'One operator copy is present.'],
        ['Inducer is used up', 'No inducer is present.'],
      ], 'Strong binding makes leakiness inversely proportional to [R].', 'Fold repression'),
    ],
  },
  {
    id: 'molb-u6-6-2',
    title: 'Attenuation and Feedback',
    core: r`**A repressible operon.** The *trp* operon makes the enzymes that synthesise tryptophan. Its repressor binds the operator only when tryptophan, acting as a **corepressor**, is bound to it, so plenty of tryptophan shuts the operon down.

**Attenuation.** A second control works through the RNA itself. The leader mRNA encodes a short **leader peptide** with two tryptophan codons in a row. If tryptophan is plentiful, the ribosome moves quickly past them and the leader folds into a terminator hairpin, ending transcription early. If tryptophan is scarce, the ribosome stalls on the Trp codons, an alternative antiterminator hairpin forms, and transcription continues. Bacteria can do this because transcription and translation are coupled.

**Feedback and response time.** A stable protein made at rate $k$ in cells doubling every $T_d$ approaches $k/\gamma$ with $\gamma=\ln2/T_d$, reaching half that level after one doubling time and 90 % after $T_d\log_2 10\approx3.3T_d$. With **negative feedback**, the protein represses its own gene: $\dot P=k/(1+P/K)-\gamma P$. The steady state is lower (for $k/\gamma=866$ and $K=100$ it solves $P(1+P/K)=866$, giving 248), and the **response time** is shorter: half-way is reached in about 12 minutes instead of 30.

**Active removal speeds response.** A protein with half-life $t_{1/2}$ in cells doubling every $T_d$ has $\gamma=\ln2/t_{1/2}+\ln2/T_d$; its response time is $\ln2/\gamma$.`,
    terms: [
      ['Corepressor', 'A small molecule that activates a repressor, such as tryptophan for the trp repressor.'],
      ['Attenuation', 'Early termination of transcription controlled by how the leader RNA folds.'],
      ['Leader peptide', 'A short peptide encoded in the leader, whose translation steers attenuation.'],
      ['Negative feedback', 'A product that represses its own production.'],
      ['Response time', 'The time to reach half the new steady state.'],
    ],
    math: [
      [r`\frac{dP}{dt}=\frac{k}{1+P/K}-\gamma P`, 'Negatively autoregulated gene.'],
      [r`t_{1/2,\text{resp}}=\frac{\ln2}{\gamma},\qquad\gamma=\frac{\ln2}{t_{1/2}}+\frac{\ln2}{T_d}`, 'Response time of a simple gene with decay and dilution.'],
    ],
    example: {
      title: 'Steady state with feedback',
      q: 'A gene has k/γ = 866 without feedback. With repression constant K = 100, where does P settle?',
      a: r`Solve $P(1+P/100)=866$: $P^2+100P-86\,600=0$, so $P\approx248$.`,
    },
    pitfall: ['“Feedback only lowers the level.”', 'Negative autoregulation also speeds the approach to steady state, because the gene starts at full strength and slows as the protein builds up.'],
    extension: ['Other attenuated operons', 'Operons for histidine, leucine and threonine use leader peptides rich in their own amino acid, the same logic as trp.'],
    checks: [
      { p: 'A stable protein is made at 20 per minute in cells doubling every 30 minutes. What is its steady-state number? Nearest whole number.', hint: 'k/γ with γ = ln 2/30.', num: 866, tol: 1, why: '20 × 30/0.693 ≈ 866.' },
      { p: 'How long does that protein take to reach 90 % of its steady state, in minutes? One decimal.', hint: 'T_d log₂ 10.', num: 99.7, tol: 0.1, why: '30 × 3.32 ≈ 99.7 min.' },
    ],
    qs: [
      nq('application', 'With negative autoregulation (K = 100) and k/γ = 866, what is the steady-state P? One decimal.', 248.4, 0.2, r`$P=\tfrac12\left(-100+\sqrt{100^2+4\times100\times865.6}\right)\approx248.4$.`, 'Negative feedback'),
      nq('application', 'For that autoregulated gene (k = 20 per min, γ = ln 2/30 per min, K = 100), starting from P = 0, how long does it take to reach half its steady state, in minutes? One decimal.', 12.0, 0.2, r`Integrating $\dot P=20/(1+P/100)-\gamma P$ to $P=124.2$ gives about 12.0 min.`, 'Response time'),
      nq('application', 'A stable protein is made at 20 per minute in cells doubling every 20 minutes. What is its steady-state number? Nearest whole number.', 577, 1, r`$20\times20/\ln2\approx577$.`, 'Response time'),
      mc('concept', 'Why does a stall at the leader’s Trp codons let transcription continue?', [
        ['The stalled ribosome lets an antiterminator form instead of the terminator', 'Correct.'],
        ['It releases the repressor', 'The repressor is a separate control.'],
        ['It adds tryptophan to the polymerase', 'Polymerase does not use tryptophan.'],
        ['It degrades the leader RNA', 'The leader stays and refolds.'],
      ], 'Ribosome position decides how the leader folds.', 'Attenuation'),
      mc('transfer', 'Could attenuation of this kind work in a eukaryotic nucleus?', [
        ['No, because transcription and translation are separated there', 'Correct.'],
        ['Yes, exactly as in bacteria', 'Ribosomes are in the cytoplasm.'],
        ['Only with more Trp codons', 'The barrier is the nuclear envelope.'],
        ['Only for rRNA genes', 'rRNA is not translated.'],
      ], 'Attenuation needs coupled transcription and translation.', 'Leader peptide'),
      mc('interpretation', 'Two genes reach the same steady state; one with negative autoregulation reaches it faster. What explains this?', [
        ['It starts at a higher rate that falls as the protein builds up', 'Correct.'],
        ['Its protein is degraded only at the end', 'Decay is the same.'],
        ['It has fewer codons', 'Length is not the point.'],
        ['It is not regulated at all', 'It is self-repressed.'],
      ], 'A strong start and a self-imposed brake speed the response.', 'Negative feedback'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'molb-u7-7-1',
    title: 'Chromatin and Epigenetics',
    core: r`**Nucleosomes.** Eukaryotic DNA wraps about 1.65 times around a histone octamer: 147 bp, 50 nm of DNA, around a particle about 10 nm across (the superhelix has a diameter near $147\times0.34/(1.65\pi)\approx9.6$ nm). With linker DNA the repeat is about 200 bp, so a diploid human genome of $6.4\times10^9$ bp carries about 32 million nucleosomes.

**Histone marks.** The histone tails carry chemical marks. **Histone modifications** such as acetylation and trimethylation of H3 lysine 4 go with open, active chromatin; trimethylation of H3 lysines 9 and 27 goes with compact, silent **heterochromatin**. Remodelling complexes slide nucleosomes to expose or hide promoters.

**DNA methylation.** In vertebrates, cytosines followed by guanine (CpG) are often methylated, which silences promoters. Methylated C tends to mutate to T, so CpG is rare: with 42 % G + C the expected CpG frequency is $0.21\times0.21=4.41\%$, but only about 1 % is observed, an observed-to-expected ratio near 0.23. Unmethylated CpG-rich islands remain at many promoters.

**Epigenetic inheritance.** A maintenance methyltransferase copies the methylation pattern onto the new strand after replication. If each site is kept with probability 0.999 per division, $0.999^{100}\approx90.5\%$ survive 100 divisions; a fidelity of 99.654 % halves them in 200.`,
    terms: [
      ['Nucleosome', 'About 147 bp of DNA wrapped around a histone octamer.'],
      ['Histone modification', 'A chemical mark on a histone tail, such as acetylation or methylation.'],
      ['Heterochromatin', 'Compact, mostly silent chromatin.'],
      ['DNA methylation', 'Addition of a methyl group to cytosine, mostly at CpG sites.'],
      ['Epigenetic inheritance', 'Passing on gene-activity states without changing the DNA sequence.'],
    ],
    math: [
      [r`\frac{\text{CpG}_{\text{obs}}}{\text{CpG}_{\text{exp}}}=\frac{f_{\text{CpG}}}{f_C\,f_G}`, 'Observed-to-expected CpG ratio.'],
      [r`F(n)=p^n`, 'Methylation retained after n divisions with per-division fidelity p.'],
    ],
    example: {
      title: 'Counting nucleosomes',
      q: 'How many nucleosomes does a 6.4 × 10⁹ bp genome carry at one per 200 bp?',
      a: r`$6.4\times10^9/200=3.2\times10^7$, about 32 million.`,
    },
    pitfall: ['“Epigenetic marks are permanent.”', 'Marks are copied imperfectly and can be added or removed by enzymes, so they drift and can be reset.'],
    extension: ['Higher-order folding', 'Chromatin forms loops and domains held by cohesin and CTCF, bringing enhancers near promoters within the same domain.'],
    checks: [
      { p: 'How many nucleosomes does a 6.4 × 10⁹ bp genome carry at a 200 bp repeat, in millions?', hint: 'Divide.', num: 32, tol: 0.1, why: '3.2 × 10⁷.' },
      { p: 'In a genome with 42 % G + C, what CpG frequency would random sequence give, in %? Two decimals.', hint: '0.21 × 0.21.', num: 4.41, tol: 0.01, why: '0.0441.' },
    ],
    qs: [
      nq('application', 'If observed CpG is 1 % and expected is 4.41 %, what is the observed-to-expected ratio? Two decimals.', 0.23, 0.01, r`$1/4.41\approx0.23$.`, 'DNA methylation'),
      nq('application', 'At 99.9 % maintenance fidelity per division, what percentage of methylation survives 100 divisions? One decimal.', 90.5, 0.1, r`$0.999^{100}\approx0.905$.`, 'Epigenetic inheritance'),
      nq('application', '147 bp at 0.34 nm per bp wraps 1.65 times around the histone core. What is the diameter of that superhelix, in nm? One decimal.', 9.6, 0.1, r`$147\times0.34/(1.65\pi)\approx9.6$ nm.`, 'Nucleosome'),
      mc('concept', 'Which mark is most associated with silent heterochromatin?', [
        ['Trimethylation of histone H3 lysine 9', 'Correct.'],
        ['Histone acetylation', 'Acetylation opens chromatin.'],
        ['Trimethylation of H3 lysine 4', 'It marks active promoters.'],
        ['Unmethylated CpG islands', 'They are found at active promoters.'],
      ], 'H3K9me3 recruits proteins that compact chromatin.', 'Heterochromatin'),
      mc('transfer', 'In a laboratory cell line the maintenance methyltransferase gene is knocked out, and the cells divide many times. What do you expect?', [
        ['Methylation is gradually lost and some silenced genes switch on', 'Correct.'],
        ['The DNA sequence changes at every CpG', 'Methylation is not sequence.'],
        ['All genes are silenced', 'Loss of methylation tends to activate.'],
        ['Nucleosomes disappear', 'Histones remain.'],
      ], 'Without maintenance the pattern dilutes with each division.', 'Epigenetic inheritance'),
      mc('interpretation', 'A gene is silent in one cell line and active in another, with identical DNA sequence. Its promoter is methylated only in the silent line. What does this suggest?', [
        ['Promoter methylation silences the gene epigenetically', 'Correct.'],
        ['A mutation silences it', 'The sequences are identical.'],
        ['Methylation activates genes', 'Here it goes with silence.'],
        ['The active line lacks histones', 'Histones are universal.'],
      ], 'Methylation can silence without a sequence change.', 'DNA methylation'),
    ],
  },
  {
    id: 'molb-u7-7-2',
    title: 'Post-transcriptional Regulation',
    core: r`**Two stages.** A simple model links mRNA and protein. mRNA is made at rate $k_m$ and decays at $\gamma_m$; each mRNA is translated at rate $k_p$; protein decays at $\gamma_p$. At **steady state**
$$m=\frac{k_m}{\gamma_m},\qquad p=\frac{k_p\,m}{\gamma_p}.$$
With $k_m=2$ per hour, a 6-hour mRNA half-life, 100 proteins per mRNA per hour and a 24-hour protein half-life, $m\approx17.3$ and $p\approx60\,000$.

**Regulating the message.** The **mRNA half-life** is set by elements in its untranslated regions. **MicroRNAs**, about 22 nucleotides long, guide a silencing complex to partly complementary sites in 3′ UTRs, repressing translation and speeding deadenylation. Halving an mRNA’s half-life halves its protein level at steady state.

**Translational control.** Cells can slow translation as a whole, for example by phosphorylating the initiation factor eIF2 under stress, or of single mRNAs by proteins binding their UTRs.

**Protein degradation.** Proteins are tagged with chains of **ubiquitin** and destroyed by the proteasome. A protein with a 24-hour half-life falls to 12.5 % in three days once synthesis stops; one with a short half-life responds quickly to changes in its synthesis.`,
    terms: [
      ['mRNA half-life', 'The time for half of an mRNA population to be degraded.'],
      ['MicroRNA', 'A ~22-nucleotide RNA that represses partly complementary mRNAs.'],
      ['Translational control', 'Regulation of how often an mRNA is translated.'],
      ['Protein degradation', 'Destruction of proteins, mainly by ubiquitin tagging and the proteasome.'],
      ['Steady state', 'A level at which synthesis and removal balance.'],
    ],
    math: [
      [r`m=\frac{k_m}{\gamma_m},\quad p=\frac{k_p\,m}{\gamma_p}`, 'Two-stage steady state.'],
      [r`\gamma=\frac{\ln2}{t_{1/2}}`, 'Decay rate from half-life.'],
    ],
    example: {
      title: 'Protein copies per cell',
      q: 'k_m = 2 per hour, mRNA half-life 6 h, k_p = 100 per hour, protein half-life 24 h. How many proteins at steady state?',
      a: r`$m=2\times6/\ln2\approx17.3$; $p=100\times17.3\times24/\ln2\approx59\,900$.`,
    },
    pitfall: ['“mRNA levels tell you protein levels.”', 'Translation rates and protein half-lives differ widely between genes, so mRNA and protein levels are only loosely correlated.'],
    extension: ['RNA interference', 'Fully complementary small interfering RNAs direct cleavage of their targets, a natural defence that researchers use to switch genes down.'],
    checks: [
      { p: 'With k_m = 2 per hour and a 6-hour mRNA half-life, what is the steady-state mRNA number? One decimal.', hint: 'k_m t½/ln 2.', num: 17.3, tol: 0.1, why: '12/0.693 ≈ 17.3.' },
      { p: 'With 100 proteins per mRNA per hour and a 24-hour protein half-life, how many proteins at steady state, in thousands? One decimal.', hint: 'k_p m t½/ln 2.', num: 59.9, tol: 0.1, why: '100 × 17.31 × 34.6 ≈ 59 900.' },
    ],
    qs: [
      nq('application', 'A microRNA halves the mRNA half-life to 3 h. What is the new protein level, in thousands? One decimal.', 30.0, 0.1, r`$m$ halves to 8.66, so $p\approx29\,970$.`, 'MicroRNA'),
      nq('application', 'Transcription stops. How long until the mRNA (half-life 6 h) falls to 10 %, in hours? One decimal.', 19.9, 0.1, r`$6\log_2 10\approx19.9$ h.`, 'mRNA half-life'),
      nq('application', 'Synthesis stops. What percentage of a protein with a 24-hour half-life remains after 3 days? One decimal.', 12.5, 0.1, r`$2^{-3}=0.125$.`, 'Protein degradation'),
      mc('concept', 'How do microRNAs usually act on animal mRNAs?', [
        ['They pair partly with 3′ UTR sites and repress translation and stability', 'Correct.'],
        ['They cut DNA at the gene', 'They act on RNA.'],
        ['They add the 5′ cap', 'Capping is separate.'],
        ['They code for repressor proteins', 'They are not translated.'],
      ], 'Partial pairing guides a silencing complex.', 'MicroRNA'),
      mc('transfer', 'A protein must disappear within minutes when a signal ends. Which property helps most?', [
        ['A short protein half-life', 'Correct.'],
        ['A long mRNA half-life', 'That slows the response.'],
        ['A very stable protein', 'It would linger for hours.'],
        ['More copies of the gene', 'That raises the level, not the speed.'],
      ], 'Fast removal means fast response.', 'Protein degradation'),
      mc('interpretation', 'Two genes have equal mRNA levels, but one protein is 50 times more abundant. What could explain this?', [
        ['Faster translation or a longer protein half-life for the abundant one', 'Correct.'],
        ['Different genetic codes', 'The code is shared.'],
        ['The mRNA measurement must be wrong', 'Such gaps are common.'],
        ['The abundant protein has more introns', 'Introns are removed before translation.'],
      ], 'p = k_p m/γ_p.', 'Translational control'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'molb-u8-8-1',
    title: 'PCR and Quantitative PCR',
    core: r`**Copying in cycles.** The **polymerase chain reaction** copies a stretch of DNA between two **primers**. Each cycle has three steps: denature at about 95 °C, anneal the primers at about 55–65 °C, and extend with a heat-stable polymerase at 72 °C. The mix also needs dNTPs and Mg²⁺.

**Exponential growth.** If a fraction $E$ (the **amplification efficiency**) of molecules is copied each cycle,
$$N_n=N_0(1+E)^n.$$
100 templates become $100\times1.95^{25}\approx1.8\times10^9$ copies in 25 cycles at 95 % efficiency.

**Quantitative PCR.** A fluorescent signal crosses a threshold at the **threshold cycle** $C_t$. Since $N_0(1+E)^{C_t}$ is the same at the threshold for every sample, $C_t$ falls by $\log(10)/\log(1+E)$ for each tenfold more template: 3.32 cycles at perfect efficiency. Plotting $C_t$ against $\log_{10}N_0$ for a dilution series gives a **standard curve** with slope $s$, and
$$E=10^{-1/s}-1.$$
A slope of −3.5 means $E\approx93\%$.

**Primer specificity.** A random 20-nucleotide sequence matches by chance about $6.4\times10^9/4^{20}\approx0.006$ times in a human genome (both strands), so well-designed primers are unique.`,
    terms: [
      ['Polymerase chain reaction', 'Cycles of denaturing, annealing and extension that copy DNA exponentially.'],
      ['Primer', 'A short oligonucleotide that pairs with the template and is extended.'],
      ['Amplification efficiency', 'The fraction of molecules copied per cycle.'],
      ['Threshold cycle', 'The cycle at which the signal crosses a set threshold.'],
      ['Standard curve', 'C_t against log₁₀ of the starting amount for a dilution series.'],
    ],
    math: [
      [r`N_n=N_0(1+E)^n`, 'Copies after n cycles.'],
      [r`E=10^{-1/s}-1`, 'Efficiency from the standard-curve slope s.'],
    ],
    example: {
      title: 'Efficiency from a slope',
      q: 'A standard curve has slope −3.5. What is the efficiency?',
      a: r`$10^{1/3.5}-1\approx0.931$, so 93.1 %.`,
    },
    pitfall: ['“PCR doubles DNA forever.”', 'Primers, dNTPs and polymerase run short, so amplification slows and plateaus; quantification uses the exponential phase.'],
    extension: ['Reverse transcription', 'RT-PCR first copies RNA into DNA with reverse transcriptase, so qPCR can measure mRNA levels.'],
    checks: [
      { p: 'How many copies do 100 templates give after 25 cycles at 95 % efficiency, in billions? Two decimals.', hint: '100 × 1.95²⁵.', num: 1.78, tol: 0.01, why: '≈ 1.78 × 10⁹.' },
      { p: 'At perfect efficiency, by how many cycles does C_t fall for each tenfold more template? Two decimals.', hint: 'log 10/log 2.', num: 3.32, tol: 0.01, why: '1/log₁₀ 2 ≈ 3.32.' },
    ],
    qs: [
      nq('application', 'A standard curve has slope −3.5. What is the efficiency, in %? One decimal.', 93.1, 0.1, r`$10^{1/3.5}-1\approx0.931$.`, 'Standard curve'),
      nq('application', 'At perfect efficiency, how many cycles separate the C_t values of two samples with an eightfold difference in template?', 3, 0.01, r`$\log_2 8=3$.`, 'Threshold cycle'),
      nq('application', 'How many chance matches of a 20-nt primer do you expect in 6.4 × 10⁹ bp of random sequence (both strands counted in that total)? Four decimals.', 0.0058, 0.0001, r`$6.4\times10^9/4^{20}\approx0.0058$.`, 'Primer'),
      mc('concept', 'Why must the polymerase used in PCR be heat-stable?', [
        ['Each cycle heats the mix to about 95 °C to separate the strands', 'Correct.'],
        ['It must work in the cold', 'It works at 72 °C.'],
        ['It must make RNA', 'It makes DNA.'],
        ['Heat makes it more accurate', 'Stability, not accuracy, is the point.'],
      ], 'Denaturation would destroy an ordinary polymerase.', 'Polymerase chain reaction'),
      mc('transfer', 'A sample’s C_t is 3.3 cycles later than another’s, with near-perfect efficiency. What do you conclude?', [
        ['It started with about one tenth as much template', 'Correct.'],
        ['It started with 3.3 times as much', 'A later C_t means less template.'],
        ['It started with ten times as much', 'That would be earlier.'],
        ['The two are equal', '3.3 cycles is a tenfold difference.'],
      ], 'Each cycle doubles, so 3.32 cycles is tenfold.', 'Threshold cycle'),
      mc('interpretation', 'A dilution series gives a standard curve with slope −4.2. What does this suggest?', [
        ['Efficiency well below 100 %, about 73 %', 'Correct.'],
        ['Efficiency above 100 %', 'That would need a slope shallower than −3.32.'],
        ['Perfect efficiency', 'That gives −3.32.'],
        ['No amplification at all', 'C_t still changes with template.'],
      ], 'E = 10^(1/4.2) − 1 ≈ 0.73.', 'Amplification efficiency'),
    ],
  },
  {
    id: 'molb-u8-8-2',
    title: 'Gels, Restriction Maps and Sequencing',
    core: r`**Cutting.** **Restriction enzymes** cut DNA at short, usually palindromic sites. A 4-base site occurs once every $4^4=256$ bp of random sequence, a 6-base site once every 4096 bp, so a 48 502 bp phage λ genome is expected to have about 11.8 sites for a 6-cutter.

**Gel electrophoresis.** DNA is negatively charged, so it moves towards the positive electrode through an agarose gel; smaller fragments move farther. Over a useful range the distance moved is close to linear in $\log_{10}$ of the size, so a **ladder** of known sizes calibrates the gel: if 1000 bp runs 30 mm and 10 000 bp runs 10 mm, a band at 22 mm is $10^{3+(30-22)/20}\approx2510$ bp.

**Sequencing.** **Sanger sequencing** reads one fragment at a time by chain termination with labelled dideoxynucleotides. Modern short-read methods read millions of fragments at once, and the reads are assembled or mapped.

**Coverage.** With $N$ reads of length $L$ on a genome of size $G$, the mean **sequencing coverage** is $c=NL/G$. If reads fall at random, the number covering a base is Poisson, and the **Lander–Waterman** model gives the fraction of bases not covered as $e^{-c}$: 0.034 % at 8×. Reaching 30× on 4.6 Mb with 150 bp reads takes 920 000 reads; at 5× about 31 000 bases are still missed.`,
    terms: [
      ['Restriction enzyme', 'An enzyme that cuts DNA at a specific short sequence.'],
      ['Gel electrophoresis', 'Separation of charged molecules by size as they move through a gel.'],
      ['Sanger sequencing', 'Sequencing by chain termination with dideoxynucleotides.'],
      ['Sequencing coverage', 'The mean number of reads covering each base, c = NL/G.'],
      ['Lander–Waterman', 'The model of random reads in which a fraction e⁻ᶜ of bases is uncovered.'],
    ],
    math: [
      [r`c=\frac{NL}{G},\qquad P(\text{uncovered})=e^{-c}`, 'Coverage and the uncovered fraction.'],
      [r`\log_{10}(\text{size})=a-b\,d`, 'Gel calibration: log size falls linearly with distance d.'],
    ],
    example: {
      title: 'How many reads?',
      q: 'How many 150 bp reads give 30× coverage of a 4.6 Mb genome?',
      a: r`$30\times4.6\times10^6/150=920\,000$ reads.`,
    },
    pitfall: ['“30× coverage means every base is read 30 times.”', 'Coverage is an average; random placement leaves some bases with far fewer reads and a few with none.'],
    extension: ['Long reads', 'Long-read methods read tens of thousands of bases at once, spanning repeats that short reads cannot place.'],
    checks: [
      { p: 'How many sites for a 6-base cutter do you expect in 48 502 bp of random sequence? One decimal.', hint: '48 502/4096.', num: 11.8, tol: 0.1, why: '≈ 11.84.' },
      { p: 'On a gel where 1000 bp runs 30 mm and 10 000 bp runs 10 mm, how large is a band at 22 mm, in bp? Nearest ten.', hint: 'log size = 3 + (30 − 22)/20.', num: 2512, tol: 10, why: '10³·⁴ ≈ 2512 bp.' },
    ],
    qs: [
      nq('application', 'At 8× coverage, what fraction of bases is uncovered, in %? Three decimals.', 0.034, 0.001, r`$e^{-8}\approx0.000335$.`, 'Lander–Waterman'),
      nq('application', 'How many 150 bp reads give 30× coverage of a 4.6 Mb genome, in thousands?', 920, 1, r`$30\times4.6\times10^6/150=920\,000$.`, 'Sequencing coverage'),
      nq('application', 'At 5× coverage of 4.6 Mb, how many bases are expected to be uncovered, in thousands? One decimal.', 31.0, 0.1, r`$4.6\times10^6\times e^{-5}\approx31\,000$.`, 'Lander–Waterman'),
      mc('concept', 'Why do DNA fragments move towards the positive electrode?', [
        ['Their phosphate backbone is negatively charged', 'Correct.'],
        ['They are positively charged', 'DNA is negative.'],
        ['Small ones are pushed by large ones', 'Each moves by its own charge.'],
        ['The gel pulls them by size', 'The gel sieves; the field drives.'],
      ], 'Charge per length is nearly constant, so size decides speed.', 'Gel electrophoresis'),
      mc('transfer', 'You need a restriction enzyme that cuts a 5 kb plasmid only once or not at all. Which is likely better?', [
        ['An enzyme with an 8-base site', 'Correct.'],
        ['An enzyme with a 4-base site', 'It cuts about every 256 bp.'],
        ['Any enzyme cuts once', 'Frequency depends on site length.'],
        ['DNA ligase', 'Ligase joins, not cuts.'],
      ], 'Longer sites are rarer: about one per 65 536 bp for 8 bases.', 'Restriction enzyme'),
      mc('interpretation', 'Doubling the number of reads from 4× to 8× coverage cuts the uncovered fraction from about 1.8 % to 0.03 %. Why such a large drop?', [
        ['The uncovered fraction falls exponentially, as e⁻ᶜ', 'Correct.'],
        ['It halves with each doubling', 'It falls much faster.'],
        ['The genome got smaller', 'G is unchanged.'],
        ['Reads got longer', 'Only the number changed.'],
      ], 'Each extra unit of coverage multiplies the gap fraction by e⁻¹.', 'Lander–Waterman'),
    ],
  },
  {
    id: 'molb-u7-7-3',
    title: 'Cancer and Gene Regulation',
    core: r`**Regulation gone wrong.** Most of what the last two units described can fail, and when it does the result is a cell expressing the wrong genes at the wrong level. Three routes matter here, and all three are quantitative.

**Epigenetic silencing.** A tumour suppressor is often switched off not by mutation but by **promoter hypermethylation**: a CpG island over its promoter is methylated, chromatin closes, and transcription falls. The silencing is heritable only as well as maintenance methylation is faithful. At 95 % fidelity per division, after 50 divisions $0.95^{50}\approx7.7\,\%$ of the silencing is left, which is why the methylation machinery itself is usually upregulated in a tumour rather than left to decay.

**Amplification and stabilisation.** The steady-state level of an mRNA is $M=k_m/\gamma$, so it rises in proportion to the transcription rate and to the half-life. **Gene amplification** to 30 copies multiplies $k_m$ by 30; a change that lengthens the half-life from 2 to 6 hours multiplies the level by 3 again. The two together give a 90-fold rise without any change to the protein-coding sequence at all.

**Rewiring by translocation.** A **fusion gene** puts the coding part of one gene under the promoter and enhancers of another. Nothing is amplified and nothing is methylated; the gene is simply read in a cell type, and at a rate, that it should never have seen.

**Two alleles, counted.** If each allele of a suppressor is silenced independently with probability 0.004 per cell, a tissue of $10^8$ cells holds $0.004^2\times10^8=1600$ cells with both gone. Rare events become common when the population is large enough, which is the arithmetic behind the age dependence of cancer.

This is molecular biology rather than oncology: the subject here is how regulation fails, not how any individual is diagnosed or treated, which is a matter for a clinician.`,
    terms: [
      ['Promoter hypermethylation', 'Methylation of a CpG island over a promoter, which closes chromatin and silences the gene.'],
      ['Epigenetic silencing', 'Heritable loss of expression with no change to the DNA sequence.'],
      ['Gene amplification', 'An increase in the copy number of a gene, which raises its transcription rate in proportion.'],
      ['Fusion gene', 'A gene created by translocation, whose coding part is driven by another gene’s promoter.'],
      ['Oncogenic microRNA', 'A microRNA whose overexpression lowers a tumour suppressor’s message.'],
    ],
    math: [
      [r`M=\frac{k_m}{\gamma}=\frac{k_m\,t_{1/2}}{\ln 2}`, 'Steady-state mRNA from the transcription rate and half-life.'],
      [r`f^{n}`, 'Silencing left after n divisions at maintenance fidelity f.'],
    ],
    example: {
      title: 'Silencing decays',
      q: 'Maintenance methylation is 95 % faithful. How much silencing is left after 50 divisions?',
      a: r`$0.95^{50}\approx7.7\,\%$.`,
    },
    pitfall: ['“A silenced gene stays silenced for ever.”', 'Only if maintenance keeps up: at 95 % fidelity most of the mark is gone within 50 divisions.'],
    extension: ['Why silencing is reversible in principle', 'Because no base is changed, a demethylating agent can restore expression of a hypermethylated gene in culture, which is not true of a deleted one.'],
    checks: [
      { p: 'A CpG island of 1500 bp has a CpG every 15 bp. How many CpG sites is that?', hint: 'Divide.', num: 100, tol: 0.5, why: '1500/15 = 100 sites.' },
      { p: 'Methylation cuts transcription from 2 to 0.1 per hour. With a 6-hour mRNA half-life, what is the new steady-state mRNA? Two decimals.', hint: 'M = k·t½/ln2.', num: 0.87, tol: 0.01, why: '0.1 × 6/ln2 = 0.87 copies.' },
    ],
    qs: [
      nq('application', 'Maintenance methylation is 95 % faithful per division. What percentage of the silencing is left after 50 divisions? Two decimals.', 7.69, 0.05, r`$0.95^{50}=0.0769$.`, 'Epigenetic silencing'),
      nq('application', 'A gene is amplified 30-fold and its mRNA half-life rises from 2 to 6 hours. By what factor does the steady-state mRNA rise?', 90, 0.5, r`$30\times3=90$.`, 'Gene amplification'),
      nq('application', 'Each allele is silenced independently with probability 0.004 per cell. How many of 10⁸ cells have both silenced?', 1600, 5, r`$0.004^2\times10^8=1600$.`, 'Promoter hypermethylation'),
      mc('concept', 'Why can a tumour suppressor be switched off without any change to its DNA sequence?', [
        ['Methylation of its promoter closes the chromatin and stops transcription', 'Correct.'],
        ['The gene is deleted', 'That is a change to the sequence.'],
        ['Its mRNA is never made in any cell', 'It is made in a normal cell.'],
        ['Its protein is always unstable', 'Stability is not what silencing changes.'],
      ], 'Silencing is a mark on the chromatin, not an edit to the gene.', 'Epigenetic silencing'),
      mc('transfer', 'A translocation leaves a gene’s coding sequence untouched but puts it behind another gene’s enhancer. What is the expected effect?', [
        ['It is transcribed in the wrong cells and at the wrong rate', 'Correct.'],
        ['Its protein sequence changes', 'The coding part is untouched.'],
        ['Its mRNA half-life falls', 'Not by this change alone.'],
        ['Nothing, because the gene is intact', 'Where and how much a gene is read is what regulation is.'],
      ], 'A fusion gene changes the control region, not the product.', 'Fusion gene'),
      mc('interpretation', 'A 30-fold amplification and a threefold longer half-life together give a 90-fold rise. What does that show about where regulation can go wrong?', [
        ['Production and removal both set the level, so a change in either is enough', 'Correct.'],
        ['Only transcription rate matters', 'The half-life multiplied the effect by three.'],
        ['Amplification is the only route', 'Stabilisation did a third of the work.'],
        ['The two effects cancel', 'They multiply.'],
      ], 'M = k/γ has two factors, and a tumour can change either.', 'Gene amplification'),
    ],
  },
];
