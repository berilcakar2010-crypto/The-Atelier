import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Developmental Biology Units 1–3: fertilisation and early development,
 * axis formation, and morphogens and patterning.
 */
export const devA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'dev-u1-1-1',
    title: 'Fertilisation and Egg Activation',
    core: r`**Two very unequal cells.** **Fertilisation** joins a large, stocked egg with a small, stripped-down sperm. A sea-urchin egg about 120 μm across meets a sperm head about 3 μm across, so the egg's volume is $(120/3)^3=64\,000$ times larger. Almost everything the early embryo uses comes from the egg.

**Getting in.** The sperm binds species-specific receptors in the egg's jelly coat and vitelline layer, releases its acrosomal enzymes and fuses with the egg membrane.

**Two blocks to polyspermy.** More than one sperm would give an unworkable set of chromosomes, so **polyspermy** must be prevented twice.
- The *fast block* is electrical: within seconds the membrane potential jumps from about −70 mV to about +20 mV, and sperm can no longer fuse.
- The *slow block* is mechanical. A **calcium wave** sweeps across the egg from the point of entry, raising free Ca²⁺ from about 0.1 μM to about 1.2 μM, a twelvefold rise. At about 10 μm/s the wave crosses a 120 μm egg in 12 s. It triggers the cortical granules to empty, lifting the vitelline layer into a hard fertilisation envelope about 3 μm clear of a 60 μm radius, which raises the enclosed volume by $((63/60)^3-1)\approx16\,\%$.

**Activation.** The same calcium rise restarts the cell cycle, raises protein synthesis and sets the egg going. An egg can be activated artificially by a calcium pulse alone: the sperm's genome is needed for the embryo, but not to start it.

**Counting failures.** If on average $\lambda$ extra sperm reach the membrane before the slow block closes, the share of polyspermic eggs follows a Poisson law, $1-e^{-\lambda}$: for $\lambda=0.2$, about 18 %.`,
    terms: [
      ['Fertilisation', 'The fusion of a sperm and an egg to form a zygote.'],
      ['Polyspermy', 'Fertilisation by more than one sperm, which the egg blocks twice.'],
      ['Calcium wave', 'The rise in free Ca²⁺ that sweeps across the egg and activates it.'],
      ['Cortical granule', 'A vesicle just under the egg membrane whose contents lift the fertilisation envelope.'],
      ['Egg activation', 'The restart of the cell cycle and of protein synthesis after fertilisation.'],
    ],
    math: [
      [r`\frac{V_{\text{egg}}}{V_{\text{sperm}}}=\left(\frac{d_{\text{egg}}}{d_{\text{sperm}}}\right)^3`, 'Volumes scale as the cube of the diameter.'],
      [r`P(\text{polyspermy})=1-e^{-\lambda}`, 'Poisson chance of at least one extra sperm.'],
    ],
    example: {
      title: 'Crossing the egg',
      q: 'A calcium wave travels at 10 μm/s across a 120 μm egg. How long does it take?',
      a: r`$120/10=12$ s.`,
    },
    pitfall: ['“The fast block is enough on its own.”', 'The electrical block decays within a minute; the fertilisation envelope is what makes the block permanent.'],
    extension: ['Parthenogenesis', 'In some animals a calcium pulse alone starts development, and the embryo proceeds with only the maternal genome.'],
    checks: [
      { p: 'A sea-urchin egg is 120 μm across and a sperm head 3 μm. How many times larger is the egg by volume?', hint: 'Cube the ratio of diameters.', num: 64000, tol: 1, why: '40³ = 64 000.' },
      { p: 'A calcium wave at 10 μm/s crosses a 120 μm egg. How long does it take, in seconds?', hint: 'Distance over speed.', num: 12, tol: 0.05, why: '120/10 = 12 s.' },
    ],
    qs: [
      nq('application', 'Free calcium rises from 0.1 μM to 1.2 μM. By what factor?', 12, 0.05, r`$1.2/0.1=12$.`, 'Calcium wave'),
      nq('application', 'On average 0.2 extra sperm reach the membrane before the slow block. What percentage of eggs become polyspermic? One decimal.', 18.1, 0.1, r`$1-e^{-0.2}\approx0.181$.`, 'Polyspermy'),
      nq('application', 'The envelope lifts 3 μm clear of a 60 μm radius. By what percentage does the enclosed volume grow? One decimal.', 15.8, 0.1, r`$(63/60)^3-1\approx0.158$.`, 'Cortical granule'),
      mc('concept', 'Why does the egg need two blocks to polyspermy rather than one?', [
        ['The electrical block is fast but temporary; the envelope is slow but permanent', 'Correct.'],
        ['One block only works for one species', 'Both are species-independent once fusion has happened.'],
        ['The second block removes the extra chromosomes', 'It stops extra sperm entering, not chromosomes already inside.'],
        ['The first block is for the sperm and the second for the egg', 'Both act on the egg surface.'],
      ], 'The two blocks cover different timescales.', 'Polyspermy'),
      mc('transfer', 'An egg is injected with a calcium chelator before fertilisation. What do you expect?', [
        ['No cortical reaction and no restart of the cell cycle', 'Correct.'],
        ['Faster development', 'Calcium is what starts it.'],
        ['A normal embryo', 'Activation depends on the calcium rise.'],
        ['Only the fast block fails', 'The fast block is electrical, not calcium-dependent.'],
      ], 'The calcium wave carries the activation signal.', 'Egg activation'),
      mc('interpretation', 'An egg activated by a calcium pulse alone begins to cleave. What does this show?', [
        ['The sperm triggers development but does not have to supply the signal itself', 'Correct.'],
        ['The sperm is unnecessary for a normal embryo', 'Its genome is still needed.'],
        ['Calcium replaces the sperm genome', 'It replaces the trigger, not the chromosomes.'],
        ['Fertilisation is purely electrical', 'The cortical reaction is chemical.'],
      ], 'Activation and the contribution of the paternal genome are separable.', 'Egg activation'),
    ],
  },
  {
    id: 'dev-u1-1-2',
    title: 'Cleavage and Gastrulation',
    core: r`**Dividing without growing.** **Cleavage** is a run of rapid divisions that cuts the egg into smaller and smaller cells without any growth, so the embryo's total volume stays the same. After $n$ cleavages there are $2^n$ cells: 12 cleavages give 4096. Each cell's volume is $2^{-n}$ of the egg's, so its diameter is $2^{-n/3}$ of the egg's: after ten cleavages a 120 μm egg has cells about $120/2^{10/3}\approx11.9$ μm across. Because surface area falls more slowly than volume, the total surface area grows by $2^{n/3}$, about tenfold over those ten cleavages. That rising surface-to-volume ratio is one reason the embryo can keep dividing so fast.

**Fast cycles.** Cleavage cycles skip the gap phases and run on maternal stores: in *Xenopus* about 30 minutes each, so 1024 cells take about 300 minutes. In *Drosophila* the first 13 divisions are nuclear only, giving 8192 nuclei in one shared cytoplasm before membranes form.

**Patterns.** How much yolk the egg holds sets the pattern: little yolk gives complete, nearly equal divisions; a lot gives divisions confined to a cap of cytoplasm on top of the yolk.

**Gastrulation.** **Gastrulation** rearranges the ball of cells into layers, using a small set of movements: invagination, involution, ingression, epiboly and convergent extension. It makes the three germ layers, ectoderm, mesoderm and endoderm, and it is the first time cells travel far from where they were made.`,
    terms: [
      ['Cleavage', 'Rapid division of the zygote into smaller cells with no overall growth.'],
      ['Blastula', 'The hollow ball of cells that cleavage produces.'],
      ['Gastrulation', 'The rearrangement of the blastula into germ layers by coordinated cell movements.'],
      ['Germ layer', 'One of ectoderm, mesoderm and endoderm, the three sheets gastrulation makes.'],
      ['Convergent extension', 'Cells intercalating so that a sheet narrows in one direction and lengthens in another.'],
    ],
    math: [
      [r`N=2^n,\quad d_n=d_0 2^{-n/3}`, 'Cell number and cell diameter after n cleavages.'],
      [r`\frac{A_n}{A_0}=2^{n/3}`, 'Total surface area after n cleavages.'],
    ],
    example: {
      title: 'How small do the cells get?',
      q: 'A 120 μm egg goes through ten cleavages. How large is each cell?',
      a: r`$120\times2^{-10/3}\approx11.9$ μm.`,
    },
    pitfall: ['“The embryo grows during cleavage.”', 'Cleavage divides a fixed volume; growth only begins once the embryo can feed.'],
    extension: ['The midblastula transition', 'After a set number of cleavages the ratio of DNA to cytoplasm reaches a threshold, the embryo’s own genes switch on and the cycles slow down and gain gap phases.'],
    checks: [
      { p: 'How many cells are there after 12 cleavages?', hint: '2ⁿ.', num: 4096, tol: 0, why: '2¹² = 4096.' },
      { p: 'A 120 μm egg goes through ten cleavages. How large is each cell, in μm? One decimal.', hint: 'Diameter falls as 2^(−n/3).', num: 11.9, tol: 0.05, why: '120/2^3.333 ≈ 11.91 μm.' },
    ],
    qs: [
      nq('application', 'By what factor does the total surface area grow over those ten cleavages? Two decimals.', 10.08, 0.02, r`$2^{10/3}\approx10.08$.`, 'Cleavage'),
      nq('application', 'Cleavage cycles take 30 minutes. How many minutes does it take to reach 1024 cells?', 300, 1, r`$1024=2^{10}$, so $10\times30=300$ min.`, 'Cleavage'),
      nq('application', 'How many nuclei does a Drosophila embryo hold after 13 syncytial divisions?', 8192, 0, r`$2^{13}=8192$.`, 'Blastula'),
      mc('concept', 'Why does cleavage raise the surface-to-volume ratio of the embryo’s cells?', [
        ['Volume falls as the cube of the diameter but surface area only as the square', 'Correct.'],
        ['The embryo grows while dividing', 'Its volume is fixed.'],
        ['Cells become flatter', 'They stay roughly spherical.'],
        ['New membrane is made from yolk', 'The ratio follows from geometry.'],
      ], 'Halving a volume shrinks the diameter by only 2^(1/3).', 'Cleavage'),
      mc('transfer', 'An embryo is treated so that cells can divide but cannot intercalate between their neighbours. Which movement fails first?', [
        ['Convergent extension', 'Correct.'],
        ['Invagination of a sheet', 'That is driven by apical constriction.'],
        ['Cleavage', 'Division is unaffected.'],
        ['Envelope elevation', 'That happens at fertilisation.'],
      ], 'Convergent extension is intercalation by definition.', 'Convergent extension'),
      mc('interpretation', 'A yolk-rich egg cleaves only in a small cap at one pole. What does that show?', [
        ['Yolk blocks the cleavage furrow, so division is confined to the yolk-free cytoplasm', 'Correct.'],
        ['Yolk-rich eggs divide faster', 'They divide incompletely, not faster.'],
        ['The yolk is a separate cell', 'It is stored material.'],
        ['Those embryos skip gastrulation', 'They gastrulate differently, but they do.'],
      ], 'The cleavage pattern follows the distribution of yolk.', 'Cleavage'),
    ],
  },
  {
    id: 'dev-u1-1-3',
    title: 'Assisted Reproduction and Fertility',
    core: r`**The fertile window.** A human oocyte survives about 24 hours after ovulation, and sperm survive up to about five days in the reproductive tract. Conception is therefore possible over a window of about six days ending on the day of ovulation, which in a textbook 28-day cycle is day 14. Everything outside that window is infertile however often intercourse occurs, which is why timing dominates natural conception rates.

**Long odds for one sperm.** An ejaculate of 3 mL at 60 million sperm per mL holds 180 million sperm. Only a few hundred reach the oocyte: 200 of 180 million is $1.1\times10^{-6}$, about one in a million. Most are lost to the vagina, the cervical mucus and the wrong oviduct.

**In vitro fertilisation.** IVF works around several of these losses at once. Ovaries are stimulated to mature many oocytes rather than one; fertilisation happens in a dish, so the journey is skipped; and embryos are grown to the blastocyst stage before transfer. The numbers compound: from 10 oocytes retrieved, 70 % fertilising and half of those reaching blastocyst, $10\times0.7\times0.5=3.5$ blastocysts are expected.

**Reading the success rates.** A single transfer with a 30 % chance of a live birth gives a cumulative chance over three cycles of $1-0.7^3\approx66\,\%$, which is why clinics quote cumulative rather than per-cycle rates. Transferring two embryos raises the chance that at least one implants, but if each implants independently with probability 0.35 then both do $0.35^2\approx12\,\%$ of the time, and a twin pregnancy carries higher risks for both the pregnant person and the babies. That trade-off is why single-embryo transfer is now the usual advice.`,
    terms: [
      ['Fertile window', 'The roughly six-day period ending at ovulation during which conception is possible.'],
      ['Ovulation', 'The release of a mature oocyte from the ovary, around day 14 of a 28-day cycle.'],
      ['In vitro fertilisation', 'Fertilising retrieved oocytes in culture and transferring the resulting embryo.'],
      ['Blastocyst transfer', 'Growing embryos to the blastocyst stage before transferring them.'],
      ['Cumulative live birth rate', 'The chance of a live birth over several treatment cycles rather than one.'],
    ],
    math: [
      [r`P(\text{at least one of }n)=1-(1-p)^n`, 'Cumulative success over n independent cycles.'],
      [r`P(\text{both implant})=p^2`, 'Twin risk when two embryos are transferred.'],
    ],
    example: {
      title: 'Three cycles',
      q: 'Each IVF cycle gives a 30 % chance of a live birth. What is the chance over three?',
      a: r`$1-0.7^3\approx65.7\,\%$.`,
    },
    pitfall: ['“A 30 % success rate means three cycles are certain to work.”', 'Independent cycles multiply their failure rates: three give about 66 %, not 90 %.'],
    extension: ['Preimplantation testing', 'A few cells can be biopsied from a blastocyst and sequenced before transfer, which is how embryos are screened for chromosome number or for a known familial variant.'],
    checks: [
      { p: 'An oocyte survives 24 hours and sperm up to five days. How many days long is the fertile window?', hint: 'Five days of sperm survival plus the day of ovulation.', num: 6, tol: 0.05, why: '5 + 1 = 6 days ending at ovulation.' },
      { p: '3 mL at 60 million sperm per mL, of which 200 reach the oocyte. What share is that, in units of 10⁻⁶? Two decimals.', hint: 'Divide, then scale.', num: 1.11, tol: 0.01, why: '200/1.8 × 10⁸ ≈ 1.11 × 10⁻⁶.' },
    ],
    qs: [
      nq('application', 'From 10 oocytes, 70 % fertilise and half of those reach blastocyst. How many blastocysts are expected? One decimal.', 3.5, 0.05, r`$10\times0.7\times0.5=3.5$.`, 'Blastocyst transfer'),
      nq('application', 'Each cycle has a 30 % chance of a live birth. What is the cumulative chance over three cycles, in %? One decimal.', 65.7, 0.1, r`$1-0.7^3=0.657$.`, 'Cumulative live birth rate'),
      nq('application', 'Two embryos are transferred and each implants independently with probability 0.35. What percentage of transfers give twins? Two decimals.', 12.25, 0.01, r`$0.35^2=0.1225$.`, 'In vitro fertilisation'),
      mc('concept', 'Why is the fertile window longer than the life of the oocyte?', [
        ['Sperm can wait in the reproductive tract for several days before ovulation', 'Correct.'],
        ['The oocyte survives for five days', 'It survives about one.'],
        ['Ovulation lasts six days', 'It is a single release.'],
        ['Fertilisation can happen before ovulation', 'The oocyte must be present; the sperm arrive early.'],
      ], 'Sperm survival, not oocyte survival, sets the start of the window.', 'Fertile window'),
      mc('transfer', 'A clinic reports a 30 % live birth rate per transfer and a 66 % rate over three. Which is the fairer figure for someone deciding whether to start treatment?', [
        ['The cumulative rate, because treatment is usually planned as several cycles', 'Correct.'],
        ['The per-transfer rate, because it is smaller', 'Smaller is not fairer.'],
        ['Neither; rates cannot be compared', 'They answer different questions.'],
        ['The sum of the three, 90 %', 'Probabilities of this kind do not add.'],
      ], 'The question is what a course of treatment achieves.', 'Cumulative live birth rate'),
      mc('interpretation', 'Transferring two embryos raises the live birth rate per transfer but also gives twins 12 % of the time. What does that imply for practice?', [
        ['Single-embryo transfer trades a little success per cycle for a much lower twin risk', 'Correct.'],
        ['Two embryos are always better', 'Twin pregnancies carry higher risks.'],
        ['Twins are not a medical concern', 'They raise risks for pregnant person and babies.'],
        ['The embryos must be identical', 'They implant independently.'],
      ], 'The comparison is success per cycle against the risks of a twin pregnancy.', 'In vitro fertilisation'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'dev-u2-2-1',
    title: 'Maternal Determinants and Cortical Rotation',
    core: r`**The mother sets the stage.** Before the embryo's own genes switch on, development runs on **maternal determinants**: mRNAs and proteins the mother placed in the egg, unevenly. Where a cell ends up in that landscape helps decide what it becomes.

**Cortical rotation.** In an amphibian egg about 1.2 mm across, the outer cortex rotates about 30° relative to the inner cytoplasm in the first cell cycle, roughly 40 minutes, so the rotation rate is $30/40=0.75$ degrees per minute. On a 600 μm radius, 30° is an arc of $600\times30\pi/180\approx314$ μm, covered in 40 minutes: about 7.9 μm per minute. Parallel microtubules in the vegetal cortex drive it, and motor proteins move vesicles along them at speeds of order 0.5 μm/s, which would cover 314 μm in about 10 minutes.

**What rotation does.** Rotation carries dorsal determinants to one side, where they stabilise β-catenin. Nuclear β-catenin ends up several times higher on that side: if 80 % of it sits in the dorsal half and 20 % in the ventral half, the ratio is 4. That side becomes the dorsal lip of the blastopore, and the organizer.

**Evidence.** Tipping the egg so gravity rotates the cortex sets the dorsal side where the experimenter chose; blocking the microtubules with cold or pressure gives an embryo with no dorsal structures at all. The axis is not in the sperm or in the nucleus but in the geometry of the egg's cytoplasm.`,
    terms: [
      ['Maternal determinant', 'An mRNA or protein placed in the egg by the mother that directs early development.'],
      ['Cortical rotation', 'The rotation of the egg cortex relative to the inner cytoplasm after fertilisation.'],
      ['Dorsal determinant', 'A maternal factor carried by rotation to the future dorsal side.'],
      ['Beta-catenin', 'The protein stabilised on the dorsal side, where it switches on organizer genes.'],
      ['Sperm entry point', 'Where the sperm enters, which usually sets the direction of rotation.'],
    ],
    math: [
      [r`s=R\theta`, 'Arc length for a rotation through θ radians at radius R.'],
      [r`\text{rate}=\frac{\theta}{t}`, 'Angular rate of rotation.'],
    ],
    example: {
      title: 'How far does the cortex travel?',
      q: 'The cortex of an egg of radius 600 μm rotates 30°. How far does a point on it move?',
      a: r`$600\times0.5236\approx314$ μm.`,
    },
    pitfall: ['“The sperm carries the dorsal determinant in.”', 'The sperm sets the direction of rotation; the determinants were already in the egg.'],
    extension: ['Determinants in other animals', 'In *Drosophila* the mother localises bicoid mRNA at the anterior and oskar at the posterior, fixing the head-to-tail axis before fertilisation.'],
    checks: [
      { p: 'How far does a point on the cortex of a 600 μm-radius egg move when it rotates 30°, in μm?', hint: 's = Rθ, with θ in radians.', num: 314, tol: 1, why: '600 × π/6 ≈ 314 μm.' },
      { p: 'The rotation takes 40 minutes. What is the rate, in degrees per minute? Two decimals.', hint: 'Divide.', num: 0.75, tol: 0.005, why: '30/40 = 0.75.' },
    ],
    qs: [
      nq('application', 'What is the speed of a point on the cortex, in μm per minute? One decimal.', 7.9, 0.1, r`$314/40\approx7.9$.`, 'Cortical rotation'),
      nq('application', 'If 80 % of nuclear β-catenin is dorsal and 20 % ventral, what is the dorsal-to-ventral ratio?', 4, 0.05, r`$80/20=4$.`, 'Beta-catenin'),
      nq('application', 'A motor protein moves at 0.5 μm/s. How many minutes does it take to cover 314 μm? One decimal.', 10.5, 0.1, r`$314/0.5=628$ s $\approx10.5$ min.`, 'Dorsal determinant'),
      mc('concept', 'Why is cortical rotation described as setting the axis rather than making it?', [
        ['It moves determinants the mother already placed in the egg', 'Correct.'],
        ['It creates new determinants', 'They were there before.'],
        ['It changes the genome', 'No genetic change is involved.'],
        ['It has no effect on the axis', 'Blocking it removes dorsal structures.'],
      ], 'Rotation redistributes what the egg already had.', 'Maternal determinant'),
      mc('transfer', 'An egg is held on ice so its microtubules do not form. What do you expect?', [
        ['An embryo with no dorsal structures', 'Correct.'],
        ['Two dorsal sides', 'Nothing drives rotation at all.'],
        ['A normal embryo', 'Rotation is microtubule-driven.'],
        ['No cleavage', 'Cleavage uses a separate spindle.'],
      ], 'No rotation means no dorsal determinants where they are needed.', 'Cortical rotation'),
      mc('interpretation', 'Tipping an egg so that gravity rotates its cortex puts the dorsal side where the experimenter chose. What follows?', [
        ['The axis depends on the displacement, not on the sperm’s identity', 'Correct.'],
        ['Gravity is the normal cue', 'Normally microtubules do it.'],
        ['The sperm sets the dorsal side directly', 'Here no sperm was involved in the choice.'],
        ['Determinants are made during rotation', 'They are moved, not made.'],
      ], 'Any way of moving the cortex sets the axis.', 'Sperm entry point'),
    ],
  },
  {
    id: 'dev-u2-2-2',
    title: 'The Organizer and Induction',
    core: r`**A small piece with large effects.** Spemann and Mangold grafted the dorsal lip of one newt gastrula into the opposite side of another and got a second, nearly complete embryo, most of it built from the *host's* cells. The graft is the **organizer**; what it does to its neighbours is **induction**. A graft of about 60 cells into a 10 000-cell gastrula is only 0.6 % of the embryo, and most of the second axis is host tissue.

**How it works: taking a signal away.** The organizer works largely by secreting inhibitors. The ectoderm is told by BMP to become skin; organizer proteins such as Noggin and Chordin bind BMP and keep it from its receptor, and the ectoderm then becomes neural tissue by default. For one-to-one binding with dissociation constant $K_d$, the free share of BMP is
$$\frac{[\text{BMP}]_{\text{free}}}{[\text{BMP}]_{\text{total}}}=\frac{1}{1+[\text{Noggin}]/K_d}.$$
With $K_d=1$ nM and 3 nM Noggin, a quarter of the BMP is still free; leaving only 10 % free needs 9 nM.

**Competence.** A signal only works on tissue ready to answer it: that readiness is **competence**, and it is limited in time. Ectoderm grafted early becomes whatever its new neighbours are; the same tissue grafted later keeps its old fate.

**Reading an experiment.** Induction is scored as a rate. If 17 of 25 grafts give a second axis, the rate is 68 %; the chance that five independent grafts all work is $0.68^5\approx14.5\,\%$.`,
    terms: [
      ['Organizer', 'The dorsal lip of the blastopore, which induces a second axis when grafted.'],
      ['Induction', 'One tissue changing the fate of another through a signal.'],
      ['Competence', 'The limited window in which a tissue can respond to a signal.'],
      ['BMP antagonist', 'A secreted protein such as Noggin or Chordin that binds BMP away from its receptor.'],
      ['Default model', 'The idea that ectoderm becomes neural unless BMP tells it otherwise.'],
    ],
    math: [
      [r`f_{\text{free}}=\frac{1}{1+[I]/K_d}`, 'Free ligand share when an inhibitor binds it one to one.'],
      [r`P(\text{all }n)=p^n`, 'Chance that n independent grafts all induce.'],
    ],
    example: {
      title: 'How much inhibitor?',
      q: 'With K_d = 1 nM, how much Noggin leaves only 10 % of the BMP free?',
      a: r`$1+[I]/K_d=10$, so $[I]=9$ nM.`,
    },
    pitfall: ['“The organizer builds the second embryo itself.”', 'Most of the second axis is host tissue; the graft changes its neighbours’ fates.'],
    extension: ['Organizers elsewhere', 'The node in mammals, Hensen’s node in birds and the shield in fish do the same job, and their signals are the same proteins.'],
    checks: [
      { p: 'A graft of 60 cells goes into a 10 000-cell gastrula. What percentage of the embryo is it? One decimal.', hint: 'Divide.', num: 0.6, tol: 0.005, why: '60/10 000 = 0.6 %.' },
      { p: 'With K_d = 1 nM and 3 nM Noggin, what percentage of the BMP is still free?', hint: '1/(1 + [I]/K_d).', num: 25, tol: 0.1, why: '1/(1 + 3) = 0.25.' },
    ],
    qs: [
      nq('application', 'How much Noggin, in nM, leaves only 10 % of the BMP free when K_d = 1 nM?', 9, 0.05, r`$1+[I]=10$, so $[I]=9$ nM.`, 'BMP antagonist'),
      nq('application', 'A second axis appears in 17 of 25 grafts. What is the induction rate, in %?', 68, 0.1, r`$17/25=0.68$.`, 'Induction'),
      nq('application', 'At that rate, what is the chance that five independent grafts all induce, in %? One decimal.', 14.5, 0.1, r`$0.68^5\approx0.145$.`, 'Organizer'),
      mc('concept', 'Why is neural tissue called the default fate of ectoderm?', [
        ['Ectoderm becomes neural unless BMP signalling tells it to become skin', 'Correct.'],
        ['Neural tissue needs the strongest signal', 'It needs the signal removed.'],
        ['It is the first tissue to form', 'Order is not what default means here.'],
        ['The organizer adds a neural inducer directly', 'It removes an inhibitor of neural fate.'],
      ], 'Noggin and Chordin work by subtraction.', 'Default model'),
      mc('transfer', 'Ectoderm is grafted to a new site early and takes on its neighbours’ fate; the same graft made later keeps its old fate. What has changed?', [
        ['The tissue has lost competence', 'Correct.'],
        ['The signal has disappeared', 'The new site still signals.'],
        ['The graft was rejected', 'It survived in both cases.'],
        ['The organizer moved', 'The difference is in the responding tissue.'],
      ], 'Competence is a property of the responder and is time-limited.', 'Competence'),
      mc('interpretation', 'In the Spemann–Mangold graft most cells of the second embryo are host cells. What does that show?', [
        ['The graft acts by signalling, not by building', 'Correct.'],
        ['The graft divides very fast', 'It stays small.'],
        ['The host embryo was abnormal', 'It was a normal gastrula.'],
        ['Donor and host cells are identical', 'They were distinguished by pigment.'],
      ], 'Induction changes the fate of cells that were already there.', 'Induction'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'dev-u3-3-1',
    title: 'Morphogen Gradients',
    core: r`**A graded signal.** A **morphogen** is a substance that spreads from a source and tells cells what to become according to how much of it they see. The simplest account is synthesis, diffusion and degradation: the morphogen is made at one edge, diffuses with coefficient $D$ and is destroyed everywhere at rate $k$. At steady state
$$C(x)=C_0e^{-x/\lambda},\qquad \lambda=\sqrt{D/k}.$$
The **length scale** $\lambda$ is the only parameter of the shape. With $D=10$ μm²/s and a 20-minute half-life ($k=\ln2/1200\,\text{s}=5.78\times10^{-4}$ per s), $\lambda=\sqrt{10/5.78\times10^{-4}}\approx132$ μm, and the concentration falls to a tenth after $\lambda\ln10\approx303$ μm.

**What the parameters do.** Faster diffusion stretches the gradient, faster destruction shortens it, and both only as a square root: doubling the degradation rate leaves $\lambda$ at $1/\sqrt2\approx71\,\%$ of its old value. The gradient takes a time of order $1/k$ to settle, here about 29 minutes.

**A real one.** Bicoid protein in the *Drosophila* embryo falls off roughly exponentially from the anterior with $\lambda\approx100$ μm along a 500 μm embryo, so at the middle, 250 μm in, about $e^{-2.5}\approx8\,\%$ of the anterior concentration remains.

**Not the only way.** Gradients can also be made by transport from cell to cell, by a moving source, or by cells inheriting a dose and then diluting it as they divide.`,
    terms: [
      ['Morphogen', 'A substance whose concentration tells cells which fate to take.'],
      ['Gradient', 'A graded distribution of a signal across a field of cells.'],
      ['Length scale', 'The distance λ over which a gradient falls by a factor e.'],
      ['Steady state', 'The unchanging profile reached when synthesis balances degradation.'],
      ['Diffusion coefficient', 'How fast a molecule spreads by random motion, in μm² per second.'],
    ],
    math: [
      [r`C(x)=C_0e^{-x/\lambda}`, 'Exponential steady-state gradient.'],
      [r`\lambda=\sqrt{D/k}`, 'Length scale from diffusion and degradation.'],
    ],
    example: {
      title: 'How long is the gradient?',
      q: 'D = 10 μm²/s and the morphogen has a 20-minute half-life. What is λ?',
      a: r`$k=\ln2/1200$ per s, so $\lambda=\sqrt{10/5.78\times10^{-4}}\approx132$ μm.`,
    },
    pitfall: ['“A faster-degrading morphogen gives a proportionally shorter gradient.”', 'λ depends on the square root of the rate: four times the degradation halves the length scale.'],
    extension: ['Self-enhanced degradation', 'If the morphogen speeds up its own destruction, the profile becomes a power law rather than an exponential, and it scales better with embryo size.'],
    checks: [
      { p: 'With D = 10 μm²/s and a 20-minute half-life, what is λ, in μm? One decimal.', hint: 'k = ln2/1200 per s; λ = √(D/k).', num: 131.6, tol: 0.2, why: '√(10/5.776 × 10⁻⁴) ≈ 131.6 μm.' },
      { p: 'At what distance from the source has that gradient fallen to a tenth, in μm?', hint: 'λ ln 10.', num: 303, tol: 1, why: '131.6 × 2.303 ≈ 303 μm.' },
    ],
    qs: [
      nq('application', 'Bicoid falls with λ = 100 μm. What percentage of the anterior concentration is left 250 μm in? Two decimals.', 8.21, 0.02, r`$e^{-2.5}\approx0.0821$.`, 'Gradient'),
      nq('application', 'The degradation rate is doubled. The new λ is what percentage of the old one? One decimal.', 70.7, 0.1, r`$1/\sqrt2\approx0.707$.`, 'Length scale'),
      nq('application', 'With a 20-minute half-life, how many minutes of order 1/k does the gradient take to settle? One decimal.', 28.9, 0.1, r`$1/k=1200/\ln2$ s $\approx28.9$ min.`, 'Steady state'),
      mc('concept', 'Why does λ depend on the square root of D/k?', [
        ['A molecule diffuses a distance of order √(Dt) in the time 1/k before it is destroyed', 'Correct.'],
        ['Because concentrations are squared', 'They are not.'],
        ['Because the source is two-dimensional', 'The result holds in one dimension.'],
        ['It is an empirical fit', 'It comes from the diffusion equation.'],
      ], 'Random motion covers distance as the square root of time.', 'Length scale'),
      mc('transfer', 'A mutant degrades its morphogen four times faster. What happens to the pattern?', [
        ['Every boundary moves closer to the source, by a factor of two in distance', 'Correct.'],
        ['The pattern is unchanged', 'λ halves.'],
        ['Boundaries move four times closer', 'λ depends on the square root.'],
        ['The gradient disappears', 'It is shorter, not absent.'],
      ], 'λ goes as 1/√k, so four times the rate halves it.', 'Length scale'),
      mc('interpretation', 'A gradient is still changing an hour after the source switches on, with k giving 1/k ≈ 30 min. What does that say?', [
        ['It is approaching steady state, which takes a few multiples of 1/k', 'Correct.'],
        ['The model is wrong', 'The timescale is as predicted.'],
        ['Diffusion is too slow', '1/k, not D, sets the settling time here.'],
        ['The source has stopped', 'Nothing suggests that.'],
      ], 'Settling takes a few times 1/k.', 'Steady state'),
    ],
  },
  {
    id: 'dev-u3-3-2',
    title: 'Positional Information and the French Flag',
    core: r`**Thresholds turn a gradient into a pattern.** Wolpert's French-flag picture: cells in a field read their local morphogen concentration as **positional information** and choose a fate by comparing it with fixed **thresholds**. Above the high threshold they do one thing, between the two another, below the low threshold a third. One smooth gradient gives sharp stripes.

**Where the boundaries fall.** For $C(x)=C_0e^{-x/\lambda}$ and thresholds at fractions $f$ of $C_0$, the boundary sits at $x=\lambda\ln(1/f)$. With $\lambda=100$ μm, the 50 % threshold is at $100\ln2\approx69.3$ μm and the 10 % threshold at $100\ln10\approx230.3$ μm, so the middle domain is 161 μm wide. Because the gradient is exponential, each boundary depends on the *logarithm* of the threshold: equal ratios give equal spacings.

**How precise is it?** If the source strength varies between embryos by a factor $1+\varepsilon$, every boundary shifts by $\lambda\ln(1+\varepsilon)$, the same distance for all of them. A 10 % change in the source moves each boundary by $100\ln1.1\approx9.5$ μm, about one or two cell diameters. Real embryos do better than this, which is why gradients are read with feedback, averaging over time and comparison between neighbours rather than by a single measurement.

**Scaling.** A plain exponential does not scale: in a field of 300 μm the first domain is $69.3/300\approx23\,\%$ of the length, but in a 150 μm field with the same $\lambda$ it is 46 %. Embryos that pattern correctly at different sizes must adjust $\lambda$ to the field, and several mechanisms are known that do.`,
    terms: [
      ['Positional information', 'A cell’s knowledge of where it is, read from a graded signal.'],
      ['Threshold', 'A concentration at which cells switch from one fate to another.'],
      ['French flag model', 'Wolpert’s picture of one gradient read by two thresholds to give three domains.'],
      ['Boundary precision', 'How reproducibly a fate boundary falls in the same place.'],
      ['Scaling', 'Keeping proportions the same when the field changes size.'],
    ],
    math: [
      [r`x=\lambda\ln\frac{C_0}{C_{\text{thr}}}`, 'Position of a threshold on an exponential gradient.'],
      [r`\Delta x=\lambda\ln(1+\varepsilon)`, 'Boundary shift when the source changes by a factor 1 + ε.'],
    ],
    example: {
      title: 'Where is the first stripe?',
      q: 'With λ = 100 μm, where does the 50 % threshold fall?',
      a: r`$100\ln2\approx69.3$ μm.`,
    },
    pitfall: ['“Halving the source halves the pattern.”', 'It shifts every boundary by the same λ ln 2, which changes the domains very unequally.'],
    extension: ['Reading a gradient well', 'Averaging a noisy concentration over time, and comparing with neighbours, lets real embryos place boundaries to within a cell diameter.'],
    checks: [
      { p: 'With λ = 100 μm, where does the 50 % threshold fall, in μm? One decimal.', hint: 'λ ln 2.', num: 69.3, tol: 0.1, why: '100 × 0.693 ≈ 69.3 μm.' },
      { p: 'Where does the 10 % threshold fall, in μm? One decimal.', hint: 'λ ln 10.', num: 230.3, tol: 0.1, why: '100 × 2.303 ≈ 230.3 μm.' },
    ],
    qs: [
      nq('application', 'How wide is the middle domain, in μm? One decimal.', 160.9, 0.2, r`$230.3-69.3\approx160.9$ μm.`, 'French flag model'),
      nq('application', 'The source is 10 % stronger. By how many μm does each boundary move? Two decimals.', 9.53, 0.02, r`$100\ln1.1\approx9.53$ μm.`, 'Boundary precision'),
      nq('application', 'In a 150 μm field with the same λ, what percentage of the length is the first domain? One decimal.', 46.2, 0.1, r`$69.3/150\approx0.462$.`, 'Scaling'),
      mc('concept', 'Why do equal ratios of concentration give equal distances on an exponential gradient?', [
        ['Because position depends on the logarithm of the concentration', 'Correct.'],
        ['Because the gradient is linear', 'It is exponential.'],
        ['Because thresholds are evenly spaced', 'They need not be.'],
        ['Because λ changes along the field', 'λ is constant here.'],
      ], 'x = λ ln(C₀/C), so ratios map to differences.', 'Threshold'),
      mc('transfer', 'Two embryos of the same species differ 10 % in source strength, and their boundaries differ by about one cell. What does the model predict?', [
        ['A shift of λ ln 1.1, the same for every boundary', 'Correct.'],
        ['A shift proportional to the distance from the source', 'The shift is uniform.'],
        ['No shift at all', 'Changing C₀ moves every threshold.'],
        ['A shift only in the last domain', 'All boundaries move equally.'],
      ], 'Changing C₀ translates the whole profile.', 'Boundary precision'),
      mc('interpretation', 'A species patterns the same proportions in eggs that differ twofold in length. What must be true?', [
        ['λ adjusts with the size of the field', 'Correct.'],
        ['The thresholds are the same', 'Fixed thresholds with fixed λ would not scale.'],
        ['The gradient is linear', 'A linear gradient would not scale either without adjustment.'],
        ['The embryos are not really different sizes', 'They are.'],
      ], 'A fixed λ gives a fixed absolute pattern, not a proportional one.', 'Scaling'),
    ],
  },
];
