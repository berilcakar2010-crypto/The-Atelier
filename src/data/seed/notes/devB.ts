import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Developmental Biology Units 4–6: organogenesis, stem cells and
 * regeneration, and evo-devo.
 */
export const devB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'dev-u4-4-1',
    title: 'Somites and the Segmentation Clock',
    core: r`**Blocks in a row.** A vertebrate embryo lays down **somites**, paired blocks of mesoderm, one pair at a time from head to tail. They go on to make the vertebrae, the ribs and the muscles of the trunk, so their number and size fix the body plan.

**A clock and a wavefront.** Cells in the tail bud run an oscillator, the **segmentation clock**: genes of the Notch, Wnt and FGF pathways switch on and off together with a fixed period. A **wavefront** of maturation retreats tailwards as the embryo grows. Each time the clock strikes, the cells just ahead of the wavefront are frozen into one somite. Two numbers therefore decide everything:
$$\text{somite length}=\text{wavefront speed}\times\text{clock period},\qquad \text{total time}=\text{period}\times\text{number of somites}.$$

**Numbers.** In the mouse the period is about 90 minutes; at 65 somites the whole process takes $90\times65=5850$ minutes, or 97.5 hours. If each somite is 100 μm long, the wavefront retreats at $100/90\approx1.11$ μm per minute. A period of 60 minutes at the same speed would give somites of $1.11\times60\approx67$ μm: a faster clock makes more, smaller somites. Zebrafish run a 30-minute clock and make about 30 somites, in 900 minutes, or 15 hours.

**Why this model.** Slowing the clock with a drug-free genetic change to the Notch pathway lengthens the somites; raising the temperature of a fish embryo speeds the clock and shortens them. The number of somites differs enormously between species, from about 30 in a fish to hundreds in a snake, and that is mostly a difference in how long the clock keeps running relative to how fast the body grows.`,
    terms: [
      ['Somite', 'A block of paired mesoderm that gives rise to vertebrae, ribs and trunk muscle.'],
      ['Segmentation clock', 'The genetic oscillator in the tail bud whose period sets the rhythm of somite formation.'],
      ['Wavefront', 'The retreating front of maturation that fixes cells into a somite when the clock strikes.'],
      ['Presomitic mesoderm', 'The unsegmented tissue ahead of the last somite, where the clock runs.'],
      ['Clock period', 'The time between successive somites.'],
    ],
    math: [
      [r`L=v\,T`, 'Somite length from wavefront speed and clock period.'],
      [r`t=N\,T`, 'Total time for N somites.'],
    ],
    example: {
      title: 'How long does segmentation take?',
      q: 'A mouse makes 65 somites with a 90-minute clock. How long is that?',
      a: r`$65\times90=5850$ min, or 97.5 h.`,
    },
    pitfall: ['“A faster clock means faster development overall.”', 'A faster clock makes each somite smaller; whether the embryo finishes sooner depends on how many somites it makes.'],
    extension: ['Travelling waves', 'Because cells slightly behind the wavefront oscillate a little out of step, the oscillation looks like a wave sweeping forwards through the presomitic mesoderm, even though nothing moves.'],
    checks: [
      { p: 'A mouse makes 65 somites with a 90-minute clock. How many hours does segmentation take? One decimal.', hint: 'Multiply, then convert.', num: 97.5, tol: 0.1, why: '65 × 90 = 5850 min = 97.5 h.' },
      { p: 'Each somite is 100 μm and the period is 90 minutes. How fast does the wavefront retreat, in μm per minute? Two decimals.', hint: 'L/T.', num: 1.11, tol: 0.01, why: '100/90 ≈ 1.11 μm/min.' },
    ],
    qs: [
      nq('application', 'A chick makes 50 somites with a 90-minute clock. How many hours is that? One decimal.', 75, 0.1, r`$50\times90=4500$ min $=75$ h.`, 'Clock period'),
      nq('application', 'The clock speeds up to 60 minutes at the same wavefront speed. How long is each somite, in μm? One decimal.', 66.7, 0.2, r`$1.111\times60\approx66.7$ μm.`, 'Somite'),
      nq('application', 'A zebrafish makes 30 somites with a 30-minute clock. How many hours is that? One decimal.', 15, 0.1, r`$30\times30=900$ min $=15$ h.`, 'Segmentation clock'),
      mc('concept', 'Why does the clock-and-wavefront model need both parts?', [
        ['The clock sets when a boundary is made and the wavefront sets where', 'Correct.'],
        ['The clock makes the somites and the wavefront counts them', 'Neither makes somites alone.'],
        ['Only one is needed; the other is redundant', 'Length is the product of the two.'],
        ['The wavefront sets the period', 'The oscillator does.'],
      ], 'Length is speed times period, so both are needed.', 'Wavefront'),
      mc('transfer', 'A mutant has a 20 % longer clock period but the same growth rate. What do you expect?', [
        ['Fewer, longer somites', 'Correct.'],
        ['More, shorter somites', 'That would need a faster clock.'],
        ['The same somites', 'Length is proportional to the period.'],
        ['No somites at all', 'The clock still runs.'],
      ], 'L = vT, and the tail only lasts so long.', 'Clock period'),
      mc('interpretation', 'A snake has hundreds of somites, a fish about thirty. What is the most likely difference?', [
        ['The snake’s clock runs for far more cycles relative to its growth', 'Correct.'],
        ['Snakes have more Hox genes', 'Segment number is set by the clock, not by gene count.'],
        ['Snake somites are far larger', 'They are smaller relative to the body.'],
        ['Fish lack a segmentation clock', 'They have one; it is where it was found.'],
      ], 'Somite number is cycles, not size.', 'Presomitic mesoderm'),
    ],
  },
  {
    id: 'dev-u4-4-2',
    title: 'Limb Development',
    core: r`**Three axes, three signals.** A limb bud is patterned along three axes at once, and each has its own signalling centre.
- *Proximal–distal* (shoulder to fingertip): the **apical ectodermal ridge** at the tip keeps the cells beneath it dividing. Remove it and the limb stops at whatever level it had reached: remove it halfway through 48 hours of elongation at a steady 1 mm per 48 hours and you get 0.5 mm, a limb with a shoulder but no hand.
- *Anterior–posterior* (thumb to little finger): the **zone of polarizing activity** at the posterior margin secretes Sonic hedgehog. Graft a second one at the anterior margin and you get a mirror-image double set of digits.
- *Dorsal–ventral* (back of the hand to palm): Wnt7a from the dorsal ectoderm.

**Numbers for the digits.** Five digits across a 400 μm anterior–posterior field leaves about 80 μm for each. If Shh falls with $\lambda\approx80$ μm from the posterior margin, a cell 240 μm away sees $e^{-3}\approx5\,\%$ of the source concentration. Doubling the source does not double the pattern: it moves every threshold out by $\lambda\ln2\approx55$ μm.

**Time in the tip.** Cells near the ridge keep dividing; with a 12-hour cycle, a cell that spends 24 hours there leaves four descendants. How long a cell stays under the ridge is part of what decides how far along the limb it ends up.

**The same tools everywhere.** Fins, wings and hands are patterned by the same three signals in the same arrangement. What differs is how long each centre runs and how the cells beneath respond.`,
    terms: [
      ['Limb bud', 'The outgrowth of mesoderm and ectoderm that becomes a limb.'],
      ['Apical ectodermal ridge', 'The ridge of ectoderm at the tip that keeps the cells beneath it proliferating.'],
      ['Zone of polarizing activity', 'The posterior region whose Sonic hedgehog sets thumb-to-little-finger order.'],
      ['Progress zone', 'The dividing mesoderm just under the ridge.'],
      ['Mirror-image duplication', 'The double, reversed set of digits produced by a second polarizing region.'],
    ],
    math: [
      [r`C(x)=C_0e^{-x/\lambda}`, 'Shh falling from the posterior margin.'],
      [r`N=2^{t/T}`, 'Descendants after time t with cycle length T.'],
    ],
    example: {
      title: 'How much Shh at digit 2?',
      q: 'Shh falls with λ = 80 μm. What is left 240 μm from the source?',
      a: r`$e^{-3}\approx5\,\%$.`,
    },
    pitfall: ['“Removing the ridge kills the limb.”', 'The cells survive; they simply stop adding new, more distal parts, so the limb is truncated.'],
    extension: ['Digits without a gradient', 'Some of the digit pattern can be made by a Turing-like reaction–diffusion system, with Shh setting its parameters rather than reading out a simple threshold.'],
    checks: [
      { p: 'Five digits form across a 400 μm field. How many μm per digit?', hint: 'Divide.', num: 80, tol: 0.5, why: '400/5 = 80 μm.' },
      { p: 'Shh falls with λ = 80 μm. What percentage of the source concentration is left 240 μm away? Two decimals.', hint: 'e^(−x/λ).', num: 4.98, tol: 0.02, why: 'e⁻³ ≈ 0.0498.' },
    ],
    qs: [
      nq('application', 'A cell spends 24 hours in the progress zone with a 12-hour cycle. How many descendants does it leave?', 4, 0.05, r`$2^{24/12}=4$.`, 'Progress zone'),
      nq('application', 'A limb elongates 1 mm over 48 hours at a steady rate and the ridge is removed at 24 hours. How long is the limb, in mm? One decimal.', 0.5, 0.01, r`Half the time at the same rate gives half the length.`, 'Apical ectodermal ridge'),
      nq('application', 'The Shh source doubles. By how many μm does each threshold move outwards, with λ = 80 μm? One decimal.', 55.5, 0.1, r`$80\ln2\approx55.5$ μm.`, 'Zone of polarizing activity'),
      mc('concept', 'Why does a second polarizing region give a mirror-image set of digits?', [
        ['Each source makes its own gradient, and cells read the higher of the two', 'Correct.'],
        ['The limb grows twice as fast', 'Growth is not what is duplicated.'],
        ['The ridge is duplicated as well', 'The ridge is unchanged in the classic graft.'],
        ['Digits are counted from the thumb', 'Counting does not make a mirror image.'],
      ], 'Two opposed gradients give a reversed order on the far side.', 'Mirror-image duplication'),
      mc('transfer', 'A limb bud is left with its ridge but its polarizing region is removed. What do you expect?', [
        ['A limb of normal length with too few, poorly identified digits', 'Correct.'],
        ['A truncated limb', 'Truncation follows removing the ridge.'],
        ['A mirror-image duplication', 'That needs an extra source, not none.'],
        ['No limb at all', 'Outgrowth continues under the ridge.'],
      ], 'The two centres control different axes.', 'Zone of polarizing activity'),
      mc('interpretation', 'Fins, wings and hands use the same three signalling centres. What does that suggest?', [
        ['The limb programme is ancient and has been modified, not reinvented', 'Correct.'],
        ['All limbs look alike', 'They differ greatly in form.'],
        ['The signals do different jobs in each', 'Their jobs are the same; the responses differ.'],
        ['Limbs evolved independently many times', 'Shared machinery argues the other way.'],
      ], 'Conserved machinery with changed output is the evo-devo pattern.', 'Limb bud'),
    ],
  },
  {
    id: 'dev-u4-4-3',
    title: 'Human Pregnancy and Birth Defects',
    core: r`**Counting a pregnancy.** Clinically a pregnancy is dated from the first day of the last menstrual period, and a full term is 40 weeks, or 280 days. Fertilisation happens about two weeks later, so the embryo itself is about 266 days old at birth. The two counts differ by a fortnight throughout, which is why embryological and clinical descriptions of the same event give different dates.

**Three stages.** The first two weeks are the pre-embryonic period: cleavage, implantation and the formation of the germ layers. Weeks three to eight are the embryonic period, when organogenesis happens and the body plan is laid down. From week nine the fetal period is mostly growth and maturation, most of all of the lungs and the brain.

**The critical period.** A **teratogen** is anything that disturbs development: some infections, some medicines, alcohol, and radiation among them. What it does depends far more on *when* it acts than on how much. Weeks three to eight, 6 of the 40 weeks, that is 15 % of the pregnancy, are the sensitive period for most structures, because that is when they are being built. Each organ has its own narrower window: a teratogen acting on days 21 to 35 of a 266-day embryonic period is present for only $14/266\approx5\,\%$ of it and can still change the heart or the neural tube completely.

**Numbers worth knowing.** About 3 % of births carry a major congenital anomaly, so 30 in every 1000. Many have no identified cause. The neural tube closes by about day 28, before most people know they are pregnant, which is why folate is recommended before conception rather than after: supplementation programmes have cut neural tube defects from roughly 1.6 to 0.9 per 1000, a fall of about 44 %.

**Why the timing argument matters.** Because the windows are early and short, the useful interventions are the ones in place before and at the very start of pregnancy. This is a course in developmental biology rather than in medicine: the point here is the mechanism, not advice for any individual, which is a matter for a clinician.`,
    terms: [
      ['Gestational age', 'Age counted from the first day of the last menstrual period, two weeks before fertilisation.'],
      ['Embryonic period', 'Weeks three to eight, when organogenesis takes place.'],
      ['Fetal period', 'From week nine onwards, mostly growth and maturation.'],
      ['Teratogen', 'An agent that disturbs development and can cause a structural defect.'],
      ['Critical period', 'The window during which a given structure is sensitive to disturbance.'],
    ],
    math: [
      [r`\text{embryonic age}=\text{gestational age}-14\ \text{days}`, 'The two ways of dating a pregnancy.'],
      [r`\text{share}=\frac{\text{window}}{\text{total}}`, 'A sensitive window as a share of development.'],
    ],
    example: {
      title: 'Two clocks',
      q: 'A pregnancy is 280 days by gestational age. How old is the embryo?',
      a: r`$280-14=266$ days.`,
    },
    pitfall: ['“A teratogen causes the same defect whenever it acts.”', 'Each structure has its own short window; the same agent acting a week later may do nothing to that organ.'],
    extension: ['Why causes are hard to establish', 'Most anomalies have no identified cause, and the sensitive windows are so early that exposure is usually recalled rather than recorded, which makes causal claims from observational data weak.'],
    checks: [
      { p: 'A full-term pregnancy is 280 days by gestational age. How many days old is the embryo at birth?', hint: 'Subtract the two weeks before fertilisation.', num: 266, tol: 0.5, why: '280 − 14 = 266 days.' },
      { p: 'The embryonic period is weeks 3 to 8 of a 40-week pregnancy. What percentage is that?', hint: '6 of 40 weeks.', num: 15, tol: 0.1, why: '6/40 = 15 %.' },
    ],
    qs: [
      nq('application', 'Folate programmes cut neural tube defects from 1.6 to 0.9 per 1000. By what percentage? Two decimals.', 43.75, 0.05, r`$(1.6-0.9)/1.6=0.4375$.`, 'Critical period'),
      nq('application', 'About 3 % of births carry a major congenital anomaly. How many in 1000 births?', 30, 0.5, r`$0.03\times1000=30$.`, 'Teratogen'),
      nq('application', 'A teratogen acts on days 21 to 35 of a 266-day embryonic period. What percentage of it is that? Two decimals.', 5.26, 0.02, r`$14/266\approx0.0526$.`, 'Embryonic period'),
      mc('concept', 'Why are weeks three to eight the most sensitive period for structural defects?', [
        ['That is when organogenesis happens, so a disturbance changes what is built', 'Correct.'],
        ['The embryo is largest then', 'It is tiny.'],
        ['The placenta is absent then', 'It is forming, but that is not the reason.'],
        ['Cells divide only then', 'They divide throughout.'],
      ], 'Sensitivity follows what is being built at the time.', 'Critical period'),
      mc('transfer', 'Why is folate recommended before conception rather than at the first prenatal appointment?', [
        ['The neural tube closes by about day 28, often before a pregnancy is known', 'Correct.'],
        ['Folate takes months to absorb', 'It is absorbed quickly.'],
        ['The neural tube forms in the fetal period', 'It closes in the fourth week.'],
        ['It is only a convention', 'The timing follows the biology.'],
      ], 'The window closes before most people know.', 'Critical period'),
      mc('interpretation', 'An exposure in week 20 is followed by a heart defect. What does the timing argue?', [
        ['The heart was built weeks earlier, so that exposure is an unlikely cause', 'Correct.'],
        ['The exposure certainly caused it', 'The critical window had closed.'],
        ['Heart defects only arise late', 'They arise during organogenesis.'],
        ['Timing is irrelevant to causation', 'It is central to it.'],
      ], 'A cause must act while the structure is being formed.', 'Fetal period'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'dev-u5-5-1',
    title: 'Potency and the Stem Cell Niche',
    core: r`**What a cell could become.** **Potency** is the range of fates still open to a cell. A zygote is totipotent, making the embryo and its supporting tissues; the inner cell mass is pluripotent, making any cell of the body; a blood stem cell is multipotent, making the blood lineages only.

**Staying put and staying a stem cell.** A **stem cell niche** is a local environment that keeps stem cells unspecialised. A cell that leaves it differentiates, which is why the pool stays the right size without any cell having to count.

**Two ways to keep the pool steady.**
- *Asymmetric division*: every division gives one stem cell and one differentiating cell. Twenty niche cells dividing every 24 hours deliver 20 differentiated cells a day, 200 in ten days, and the pool never changes.
- *Population asymmetry*: each daughter is a stem cell with probability $p$, independently. The pool is steady at $p=\tfrac12$ on average, but individual clones are not: a single stem cell loses both daughters with probability $(1-p)^2=25\,\%$ at its very first division. Over many divisions most clones die out and a few take over, while the tissue as a whole stays constant. A small bias matters: at $p=0.52$ the pool grows by $(2p)^{50}=1.04^{50}\approx7.1$-fold over 50 divisions.

**Measuring turnover.** The share of cells caught in S phase gives the length of S phase as a share of the cycle: 5 % of cells labelled in a tissue with a 20-hour cycle means S phase lasts about one hour. Dividing cells also wear down their telomeres, roughly 50 bp a division, so a 10 kb telomere allows about 200 divisions before it runs out.`,
    terms: [
      ['Potency', 'The range of cell types a cell can still give rise to.'],
      ['Stem cell niche', 'The local environment that keeps a stem cell unspecialised.'],
      ['Asymmetric division', 'A division giving one stem cell and one differentiating cell.'],
      ['Population asymmetry', 'Keeping a pool steady on average while individual clones grow or die out.'],
      ['Self-renewal', 'A stem cell division that produces another stem cell.'],
    ],
    math: [
      [r`\text{pool}\propto(2p)^n`, 'Pool size after n divisions with self-renewal probability p.'],
      [r`P(\text{clone lost at once})=(1-p)^2`, 'Both daughters differentiate.'],
    ],
    example: {
      title: 'A small bias compounds',
      q: 'Each daughter is a stem cell with probability 0.52. How much does the pool grow over 50 divisions?',
      a: r`$(2\times0.52)^{50}=1.04^{50}\approx7.1$-fold.`,
    },
    pitfall: ['“Every stem cell divides asymmetrically.”', 'Many tissues keep their pool steady only on average, with clones lost and replaced all the time.'],
    extension: ['Neutral drift in crypts', 'In the intestinal crypt, stem-cell clones behave like a neutral drift process: clone sizes spread out over time and most are eventually lost, exactly as population asymmetry predicts.'],
    checks: [
      { p: 'Each daughter is a stem cell with probability 0.52. By what factor does the pool grow over 50 divisions? Two decimals.', hint: '(2p)ⁿ.', num: 7.11, tol: 0.02, why: '1.04⁵⁰ ≈ 7.11.' },
      { p: 'With p = 0.5, what percentage of single stem cells lose both daughters at the first division?', hint: '(1 − p)².', num: 25, tol: 0.1, why: '0.5² = 0.25.' },
    ],
    qs: [
      nq('application', 'Twenty stem cells divide asymmetrically every 24 hours. How many differentiated cells are made in ten days?', 200, 1, r`$20\times10=200$.`, 'Asymmetric division'),
      nq('application', '5 % of cells are in S phase and the cycle is 20 hours. How many hours does S phase last? One decimal.', 1, 0.05, r`$0.05\times20=1$ h.`, 'Self-renewal'),
      nq('application', 'Telomeres lose 50 bp per division. How many divisions does a 10 kb telomere allow?', 200, 1, r`$10\,000/50=200$.`, 'Potency'),
      mc('concept', 'Why does a niche keep a stem-cell pool the right size without any cell counting?', [
        ['The niche has limited room, and a cell that leaves it differentiates', 'Correct.'],
        ['Stem cells count their own divisions', 'No counting is needed.'],
        ['Stem cells never divide', 'They divide constantly.'],
        ['Differentiated cells return to the niche', 'Differentiation is not usually reversed.'],
      ], 'Space in the niche is the limiting resource.', 'Stem cell niche'),
      mc('transfer', 'Labelled clones in a tissue mostly disappear over months, while the tissue stays the same size. What does this indicate?', [
        ['Population asymmetry with neutral competition between clones', 'Correct.'],
        ['Strictly asymmetric division', 'Then every clone would persist.'],
        ['The tissue is shrinking', 'Its size is unchanged.'],
        ['The label is toxic', 'Surviving clones would also be affected.'],
      ], 'Clone loss with a steady tissue is the signature of neutral drift.', 'Population asymmetry'),
      mc('interpretation', 'A self-renewal probability of 0.52 rather than 0.50 grows the pool sevenfold over 50 divisions. What does that show?', [
        ['The pool must be regulated tightly, because small biases compound', 'Correct.'],
        ['The difference is negligible', 'Sevenfold is not negligible.'],
        ['Self-renewal probability does not matter', 'It matters a great deal.'],
        ['The pool is unstable at p = 0.5', 'At exactly 0.5 the mean is steady.'],
      ], 'Exponential growth magnifies a small bias.', 'Population asymmetry'),
    ],
  },
  {
    id: 'dev-u5-5-2',
    title: 'Regeneration and Reprogramming',
    core: r`**Rebuilding a limb.** An axolotl that loses a limb grows a new one. The wound closes with a specialised epidermis, cells beneath it lose their specialised character and form a **blastema**, a mound of dividing progenitors, and the blastema then re-patterns itself using the same signals the embryo used. A blastema of 20 000 cells doubling every 36 hours reaches 320 000 in four doublings, 144 hours, or six days. A 20 mm limb regrowing at 1 mm a day takes about 20 days.

**Memory of position.** Blastema cells keep a record of where they came from: graft a hand blastema to a shoulder stump and it makes a hand, not an arm. Regeneration is not a replay of development from scratch but a restart with positional information intact.

**Rebuilding in a dish.** Four transcription factors turn an adult fibroblast into an induced pluripotent stem cell. The process is inefficient: at 0.01 %, a million cells give about 100 colonies. Part of that inefficiency is simple delivery, since every cell must receive all four factors: if each arrives independently with probability 0.3, only $0.3^4\approx0.8\,\%$ of cells get the full set. Better methods have raised the yield about tenfold, from 0.01 % to 0.1 %.

**What it means.** A differentiated nucleus still holds a complete genome, and its state can be rewritten. Differentiation is a stable pattern of gene expression maintained by chromatin, not a loss of genetic information.`,
    terms: [
      ['Blastema', 'The mound of dividing progenitor cells that rebuilds a lost structure.'],
      ['Dedifferentiation', 'A specialised cell losing its specialised character and dividing again.'],
      ['Positional memory', 'The record of its original position that a blastema cell keeps.'],
      ['Reprogramming', 'Turning a differentiated cell back into a pluripotent one.'],
      ['Induced pluripotent stem cell', 'A pluripotent cell made from a differentiated one by transcription factors.'],
    ],
    math: [
      [r`N=N_0 2^{t/T}`, 'Blastema growth with doubling time T.'],
      [r`P(\text{all four})=p^4`, 'Chance a cell receives four independently delivered factors.'],
    ],
    example: {
      title: 'How many colonies?',
      q: 'A million cells are reprogrammed at 0.01 % efficiency. How many colonies?',
      a: r`$10^6\times10^{-4}=100$.`,
    },
    pitfall: ['“Regeneration repeats embryonic development exactly.”', 'It reuses the same signals but starts from cells that remember where they were.'],
    extension: ['Why mammals regenerate poorly', 'Mammalian wounds close with scar rather than a signalling epidermis, and the cells beneath do not dedifferentiate; which of these is the real block is still argued.'],
    checks: [
      { p: 'A million cells are reprogrammed at 0.01 % efficiency. How many colonies appear?', hint: 'Multiply.', num: 100, tol: 0.5, why: '10⁶ × 10⁻⁴ = 100.' },
      { p: 'A blastema of 20 000 cells doubles every 36 hours. How many days to reach 320 000? One decimal.', hint: 'Count the doublings.', num: 6, tol: 0.05, why: '4 doublings × 36 h = 144 h = 6 days.' },
    ],
    qs: [
      nq('application', 'Each of four factors reaches a cell independently with probability 0.3. What percentage of cells get all four? Two decimals.', 0.81, 0.01, r`$0.3^4=0.0081$.`, 'Reprogramming'),
      nq('application', 'A 20 mm limb regrows at 1 mm per day. How many days does it take?', 20, 0.5, r`$20/1=20$ days.`, 'Blastema'),
      nq('application', 'Efficiency rises from 0.01 % to 0.1 %. By what factor?', 10, 0.1, r`$0.1/0.01=10$.`, 'Induced pluripotent stem cell'),
      mc('concept', 'What does successful reprogramming show about differentiated cells?', [
        ['They keep a complete genome; their state is maintained, not written out', 'Correct.'],
        ['They lose genes as they specialise', 'Reprogramming shows the opposite.'],
        ['They are already pluripotent', 'They are not, until reprogrammed.'],
        ['Chromatin plays no part', 'Chromatin is what has to be rewritten.'],
      ], 'Differentiation is reversible in principle.', 'Reprogramming'),
      mc('transfer', 'A blastema taken from a wrist stump is grafted to a shoulder stump and makes only a hand. What does that show?', [
        ['Blastema cells keep positional memory', 'Correct.'],
        ['The graft failed', 'It grew, but made hand structures.'],
        ['Regeneration ignores position', 'It depends on it.'],
        ['Shoulder tissue cannot regenerate', 'It can, from its own blastema.'],
      ], 'Position travels with the cells.', 'Positional memory'),
      mc('interpretation', 'Reprogramming works in 0.01 % of cells and delivery of all four factors reaches only about 0.8 %. What does the comparison suggest?', [
        ['Delivery is part of the problem, but most cells that get all four still do not reprogram', 'Correct.'],
        ['Delivery explains the whole inefficiency', '0.8 % is far above 0.01 %.'],
        ['Delivery is irrelevant', 'It costs more than a hundredfold.'],
        ['The factors are not needed', 'Without them nothing reprograms.'],
      ], 'Compare 0.8 % with 0.01 %.', 'Induced pluripotent stem cell'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'dev-u6-6-1',
    title: 'Hox Genes and the Genetic Toolkit',
    core: r`**A shared set of tools.** Flies and mice are built with the same small set of regulatory genes, the **genetic toolkit**: Hox, Pax, Dlx, Wnt, hedgehog and a few dozen others. The animals differ not because they have different genes but because those genes are used at different times and places.

**Hox genes.** **Hox genes** encode transcription factors that give cells a sense of position along the head-to-tail axis. Each carries a homeodomain of 60 amino acids, that is 180 base pairs of coding sequence, which binds DNA. They sit in clusters, and the order of the genes along the chromosome matches the order of the body regions they control: **colinearity**, one of the strangest facts in biology. In a cluster of 100 kb holding 9 genes the average spacing is about 11 kb.

**Duplication.** *Drosophila* has one cluster; mammals have four, with 39 Hox genes in 13 paralogy groups, an average of $39/4\approx9.8$ per cluster. Two rounds of whole-genome duplication from a single 13-gene cluster would give 52 genes if nothing were lost, so the 39 observed mean about $13/52=25\,\%$ were lost.

**Combinations.** Thirteen genes, each on or off, allow $2^{13}=8192$ combinations: far more identities than any animal needs, which is why only a small, ordered subset is ever used.

**Changing the output.** Losing or gaining a Hox domain changes which structure a segment makes: a classic fly mutant turns its balancers into a second pair of wings. The gene is a label, and the rest of the body reads the label.`,
    terms: [
      ['Hox gene', 'A clustered homeodomain gene that gives cells positional identity along the body axis.'],
      ['Colinearity', 'The match between the order of Hox genes on the chromosome and the body regions they control.'],
      ['Genetic toolkit', 'The small set of regulatory genes shared across animals.'],
      ['Homeodomain', 'The 60-amino-acid DNA-binding domain of a Hox protein.'],
      ['Paralogy group', 'The set of Hox genes at the same position in different clusters.'],
    ],
    math: [
      [r`2^n`, 'Combinations of n genes each on or off.'],
      [r`\text{loss}=1-\frac{\text{observed}}{\text{expected}}`, 'Share of duplicates lost.'],
    ],
    example: {
      title: 'How many Hox per cluster?',
      q: 'Mammals have 39 Hox genes in four clusters. What is the average?',
      a: r`$39/4=9.75$.`,
    },
    pitfall: ['“More complex animals have more toolkit genes.”', 'Gene counts differ far less than body plans; what changes most is where and when the genes are used.'],
    extension: ['Regulatory change', 'Most evolutionary change in development comes from enhancers rather than from the coding sequence of the toolkit genes, which is why the proteins themselves are so conserved.'],
    checks: [
      { p: 'Mammals have 39 Hox genes in four clusters. What is the average number per cluster? Two decimals.', hint: 'Divide.', num: 9.75, tol: 0.01, why: '39/4 = 9.75.' },
      { p: 'How many on-or-off combinations do 13 Hox genes allow?', hint: '2ⁿ.', num: 8192, tol: 0, why: '2¹³ = 8192.' },
    ],
    qs: [
      nq('application', 'A 100 kb cluster holds 9 genes. What is the average spacing, in kb? One decimal.', 11.1, 0.1, r`$100/9\approx11.1$ kb.`, 'Colinearity'),
      nq('application', 'Two duplications of a 13-gene cluster would give 52 genes; 39 remain. What percentage were lost?', 25, 0.1, r`$13/52=0.25$.`, 'Paralogy group'),
      nq('application', 'The homeodomain is 60 amino acids. How many base pairs code for it?', 180, 0, r`$60\times3=180$.`, 'Homeodomain'),
      mc('concept', 'What makes colinearity remarkable?', [
        ['The physical order of the genes matches the order of the body regions they specify', 'Correct.'],
        ['The genes are all the same length', 'They are not.'],
        ['The genes are expressed at the same time', 'They are expressed in sequence.'],
        ['The cluster is the largest in the genome', 'Size is not the point.'],
      ], 'Chromosome order mirrors body order.', 'Colinearity'),
      mc('transfer', 'A fly mutant turns its balancers into a second pair of wings. What has most likely changed?', [
        ['The Hox identity of that segment', 'Correct.'],
        ['The number of segments', 'Segment number is unchanged.'],
        ['The segmentation clock', 'Flies do not segment with a clock.'],
        ['The homeodomain sequence of every Hox protein', 'A single identity has changed.'],
      ], 'Changing the label changes what the segment builds.', 'Hox gene'),
      mc('interpretation', 'Flies and mice share most toolkit genes but look nothing alike. What does this imply?', [
        ['Differences come mainly from when and where the genes are used', 'Correct.'],
        ['The genes do different things in each', 'Many are interchangeable in experiments.'],
        ['Mice have far more toolkit genes', 'They have a similar set, in more copies.'],
        ['The toolkit is irrelevant to body plan', 'It is what builds the body plan.'],
      ], 'Regulation, not gene content, carries the difference.', 'Genetic toolkit'),
    ],
  },
  {
    id: 'dev-u6-6-2',
    title: 'Heterochrony, Allometry and Novelty',
    core: r`**Changing the timing.** **Heterochrony** is a change in when or how long a developmental process runs. Running growth longer than the ancestor gives an exaggerated adult form; stopping early leaves the adult looking like an ancestral juvenile, as in the axolotl, which keeps its gills and never leaves the water. If a part grows exponentially at 0.05 per day, twenty extra days of growth make it $e^{0.05\times20}\approx2.7$ times larger with no change to the growth rate at all.

**Changing the proportions.** **Allometry** describes how a part scales with the body:
$$y=bx^{a},$$
so $\log y=\log b+a\log x$ and $a$ is the slope on a log–log plot. If a part grows with $a=1.5$, doubling the body multiplies it by $2^{1.5}\approx2.83$. An exponent can be read straight off two measurements: a part that goes from 10 to 40 while the body goes from 10 to 20 has $a=\ln4/\ln2=2$. Brain mass across mammals scales with body mass at about $a=0.75$, so a tenfold heavier animal has a brain only $10^{0.75}\approx5.6$ times larger: large animals are relatively small-brained. A part with $a=1.2$ grows 37 % when the body grows 30 %.

**Novelty.** A **novelty** is a part with no clear counterpart in the ancestor: a turtle's shell, an insect's wing, a beetle's horn. They arise mostly by redeploying existing machinery somewhere new, so a novelty is usually old genes in a new place rather than new genes.

**Plasticity.** Development also responds to conditions: the same genotype can build different forms in different environments, and a form first produced by the environment can later become fixed by selection.`,
    terms: [
      ['Heterochrony', 'A change in the timing or duration of a developmental process.'],
      ['Paedomorphosis', 'An adult retaining features of an ancestral juvenile.'],
      ['Allometry', 'The scaling of a part with body size, y = bx^a.'],
      ['Allometric exponent', 'The slope a on a log–log plot of part against body size.'],
      ['Novelty', 'A structure with no clear counterpart in the ancestor.'],
    ],
    math: [
      [r`y=bx^{a}`, 'Allometric scaling of a part with body size.'],
      [r`a=\frac{\ln(y_2/y_1)}{\ln(x_2/x_1)}`, 'Exponent from two measurements.'],
    ],
    example: {
      title: 'Reading an exponent',
      q: 'A part grows from 10 to 40 while the body grows from 10 to 20. What is a?',
      a: r`$\ln4/\ln2=2$.`,
    },
    pitfall: ['“An exponent above one means the part grows faster in absolute terms.”', 'It means the part grows faster *relative to the body*; a small part with a = 2 can still add less tissue than a large one with a = 1.'],
    extension: ['Genetic assimilation', 'A form produced at first only under stress can become produced without it, if selection favours the individuals that make it most readily.'],
    checks: [
      { p: 'A part scales with a = 1.5. By what factor does it grow when the body doubles? Two decimals.', hint: '2^a.', num: 2.83, tol: 0.01, why: '2^1.5 ≈ 2.828.' },
      { p: 'A part goes from 10 to 40 while the body goes from 10 to 20. What is the allometric exponent?', hint: 'ln(4)/ln(2).', num: 2, tol: 0.01, why: 'ln 4/ln 2 = 2.' },
    ],
    qs: [
      nq('application', 'Brain mass scales with body mass at a = 0.75. A tenfold heavier animal has a brain how many times larger? Two decimals.', 5.62, 0.02, r`$10^{0.75}\approx5.62$.`, 'Allometric exponent'),
      nq('application', 'A part grows exponentially at 0.05 per day for 20 extra days. By what factor is it larger? Two decimals.', 2.72, 0.02, r`$e^{1}\approx2.72$.`, 'Heterochrony'),
      nq('application', 'A part with a = 1.2 is in a body 30 % larger. By what percentage has the part grown? One decimal.', 37, 0.1, r`$1.3^{1.2}-1\approx0.370$.`, 'Allometry'),
      mc('concept', 'Why is the allometric exponent read as a slope on a log–log plot?', [
        ['Taking logarithms of y = bx^a gives a straight line of slope a', 'Correct.'],
        ['Because growth is linear', 'It is a power law.'],
        ['Because logs remove measurement error', 'They change the scale only.'],
        ['Because a is always 1', 'It varies with the part.'],
      ], 'log y = log b + a log x.', 'Allometric exponent'),
      mc('transfer', 'An adult salamander keeps gills and never metamorphoses. How is this best described?', [
        ['Paedomorphosis, a heterochronic change', 'Correct.'],
        ['A novelty', 'Gills are ancestral, not new.'],
        ['Positive allometry', 'No change of proportion is implied.'],
        ['A Hox mutation', 'Nothing suggests a change of segment identity.'],
      ], 'The adult retains a juvenile feature.', 'Paedomorphosis'),
      mc('interpretation', 'A beetle horn turns out to be built by the same genes that pattern wings and legs. What does that show about novelties?', [
        ['They usually come from redeploying existing machinery in a new place', 'Correct.'],
        ['They require entirely new genes', 'Here no new genes are involved.'],
        ['They are not really novel', 'The structure itself has no counterpart.'],
        ['They arise only by heterochrony', 'Redeployment is a change of place, not timing.'],
      ], 'Old genes, new location.', 'Novelty'),
    ],
  },
];
