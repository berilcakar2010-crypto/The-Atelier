import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Human Physiology Units 3–4: muscle, and the endocrine system.
 */
export const hphyB: NoteSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'hphy-u3-3-1',
    title: 'Sarcomeres and the Length–Tension Curve',
    core: r`**A geometry you can see in a graph.** A **sarcomere** is the repeating unit of striated muscle: **thick filaments** of myosin in the middle, **thin filaments** of actin anchored at each end, and force produced by myosin heads binding to actin and pulling. Because force comes from the heads that can reach actin, the number of them in the overlap zone sets the force — and overlap is pure geometry.

**The curve, read off the lengths.** Take a thin filament 1.0 µm long on each side and a thick filament 1.6 µm long. Pull the sarcomere out until the ends of the thin filaments just leave the ends of the thick one and no head can reach: that is at $2\times1.0 + 1.6 = 3.6$ µm, and active force is zero there. Shorten towards about 2.2 µm and every head lies within reach, so force is maximal — the **optimal length**. Between those two the force falls almost linearly with length, because the number of heads in the overlap falls linearly. At 3.0 µm the fraction remaining is $(3.6-3.0)/(3.6-2.2) = 43$ %. Shorten below 2.0 µm and force falls again for two different reasons: thin filaments from opposite ends begin to interfere with each other, and below about 1.65 µm the thick filaments run into the Z discs.

**What this explains that nothing else does.** It explains why the **length–tension relation** has a plateau rather than a peak, why a muscle held very short or very long is weak without anything being wrong with it, and why the body arranges joints so that muscles work near their optimal length over the useful part of the range. It also makes a sharp prediction: a sarcomere's optimal length depends only on filament lengths, so a species with longer thin filaments has its plateau at a longer sarcomere length, which is exactly what is measured.

**From a sarcomere to a muscle.** Sarcomeres in series add length and velocity, not force: 2000 sarcomeres of 2.2 µm make a 4.4 mm fibre, and each contributes its own small shortening to the total. Sarcomeres in parallel add force. So the force a muscle produces depends on its cross-sectional area, not its length, and the standard figure — **specific tension** of about 25 N/cm² — lets you predict it: 8 cm² of cross-section gives about 200 N.

**Passive tension is a separate curve.** Stretch a muscle beyond its optimal length and the connective tissue and the giant protein titin begin to resist, so the total tension a stretched muscle shows is active force plus passive elastic force. At long lengths the passive curve dominates, which is why a measured total-tension curve does not fall to zero where the active one does, and why the active curve has to be obtained by subtraction.`,
    terms: [
      ['Sarcomere', 'The repeating contractile unit between two Z discs, whose filament overlap sets its force.'],
      ['Thin filament', 'The actin filament anchored at the Z disc, about 1.0 µm long on each side in human muscle.'],
      ['Thick filament', 'The myosin filament in the centre of the sarcomere, about 1.6 µm long, whose heads generate force.'],
      ['Length–tension relation', 'The dependence of active force on sarcomere length, with a plateau near the optimal length and a near-linear descending limb.'],
      ['Optimal length', 'The sarcomere length at which every myosin head lies within reach of actin, near 2.0 to 2.2 µm.'],
    ],
    math: [
      [r`L_{0}=2L_{\text{thin}}+L_{\text{thick}}`, 'Sarcomere length at which overlap, and so active force, reaches zero.'],
      [r`F=\sigma A`, 'Muscle force from specific tension σ and physiological cross-sectional area A.'],
    ],
    example: {
      title: 'Force on the descending limb',
      q: 'Thin filaments are 1.0 µm each side and the thick filament 1.6 µm, with the plateau ending at 2.2 µm. What fraction of maximal force remains at a sarcomere length of 3.0 µm?',
      a: r`Force reaches zero at $2.0+1.6 = 3.6$ µm, so the fraction is $(3.6-3.0)/(3.6-2.2) = 0.6/1.4 = 43$ %.`,
    },
    pitfall: ['“A longer muscle is a stronger muscle.”', 'Length adds sarcomeres in series, which adds shortening and speed. Force comes from sarcomeres in parallel, so it tracks cross-sectional area. A long thin muscle is fast and weak; a short thick one is slow and strong.'],
    extension: ['Why the plateau is flat rather than pointed', 'If every myosin head were at one position along the thick filament, maximal force would occur at a single length. The heads are spread along the filament except for a bare central zone of about 0.2 µm, so there is a range of lengths over which all of them are in overlap. The width of the plateau is the width of that bare zone — a structural measurement you can read off a physiological curve.'],
    checks: [
      { p: 'Thin filaments are 1.0 µm on each side and the thick filament is 1.6 µm. At what sarcomere length, in µm, does active force fall to zero?', hint: 'Both thin filaments plus the thick one.', num: 3.6, tol: 0.05, why: '2 × 1.0 + 1.6 = 3.6 µm.' },
      { p: 'With the plateau ending at 2.2 µm and force zero at 3.6 µm, what percentage of maximal force remains at 3.0 µm?', hint: 'Linear between the two.', num: 42.86, tol: 0.3, why: '(3.6 − 3.0)/(3.6 − 2.2) = 42.86 %.' },
    ],
    qs: [
      nq('application', 'On the same descending limb, what percentage of maximal force remains at a sarcomere length of 2.9 µm?', 50, 0.3, r`$(3.6-2.9)/1.4 = 0.5$, so 50 %.`, 'Length–tension relation'),
      nq('application', 'A fibre has 2000 sarcomeres in series, each 2.2 µm long. How long is the fibre, in mm?', 4.4, 0.05, r`$2000\times2.2\ \mu\text{m} = 4400\ \mu\text{m} = 4.4$ mm.`, 'Sarcomere'),
      nq('application', 'A muscle has a cross-sectional area of 8 cm² and a specific tension of 25 N/cm². What force, in N, can it produce?', 200, 1, r`$25\times8 = 200$ N.`, 'Optimal length'),
      mc('concept', 'Why does active force fall as a sarcomere is stretched past its optimal length?', [
        ['Fewer myosin heads lie within reach of a thin filament, so fewer can generate force', 'Correct — force tracks the number of heads in the overlap zone.'],
        ['The myosin heads become weaker individually', 'Each head’s force is unchanged; the number of them acting falls.'],
        ['Calcium release falls at longer lengths', 'Activation is essentially unchanged over this range.'],
        ['The thick filaments are stretched and lose their structure', 'Filament lengths are fixed; only their overlap changes.'],
      ], 'The descending limb is a count of available heads.', 'Thick filament'),
      mc('transfer', 'Two muscles have equal volume: one is long and thin, the other short and thick. Which produces more force, and which shortens faster?', [
        ['The thick one produces more force; the long one shortens faster', 'Correct — parallel sarcomeres give force, series sarcomeres give velocity.'],
        ['The long one does both', 'Length buys velocity at the cost of cross-section.'],
        ['The thick one does both', 'Its fibres are shorter, so it shortens more slowly.'],
        ['They are identical, since volume is equal', 'Arrangement, not volume, decides force and velocity.'],
      ], 'Ask whether sarcomeres are added in series or in parallel.', 'Sarcomere'),
      mc('interpretation', 'A measured total-tension curve does not fall to zero at the length where active force should vanish. What is the explanation?', [
        ['Passive elastic tension from connective tissue and titin adds to the active force', 'Correct — the active curve has to be obtained by subtracting the passive one.'],
        ['The sarcomeres are longer than they appear', 'Sarcomere length is measured directly in such experiments.'],
        ['Active force never reaches zero at any length', 'It does, once overlap is lost.'],
        ['The measurement is simply wrong', 'It is a real and expected feature of a stretched muscle.'],
      ], 'Total tension is active plus passive; only one of those is filament overlap.', 'Length–tension relation'),
    ],
  },
  {
    id: 'hphy-u3-3-2',
    title: 'Motor Units, Recruitment and Fatigue',
    core: r`**The unit of control is not the fibre.** A **motor unit** is one motor neuron and every muscle fibre it innervates, and because all of those fibres fire together the nervous system cannot address a fibre individually. The **innervation ratio** — fibres per neuron — therefore sets how finely a muscle can be graded: a muscle of 250 000 fibres served by 500 motor neurons has a ratio of 500 and is coarse, while an extraocular muscle with a ratio near 10 is extremely fine. Hands and eyes have low ratios; postural muscles have high ones.

**Two knobs, used in a fixed order.** Force is graded by **recruitment** — how many motor units are active — and by **rate coding** — how fast each fires. Recruitment follows the size principle: small motor neurons, which serve small numbers of slow fatigue-resistant fibres, have the lowest thresholds and fire first; large ones, serving many fast fatigable fibres, come in last. The consequence is that low forces are produced by the units built for endurance and high forces call in the units built for power, without any decision being made about it. With 500 units and 120 recruited, 24 % of the units are active, and if each carries 500 fibres that is 60 000 fibres.

**Rate coding and tetanus.** A single stimulus gives a twitch that peaks in about 25 ms and decays over roughly 100 ms. Stimulate again before it has decayed — above about 10 Hz — and the twitches add; push the rate high enough and the force fuses into a smooth **tetanus** some four times larger than a single twitch. So a muscle able to produce 200 N in full tetanus gives only about 50 N as one twitch. Real movements use rates in the fused range almost all the time, which is why twitch force is a laboratory quantity rather than a functional one.

**Fatigue is not one thing.** At high force the dominant cause is metabolic and intracellular: inorganic phosphate accumulates and calcium release from the sarcoplasmic reticulum falls, so the same neural drive produces less force. In sustained low-force work, failure is more often central — the drive from the motor cortex falls — which is why a voluntary contraction can be augmented by electrical stimulation when the subject believes they are fully recruited. Neuromuscular transmission itself almost never fails in healthy muscle, so a muscle that fatigues at the junction is a muscle with something wrong with it, and that observation is mechanism, not advice for any individual.

**Why slow units are recruited first is an efficiency argument.** Most of the time most muscles produce small forces. Building the low-force range from fatigue-resistant units means that the units doing nearly all the work over a day are the ones that can sustain it, and the fatigable ones are spent only when the force genuinely requires them.`,
    terms: [
      ['Motor unit', 'One motor neuron and all the fibres it innervates, which always contract together.'],
      ['Innervation ratio', 'Muscle fibres per motor neuron, which sets how finely force can be graded.'],
      ['Recruitment', 'Grading force by the number of active motor units, in order from the smallest threshold upward.'],
      ['Rate coding', 'Grading force by each motor unit’s firing frequency, up to fusion.'],
      ['Tetanus', 'The fused, maximal contraction produced when stimuli arrive faster than a twitch decays.'],
    ],
    math: [
      [r`\text{ratio}=\frac{N_{\text{fibres}}}{N_{\text{neurons}}}`, 'Innervation ratio of a muscle.'],
      [r`f_{\text{fusion}}\approx\frac{1}{t_{\text{twitch}}}`, 'Frequency above which twitches begin to summate.'],
    ],
    example: {
      title: 'How coarse is coarse',
      q: 'A muscle has 250 000 fibres and 500 motor neurons. What is the innervation ratio, and what does it imply?',
      a: r`$250\,000/500 = 500$ fibres per neuron. The smallest increment of force the nervous system can add is one motor unit, so this muscle is graded in steps of 500 fibres — fine enough for posture, far too coarse for threading a needle.`,
    },
    pitfall: ['“Stronger effort means each fibre contracts harder.”', 'A fibre that is activated contracts as hard as its length and its calcium allow; there is no dial on it. Greater effort means more units recruited and each firing faster. The only way to make an individual fibre produce more force at a given length is to change its state, as potentiation does, not to will it.'],
    extension: ['Why the size principle cannot be reversed voluntarily', 'Recruitment order follows the electrical properties of the motor neurons: a small cell has a high input resistance, so the same synaptic current depolarises it more. Since the descending drive is distributed broadly across the motor pool, the order is a consequence of the cells rather than a choice. Reversing it experimentally requires stimulating the nerve directly, where large axons are excited first — the opposite order, which is exactly why electrically evoked contractions fatigue so quickly.'],
    checks: [
      { p: 'A muscle has 250 000 fibres and 500 motor neurons. What is its innervation ratio?', hint: 'Fibres divided by neurons.', num: 500, tol: 1, why: '250 000/500 = 500 fibres per motor neuron.' },
      { p: 'A twitch decays over about 100 ms. Above roughly what frequency, in Hz, do successive twitches begin to summate?', hint: 'One over the twitch duration.', num: 10, tol: 0.5, why: '1/0.100 s = 10 Hz.' },
    ],
    qs: [
      nq('application', 'A muscle has 500 motor units and 120 are recruited. What percentage of the pool is active?', 24, 0.5, r`$120/500 = 24$ %.`, 'Recruitment'),
      nq('application', 'Each of those 120 recruited units innervates 500 fibres. How many fibres are active?', 60000, 100, r`$120\times500 = 60\,000$ fibres.`, 'Innervation ratio'),
      nq('application', 'A muscle produces 200 N in full tetanus and its tetanus-to-twitch ratio is 4. What force, in N, does a single twitch of the whole muscle give?', 50, 1, r`$200/4 = 50$ N.`, 'Tetanus'),
      mc('concept', 'What does the size principle predict about which motor units act at low force?', [
        ['Small, fatigue-resistant units, because their motor neurons have the lowest thresholds', 'Correct — and that is why everyday low-force work is sustainable.'],
        ['Large, powerful units, because they are the most efficient', 'They are recruited last and fatigue fastest.'],
        ['A random selection, which rotates to share the load', 'Rotation occurs only at very low forces and does not set the order.'],
        ['Whichever units the subject chooses to use', 'The order follows the motor neurons’ electrical properties, not a decision.'],
      ], 'Recruitment order is a property of the neurons.', 'Recruitment'),
      mc('transfer', 'A muscle is stimulated electrically through its nerve rather than driven voluntarily, and it fatigues unusually fast. Why?', [
        ['Direct stimulation excites large axons first, recruiting the fatigable units before the resistant ones', 'Correct — the electrical order is the reverse of the physiological one.'],
        ['Electrical stimulation damages the fibres', 'Fatigue appears long before any damage.'],
        ['Stimulation bypasses the neuromuscular junction', 'It works through the junction like any nerve impulse.'],
        ['Electrically evoked twitches are larger than voluntary ones', 'Size alone would not reverse the recruitment order.'],
      ], 'Think about which axons a stimulating electrode excites first.', 'Motor unit'),
      mc('interpretation', 'A subject believes they are contracting maximally, but superimposed electrical stimulation adds further force. What does that show?', [
        ['The limit at that moment was central drive, not the muscle’s capacity', 'Correct — this is the standard evidence for central fatigue.'],
        ['The muscle was metabolically exhausted', 'Exhausted muscle would not respond with extra force.'],
        ['Neuromuscular transmission had failed', 'A failed junction would block the stimulated force too.'],
        ['The stimulation recruited fibres from a neighbouring muscle', 'A properly placed stimulus acts on the muscle under test.'],
      ], 'Extra force on top of a maximal effort locates the limit upstream. This is mechanism, not advice for any individual.', 'Rate coding'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'hphy-u4-4-1',
    title: 'Hormones, Receptors and Dose–Response',
    core: r`**Signals at vanishing concentrations.** A **hormone** circulates at nanomolar or picomolar concentrations — thyroxine at around 100 nmol/L, cortisol at 500 nmol/L, thyroid-stimulating hormone at a few picomolar. A molecule present at a billionth of the concentration of sodium can nonetheless control metabolism, because the cell does not respond to concentration directly: it responds to how many of its **receptors** are bound.

**One equation covers it.** Reversible binding of a hormone at concentration $C$ to a receptor with **dissociation constant** $K_d$ gives fractional **occupancy**

$$\text{occupancy} = \frac{C}{C+K_d}$$

Three readings follow at once. At $C = K_d$, half the receptors are bound, so $K_d$ is the concentration giving 50 % occupancy and is the natural measure of affinity — a smaller $K_d$ means a tighter receptor. At $C = 3K_d$ occupancy is 75 %; to reach 90 % takes $C = 9K_d$. And going from 10 % to 90 % occupancy takes an 81-fold rise in concentration, which is why a simple binding curve plotted against the logarithm of concentration spans about two decades and is gentle, not switch-like.

**Why real dose–response curves are often steeper than binding.** Occupancy is the input; the response is what the cell does with it. Amplification through second messengers means a small occupancy can give a full response — half-maximal response at well below $K_d$, so a measured EC50 is usually smaller than the $K_d$. Cooperative binding, receptor dimerisation or a downstream threshold can make the curve steeper than the 81-fold rule. The lesson is that a **dose–response curve** and a binding curve are different measurements, and the difference between them is the cell's signal processing rather than an error.

**Clearance decides how fast a signal can change.** A hormone's plasma concentration at steady state is its secretion rate divided by its metabolic clearance rate: 60 ng/min into a clearance of 2 L/min gives 30 ng/L. The response time is set by the half-life: a hormone with a 6 minute half-life falls to 12.5 % in 18 minutes, so it can carry a signal that changes minute by minute. Thyroxine, with a half-life of about a week, cannot — and is not asked to.

**Which receptor is where decides what the hormone does.** Peptide hormones bind receptors on the cell surface and act through second messengers in seconds to minutes; steroid and thyroid hormones cross the membrane and bind receptors that change transcription, acting over hours to days. The same hormone can have opposite effects in two tissues because the receptor subtypes and the downstream machinery differ — which is why "what does this hormone do" is not a well-posed question without naming the tissue.`,
    terms: [
      ['Hormone', 'A signal secreted into the blood that acts on cells carrying a receptor for it, usually at nanomolar or lower concentrations.'],
      ['Receptor', 'The binding protein that converts hormone occupancy into a cellular response, on the surface for peptides and inside the cell for steroids.'],
      ['Dissociation constant', 'The hormone concentration giving half-maximal binding, and so the measure of affinity.'],
      ['Occupancy', 'The fraction of receptors bound, equal to C/(C + Kd).'],
      ['Dose–response curve', 'Response plotted against concentration, usually steeper than the binding curve because of downstream amplification.'],
    ],
    math: [
      [r`\text{occupancy}=\frac{C}{C+K_d}`, 'Fractional receptor occupancy at hormone concentration C.'],
      [r`C_{\text{steady}}=\frac{\text{secretion rate}}{\text{clearance}}`, 'Steady-state plasma concentration of a hormone.'],
    ],
    example: {
      title: 'Occupancy at three times the dissociation constant',
      q: 'A receptor has a dissociation constant of 2 nmol/L and the hormone is present at 6 nmol/L. What fraction of receptors is bound?',
      a: r`$6/(6+2) = 0.75$, so 75 %. Tripling the concentration again, to 18 nmol/L, gives only 90 % — the curve is gentle by construction.`,
    },
    pitfall: ['“Half-maximal response means half the receptors are occupied.”', 'Usually it does not. Amplification through second messengers means a full response often needs only a small fraction of receptors bound, so the EC50 of a response sits well below the Kd of binding. Spare receptor capacity is the rule rather than the exception.'],
    extension: ['Why the 81-fold rule matters when reading a published curve', 'A simple one-site binding curve must take an 81-fold concentration rise to go from 10 % to 90 % of maximum — that is forced by the algebra. A measured dose–response curve that spans only a tenfold range cannot be simple binding: something is adding steepness, whether cooperativity, a dimerising receptor or a downstream threshold. The ratio is therefore a free diagnostic, available from the figure without any further experiment.'],
    checks: [
      { p: 'A receptor has a dissociation constant of 2 nmol/L. What percentage of receptors is occupied at a hormone concentration of 6 nmol/L?', hint: 'C over C plus Kd.', num: 75, tol: 0.5, why: '6/(6 + 2) = 75 %.' },
      { p: 'With the same receptor, what hormone concentration, in nmol/L, gives 90 % occupancy?', hint: 'Nine times the dissociation constant.', num: 18, tol: 0.2, why: '0.9 = C/(C + 2) gives C = 9 × 2 = 18 nmol/L.' },
    ],
    qs: [
      nq('application', 'A hormone is present at exactly its receptor’s dissociation constant. What percentage of receptors is occupied?', 50, 0.5, r`$C/(C+C) = 0.5$, so 50 %, which is what defines the dissociation constant.`, 'Dissociation constant'),
      nq('application', 'The dissociation constant is 2 nmol/L and the hormone is at 0.5 nmol/L. What percentage of receptors is occupied?', 20, 0.3, r`$0.5/2.5 = 0.20$, so 20 %.`, 'Occupancy'),
      nq('application', 'A hormone is secreted at 60 ng/min and its metabolic clearance rate is 2 L/min. What is the steady-state plasma concentration, in ng/L?', 30, 0.5, r`$60/2 = 30$ ng/L.`, 'Hormone'),
      mc('concept', 'What does a smaller dissociation constant mean?', [
        ['A tighter receptor, which reaches a given occupancy at a lower hormone concentration', 'Correct — affinity and dissociation constant run in opposite directions.'],
        ['A larger maximal response', 'The maximum depends on receptor number and downstream machinery, not on affinity.'],
        ['Faster binding kinetics', 'The constant is a ratio of rates, so it fixes neither rate alone.'],
        ['More receptors on the cell', 'Receptor number is a separate quantity.'],
      ], 'The dissociation constant is a concentration, and it is the concentration for half occupancy.', 'Dissociation constant'),
      mc('transfer', 'A measured dose–response curve rises from 10 % to 90 % of maximum over a tenfold concentration range. What can you conclude?', [
        ['It is not simple one-site binding, since that requires an 81-fold range', 'Correct — the steepness has to come from cooperativity or a downstream nonlinearity.'],
        ['The receptor has an unusually low dissociation constant', 'Affinity shifts the curve sideways; it does not change its steepness.'],
        ['The hormone is being cleared rapidly', 'Clearance affects concentration, not the shape of the response at a given concentration.'],
        ['The measurement must be wrong', 'Steep curves are common and informative.'],
      ], 'The 10-to-90 ratio is fixed for simple binding, so any departure is a finding.', 'Dose–response curve'),
      mc('interpretation', 'A drug blocks 95 % of a tissue’s receptors and the response is barely reduced. What does that indicate?', [
        ['The tissue has spare receptors, so a small occupancy already gives a near-maximal response', 'Correct — amplification downstream makes most receptors redundant at full response.'],
        ['The drug does not reach the receptors', 'The measurement says 95 % are blocked.'],
        ['The receptors are not involved in the response', 'They are, but only a few are needed.'],
        ['The dissociation constant of the drug is too high', 'A high constant would show as poor blockade, which is not what was measured.'],
      ], 'Occupancy and response are related by the cell’s gain, not by identity.', 'Receptor'),
    ],
  },
  {
    id: 'hphy-u4-4-2',
    title: 'Endocrine Axes, Feedback and Clinical Panels',
    core: r`**An axis is a feedback loop with three floors.** The hypothalamus releases a releasing hormone into the portal circulation of the pituitary; the pituitary releases a tropic hormone into the blood; the target gland releases the hormone that does the work; and that hormone inhibits both floors above it. The thyroid axis runs thyrotropin-releasing hormone to thyroid-stimulating hormone to thyroxine, the adrenal axis runs corticotropin-releasing hormone to adrenocorticotropic hormone to cortisol, and both are negative feedback loops of exactly the kind set out in Unit 1 — with the same consequences: a residual error, a gain, and a lag.

**The feedback is steep, and that is what makes the panel readable.** Thyroid-stimulating hormone responds to free thyroxine roughly log-linearly, with a tenfold change in the tropic hormone for each halving of the target hormone. So a free thyroxine that falls to a quarter of normal raises thyroid-stimulating hormone about a hundredfold. Measuring both floors at once therefore localises the fault without imaging anything:

| Target hormone | Tropic hormone | Where the fault is |
| --- | --- | --- |
| low | high | the target gland — a **primary disorder** |
| low | low | the pituitary or hypothalamus — a secondary disorder |
| high | low | the gland is overproducing, and feedback is intact |
| high | high | the pituitary is overproducing, or feedback is not being sensed |

That two-by-two table is the single most useful piece of endocrine reasoning, and it follows from the loop rather than from memorisation. It is mechanism, and it is not advice for any individual.

**Steady state is secretion over clearance, and the half-life sets the lag.** A gland secreting 20 mg/day into a clearance of 10 L/h — 240 L/day — holds a plasma concentration of $20/240 = 0.083$ mg/L, or 83 µg/L. A hormone with a 6 minute half-life has fallen to 12.5 % after three half-lives, 18 minutes, so its loop can correct within the hour; thyroxine's week-long half-life means its axis takes about six weeks to settle after any change, which is why a thyroid panel measured too soon after a change in dose is uninterpretable. Replacement doses follow the same arithmetic: about 1.6 µg/kg/day of thyroxine for a 65 kg adult is 104 µg/day.

**Pulsatility is not noise.** Many axes secrete in pulses, and the pulse frequency is itself the signal: continuous gonadotropin-releasing hormone suppresses the pituitary while pulsatile release stimulates it, which is why a continuously delivered agonist is used clinically to shut an axis down. A single measurement of a pulsatile hormone can therefore be high or low without either value meaning anything, and the measurement has to be a mean over time, a pooled sample, or a stimulated or suppressed value.

**Diabetes as a broken loop.** Insulin is secreted in response to glucose and lowers it; glucose therefore has a set point defended by a loop whose gain is the beta cell's sensitivity multiplied by the tissue's insulin sensitivity. Type 1 diabetes removes the controller; type 2 lowers the gain by making tissues less sensitive, which the beta cell at first compensates for by raising output — so the earliest measurable abnormality is a raised insulin at a normal glucose, and the glucose rises only once compensation fails. Both are mechanism, and neither is advice for any individual either.`,
    terms: [
      ['Endocrine axis', 'A three-level loop from hypothalamus to pituitary to target gland, closed by negative feedback.'],
      ['Negative feedback', 'The target hormone’s inhibition of the floors above it, which is what makes a paired measurement interpretable.'],
      ['Primary disorder', 'A fault in the target gland, showing as a low target hormone with a high tropic hormone.'],
      ['Half-life', 'The time for a hormone’s concentration to halve, which sets how fast its loop can correct.'],
      ['Clinical panel', 'A paired measurement of target and tropic hormone, read against the feedback table to localise a fault.'],
    ],
    math: [
      [r`C_{\text{steady}}=\frac{\text{secretion}}{\text{clearance}}`, 'Steady-state concentration from secretion rate and clearance.'],
      [r`\frac{C}{C_0}=\left(\tfrac12\right)^{t/t_{1/2}}`, 'Fraction of a hormone remaining after time t.'],
    ],
    example: {
      title: 'Reading a pair of numbers',
      q: 'Free thyroxine is low and thyroid-stimulating hormone is high. Where is the fault, and why?',
      a: r`In the thyroid itself — a primary disorder. The pituitary is responding correctly to the low thyroxine by raising its tropic hormone, so the loop above the gland is intact and the gland is not answering. This is mechanism, not advice for any individual.`,
    },
    pitfall: ['“A hormone level outside the reference range means disease.”', 'For a pulsatile hormone a single value is nearly meaningless, and for any hormone the paired value from the floor above carries most of the information. A low target hormone with a low tropic hormone and a low target hormone with a high tropic hormone are the same single number with opposite explanations.'],
    extension: ['Why a thyroid panel has to wait six weeks', 'Any loop reaches its new steady state after several time constants, and thyroxine’s half-life is about a week. Change a dose and the new concentration is approached with that time constant, so the value at two weeks is still moving. Six weeks is roughly six half-lives, by which time more than 98 % of the change has happened. The same arithmetic explains why a cortisol axis can be re-tested within days.'],
    checks: [
      { p: 'A hormone has a half-life of 6 minutes. What percentage of it remains 18 minutes after secretion stops?', hint: 'Three half-lives.', num: 12.5, tol: 0.2, why: '(1/2)³ = 12.5 %.' },
      { p: 'A hormone is secreted at 60 ng/min with a metabolic clearance rate of 2 L/min. What is its steady-state concentration in ng/L?', hint: 'Secretion over clearance.', num: 30, tol: 0.5, why: '60/2 = 30 ng/L.' },
    ],
    qs: [
      nq('application', 'Thyroid-stimulating hormone rises tenfold for each halving of free thyroxine. By what factor does it rise if free thyroxine falls to a quarter of normal?', 100, 1, r`Two halvings, so $10^2 = 100$-fold.`, 'Negative feedback'),
      nq('application', 'A gland secretes 20 mg/day of a hormone whose plasma clearance is 10 L/h. What is the steady-state concentration, in µg/L?', 83.33, 0.5, r`$10\ \text{L/h} = 240$ L/day, so $20/240 = 0.0833$ mg/L $= 83.33$ µg/L.`, 'Endocrine axis'),
      nq('application', 'Thyroxine replacement is about 1.6 µg per kg per day. What daily dose, in µg, does that give for a 65 kg adult?', 104, 1, r`$1.6\times65 = 104$ µg/day. This is arithmetic, not advice for any individual.`, 'Clinical panel'),
      mc('concept', 'A low target hormone with a low tropic hormone localises the fault where?', [
        ['Above the gland, in the pituitary or hypothalamus', 'Correct — an intact pituitary would have raised its tropic hormone.'],
        ['In the target gland itself', 'That would give a high tropic hormone.'],
        ['In the hormone’s clearance', 'Faster clearance would still provoke a tropic response.'],
        ['Nowhere; the pair is normal', 'The pair is internally inconsistent with an intact loop.'],
      ], 'Ask what the floor above should have done.', 'Primary disorder'),
      mc('transfer', 'A single measurement of a pulsatile hormone comes back high. What is the right next step, and why?', [
        ['Measure it again over time, or use a pooled or stimulated value, because one point on a pulse carries little information', 'Correct — pulse amplitude makes single values uninformative.'],
        ['Treat the high value as established', 'A peak and a trough of the same normal secretion can differ several-fold.'],
        ['Conclude the assay is faulty', 'Pulsatility is physiology, not assay error.'],
        ['Measure the target hormone instead and ignore the tropic one', 'The pair is what localises a fault; discarding one loses that.'],
      ], 'Think about what a single sample of a pulsatile signal estimates. This is mechanism, not advice for any individual.', 'Clinical panel'),
      mc('interpretation', 'Early in type 2 diabetes, insulin is raised while fasting glucose is still normal. What does that pattern show about the loop?', [
        ['Tissue sensitivity has fallen, lowering the loop gain, and the beta cell is compensating by raising output', 'Correct — the controller is working harder to hold the same set point.'],
        ['The beta cells have failed', 'Failed beta cells would give a low insulin.'],
        ['The glucose set point has risen', 'Glucose is still normal, so the defended value has not moved yet.'],
        ['Insulin has become a positive feedback signal', 'It still lowers glucose; only the gain has changed.'],
      ], 'A raised controller output at a normal variable is the signature of a fallen gain. This is mechanism, not advice for any individual.', 'Endocrine axis'),
    ],
  },
];
