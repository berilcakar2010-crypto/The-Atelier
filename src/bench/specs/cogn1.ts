import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';
import { normalQuantile } from '../../lib/stats';

const r = String.raw;

/** Crawford–Howell t for a patient at 19 against twenty controls of mean 34, as a function of the control standard deviation. */
export const crawfordT = (s: number) => (19 - 34) / (s * Math.sqrt(1 + 1 / 20));
/** Two-tailed Bonferroni critical z for v voxels at a family-wise error rate of 0.05. */
export const bonferroniZ = (v: number) => normalQuantile(1 - 0.025 / v);
/** Nyquist limit in cycles per degree for a cone lattice of spacing d arcmin. */
export const nyquistCpd = (d: number) => 30 / d;
/** Pooling stages needed to grow a 1° receptive field to cover a field of f degrees, each stage doubling. */
export const poolStages = (f: number) => Math.log2(f);
/** Cancellation asymmetry index when 27 ipsilesional and L contralesional targets are found. */
export const neglectAsymmetry = (left: number) => (27 - left) / (27 + left);
/** Predicted search reaction time at set size 16 for an intercept of 450 ms and a slope of b ms per item. */
export const searchRt16 = (b: number) => 450 + 16 * b;
/** Expected overlap of two random patterns of k active units among 10 000. */
export const sparseOverlap = (k: number) => (k * k) / 10000;
/** Sensitivity d′ for a fixed hit rate of 0.84 as a function of the false alarm rate. */
export const dPrimeFromFa = (f: number) => normalQuantile(0.84) - normalQuantile(f);

export const COGN_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cogn-u1-1-1',
    title: 'How Extreme Is One Patient?',
    intro: 'A single case against a control group is a statistics problem, and the usual z score answers the wrong one.',
    rounds: [
      dial({
        prompt: r`A patient scores 19 where twenty controls average 34.0. Slide the control standard deviation until the Crawford–Howell statistic reaches **−4.880**, the value reported for this case.`,
        label: 'control standard deviation', range: [1, 10], step: 0.01, start: 6,
        value: crawfordT, target: -4.8795004, tol: 0.05,
        readout: (x) => `s = ${x.toFixed(2)} gives t = ${crawfordT(x).toFixed(3)} on 19 df`,
        reveal: (x) => `You chose s = ${x.toFixed(2)}. The answer is 3.00 — the control standard deviation in the published case.`,
        why: 'The modified t divides the patient–control difference not by the control standard deviation alone but by s·sqrt(1 + 1/n), which accounts for the control mean and standard deviation both being estimates. With twenty controls the inflation factor is sqrt(1.05) = 1.0247, so the naive z of −5.00 becomes t = −4.880, and the p value moves from 2.9e−7 to 5.2e−5 — a factor of 180. The correction grows sharply as the control group shrinks: with five controls the factor is sqrt(1.2) = 1.095 and the degrees of freedom fall to four, which together move a nominal z of −5.00 to a p value near 0.004. Since single-case studies frequently use ten controls or fewer, using the wrong statistic routinely overstates the evidence by two or three orders of magnitude.',
      }),
      sort('Sort these claims by whether a single patient’s lesion can support them, or cannot.', ['A single lesion can support this', 'A single lesion cannot support this'], [
        ['Damage to this region is associated with this deficit', 0],
        ['This patient’s performance on task A is outside the control range', 0],
        ['Tasks A and B draw on at least partly separable resources, given a second case with the reverse pattern', 0],
        ['This region performs this computation', 1],
        ['This region is sufficient for this function', 1],
        ['Activity in this region generates this experience', 1],
      ], 'The first list is what a necessity claim plus a statistical comparison can deliver, and the second is what it cannot. The third item is deliberately placed in the first list with its condition attached, because a double dissociation does license a separability claim and nothing weaker does: a single dissociation is consistent with task A simply being harder. Note that none of the three items in the second list becomes available from any number of lesions, because lesions speak only to necessity. Sufficiency requires a manipulation that adds activity rather than removing it, and even stimulation, which does add it, establishes only that the addition produces the effect, not that the region normally performs the computation.'),
    ],
  },
  {
    id: 'cogn-u1-1-2',
    title: 'The Threshold a Whole Brain Demands',
    intro: 'Fifty thousand voxels tested at the usual threshold produce two and a half thousand findings, all of them false.',
    rounds: [
      dial({
        prompt: r`Slide the number of voxels in the analysis until the two-tailed Bonferroni critical value reaches **4.892**, the threshold a standard whole-brain map requires at a family-wise error rate of 0.05.`,
        label: 'voxels in the analysis', range: [1000, 200000], step: 100, start: 1000,
        value: bonferroniZ, target: 4.8916385, tol: 0.03,
        readout: (x) => `${x.toFixed(0)} voxels requires |z| > ${bonferroniZ(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(0)} voxels. The answer is 50 000 — roughly a brain at 3 mm isotropic resolution.`,
        why: 'The corrected per-voxel threshold is 0.05/V, so 50 000 voxels gives 1e−6 and a two-tailed critical z of 4.892. The logarithmic dependence is worth noticing: quadrupling the voxel count to 200 000 raises the threshold only to 5.16, so the correction is far less punishing than the raw factor of four suggests, and a finer analysis is not nearly as costly as people assume. What makes Bonferroni conservative is not its arithmetic but its assumption of independence, which is wrong — neighbouring voxels are correlated by the point spread function of the acquisition and by any spatial smoothing applied, so the effective number of independent tests is smaller than the voxel count. Random field theory and permutation exploit exactly that, and typically give thresholds around z = 4.3 to 4.7 for the same data, which is a real gain but still three orders of magnitude from the uncorrected 1.96.',
      }),
      match('Match each method to the physical quantity it measures.', [
        ['Scalp EEG', 'Potential differences from synchronous postsynaptic currents'],
        ['MEG', 'The magnetic field of the same currents, biased to tangential sources'],
        ['fMRI', 'Deoxyhaemoglobin concentration following a change in blood flow'],
        ['PET', 'The distribution of an injected radioactive tracer'],
        ['Single-unit recording', 'The action potentials of one neuron near the electrode tip'],
        ['Transcranial magnetic stimulation', 'Nothing — it delivers a current rather than measuring one'],
      ], 'Keeping the physical quantity in view is what prevents most of the overclaiming in this literature. Two pairs repay attention. EEG and MEG measure the same underlying currents and differ almost entirely in geometry, which is why MEG is blind to radial sources on gyral crowns and EEG is not, and why the two are complementary rather than redundant. And fMRI measures a vascular consequence two synaptic steps and several seconds removed from the neural event, which is why a negative BOLD response cannot be read as reduced neural activity: inhibition costs energy too. The last entry is in the list because stimulation is routinely discussed alongside the measurement methods and is not one, which is exactly why it answers a different question — necessity with timing — rather than a better version of the same one.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cogn-u2-2-1',
    title: 'What the Cone Lattice Will Carry',
    intro: 'Foveal acuity and foveal cone spacing agree to within a few per cent, which is the strongest quantitative link in the course.',
    rounds: [
      dial({
        prompt: r`Slide the cone spacing until the Nyquist limit of the lattice reaches **60 cycles per degree**, the measured acuity of the healthy fovea.`,
        label: 'cone spacing (arcmin)', range: [0.2, 5], step: 0.01, start: 2,
        value: nyquistCpd, target: 60, tol: 0.5,
        readout: (x) => `${x.toFixed(2)} arcmin spacing carries up to ${nyquistCpd(x).toFixed(1)} c/deg`,
        reveal: (x) => `You chose ${x.toFixed(2)} arcmin. The answer is 0.50 arcmin — about 120 cones per degree.`,
        why: 'A sampling lattice of spacing Δ can represent spatial frequencies up to 1/2Δ, and at 0.5 arcmin that is 60 cycles per degree, which is within a few per cent of the highest grating frequency a healthy eye can resolve. The agreement is not trivial, because it required two independent measurements — anatomical cone counts from excised retinae and psychophysical acuity from living observers — to meet. What makes the agreement informative rather than merely satisfying is what happens when it is pushed: using interference fringes projected directly onto the retina, bypassing the optics, observers can detect gratings above 60 c/deg, but they are perceived at the wrong orientation and spatial frequency, which is aliasing and is exactly what the sampling theorem predicts beyond the Nyquist limit. The eye’s optics normally low-pass filter the image below that limit, so aliasing is not ordinarily visible, and the system is matched end to end.',
      }),
      order('Put these stages in the order in which a visual signal passes through them.', [
        'Photoreceptor transduction of light into a graded potential',
        'Centre–surround filtering by bipolar and ganglion cells',
        'Relay through the lateral geniculate nucleus',
        'Orientation-selective filtering by V1 simple cells',
        'Phase and position pooling by V1 complex cells',
        'Combination of oriented features into parts in V2 and V4',
      ], 'The order matters because each stage constrains what the next can do, and the constraints are quantitative rather than merely logical. The lattice sets an upper bound on spatial frequency that nothing downstream can exceed. Centre–surround filtering removes the mean luminance and most of the spatial correlation of natural images, which is why the optic nerve can carry the signal in about a million fibres. Orientation selectivity appears first in V1 and not before, which is why a cortical lesion and a retinal lesion produce different deficits. And the pooling at the complex cell stage is the first invariance in the system, establishing the operation — combine over the dimension you wish to discard — that the whole ventral hierarchy then repeats. A frequent error is to place the geniculate as a mere relay; it receives more descending than ascending input, and its role in gating and attention is substantial.'),
    ],
  },
  {
    id: 'cogn-u2-2-2',
    title: 'As Deep as Invariance Requires',
    intro: 'The ventral stream is not deep for elegance. It is as deep as doubling a receptive field to cover the visual field demands.',
    rounds: [
      dial({
        prompt: r`Each pooling stage doubles the receptive field, starting from 1°. Slide the field size to be covered until the number of stages required reaches **4.32**, so that five stages are needed.`,
        label: 'field to cover (degrees)', range: [2, 100], step: 0.1, start: 50,
        value: poolStages, target: 4.3219281, tol: 0.03,
        readout: (x) => `covering ${x.toFixed(1)}° from 1° needs log2 = ${poolStages(x).toFixed(3)} doublings`,
        reveal: (x) => `You chose ${x.toFixed(1)}°. The answer is 20° — about the extent over which object recognition is tolerant.`,
        why: 'The arithmetic is deliberately crude and the conclusion is robust to it. Receptive fields grow from well under a degree in V1 to tens of degrees in anterior inferotemporal cortex, and if each anatomical stage roughly doubles them then covering 20° takes log2(20) = 4.32 doublings, so five stages. The number of anatomical stages from V1 to anterior IT is about five. The agreement says something structural: the depth of the hierarchy is set by the invariance requirement rather than by any property of the objects being recognised, which is why a network trained on a harder classification problem does not need to be deeper so much as wider. It also predicts, correctly, that tolerance should grow stage by stage rather than appearing at the top, and that a readout taken from an intermediate stage should show intermediate tolerance, which is what decoding from V4 shows.',
      }),
      sort('Sort these as problems that templates can solve, or problems that force a hierarchy.', ['Templates can handle this', 'This forces a hierarchy'], [
        ['Recognising one specific photograph presented again unchanged', 0],
        ['Detecting whether an image is identical to a stored one', 0],
        ['Recognising an object at a new position, size and viewpoint', 1],
        ['Recognising an object under novel illumination', 1],
        ['Recognising a category from an exemplar never seen before', 1],
        ['Recognising an occluded object from a visible fragment', 1],
      ], 'The division is the argument for the architecture. Anything in the first list is a matching problem and a stored pattern answers it exactly. Everything in the second list requires generalising across a transformation, and a template library can only cover a transformation by enumerating it, which costs a factor per dimension: ten viewpoints times five sizes times eight positions is already 400 templates for one object and 400 000 for a thousand. The library grows multiplicatively with the number of dimensions and the system runs out of neurons long before it runs out of objects. A hierarchy that builds tolerance by pooling pays for each dimension additively instead, by adding a stage, which is why depth is the right answer. The last item is the hardest case and the one where pure feedforward accounts are weakest, which is where recurrence enters.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cogn-u3-3-1',
    title: 'Twenty-Five Out of Twenty-Nine',
    intro: 'Neglect is measured on a sheet of paper, and the number it produces is as clean as anything in the course.',
    rounds: [
      dial({
        prompt: r`A patient finds 27 of the 30 right-sided targets. Slide the number of left-sided targets found until the asymmetry index reaches **0.862**.`,
        label: 'left-sided targets found', range: [0, 27], step: 1, start: 12,
        value: neglectAsymmetry, target: 0.8620690, tol: 0.02,
        readout: (x) => `27 right and ${x.toFixed(0)} left found gives an asymmetry of ${neglectAsymmetry(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 2 — a severe but entirely typical left neglect.`,
        why: 'The index is bounded at 1 when nothing on the affected side is found and at 0 when both sides are found equally, and it is the right summary precisely because it is insensitive to overall performance: a patient who is globally slow and finds 20 right and 18 left scores 0.053, correctly reporting no asymmetry. That insensitivity is what a raw count lacks. Two cautions come with it. The index says nothing about the spatial frame in which the neglect operates, and the same patient may show the asymmetry relative to the page, relative to the body midline, or relative to each individual object, which are dissociable and require different tests. And it is not a severity scale: a patient who finds 2 of 30 and one who finds 0 of 30 both score near the ceiling, so a floor effect sets in exactly where the deficit is most severe, which is why bisection error is usually reported alongside it.',
      }),
      match('Match each finding to what it rules out about neglect.', [
        ['Normal visual fields on perimetry', 'A sensory field defect'],
        ['Extinction only under double simultaneous stimulation', 'Any purely sensory account'],
        ['Omissions in the imagined description of a familiar square', 'Any account confined to visual input'],
        ['The left half of each object omitted wherever it sits', 'A purely retinotopic frame'],
        ['Improvement after prism adaptation', 'A fixed, unmodifiable representation'],
        ['More severe and persistent after right than left damage', 'Symmetric hemispheric specialisation for attention'],
      ], 'Each row is a different experiment and together they rule out every simple alternative, which is why neglect is among the best-characterised syndromes in neuropsychology. The imagery finding is the most decisive against a sensory account because there is no stimulus at all, and the object-centred finding is the most informative about mechanism, because it shows the deficit applies to a frame the brain constructs rather than to the retina. The asymmetry in the last row has a quantitative explanation worth holding on to: if the right hemisphere represents both hemifields and the left mainly the right, then right damage leaves the left field uncovered while left damage leaves the right field covered by the surviving hemisphere, which predicts both the frequency and the persistence difference from the anatomy alone.'),
    ],
  },
  {
    id: 'cogn-u3-3-2',
    title: 'Milliseconds per Item',
    intro: 'The whole parallel-versus-serial debate reduces to the slope of a line, and the line is easy to measure.',
    rounds: [
      dial({
        prompt: r`A search function has an intercept of 450 ms. Slide the set-size slope until the predicted reaction time at sixteen items reaches **850 ms**.`,
        label: 'slope (ms per item)', range: [0, 60], step: 0.1, start: 5,
        value: searchRt16, target: 850, tol: 5,
        readout: (x) => `a slope of ${x.toFixed(1)} ms/item gives ${searchRt16(x).toFixed(0)} ms at set size 16`,
        reveal: (x) => `You chose ${x.toFixed(1)} ms per item. The answer is 25.0 — a standard conjunction search.`,
        why: 'The slope is the only parameter of the search function that is diagnostic of selection, and the intercept absorbs everything else — encoding, decision and motor time — which is why a manipulation that moves the intercept and not the slope has not changed selection at all. Three calibration points are worth memorising: a feature search runs at about 3 ms per item, a conjunction search at about 25, and a search for a target defined by the absence of a feature at 40 or more. The further diagnostic is the ratio of the target-absent to the target-present slope, which a serial self-terminating scan predicts to be exactly 2 and which measured conjunction searches deliver. Practice reduces the slope severalfold while leaving the intercept almost untouched, which is the cleanest demonstration that the slope and the intercept index different things and that experiments reporting only mean reaction time have thrown away the informative half of the data.',
      }),
      order('Put these in order of the set-size slope they typically produce, from shallowest to steepest.', [
        'A red target among green distractors',
        'A tilted target among vertical distractors',
        'A red vertical among red horizontals and green verticals',
        'A target differing from distractors only in the conjunction of three features',
        'A target defined by the absence of a feature the distractors have',
        'A target differing from distractors in a learned, arbitrary category',
      ], 'The ordering is itself the argument against the dichotomy: these are six points on a continuum running from about 3 to well over 60 ms per item, with no gap anywhere, and the ordering is predicted by target–distractor similarity and by how well a parallel feature map can guide selection. Two entries repay attention. Search for the absence of a feature is reliably steeper than search for its presence, which is hard for any account in which the feature map is symmetric and natural for one in which the map signals the presence of activity. And the arbitrary learned category is steepest because no pre-attentive feature map codes it at all, so guidance is minimal, which also predicts that extensive training should flatten it, as it does.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cogn-u4-4-1',
    title: 'One Unit in a Hundred',
    intro: 'Sparseness makes two unrelated memories nearly orthogonal before any learning has happened.',
    rounds: [
      dial({
        prompt: r`In a population of 10 000 units, slide the number active per pattern until the expected overlap of two random patterns falls to **1.0** unit.`,
        label: 'active units per pattern', range: [10, 1000], step: 1, start: 400,
        value: sparseOverlap, target: 1.0, tol: 0.05,
        readout: (x) => `${x.toFixed(0)} active of 10 000 gives an expected overlap of ${sparseOverlap(x).toFixed(2)} units`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 100 — one per cent activity, close to the dentate gyrus.`,
        why: 'The expected overlap of two independently drawn patterns is k²/N, which falls as the square of the sparseness, so a tenfold reduction in activity buys a hundredfold reduction in overlap. At 1 % activity two unrelated patterns share one unit in a hundred; at 20 % they share four hundred in two thousand. Since interference in an associative network grows with the overlap of what is stored, that is a twentyfold reduction in the rate at which one memory corrupts another, and it is the quantitative reason a one-shot learning system should be sparse. The cost is capacity, and the cost is negligible: the sparse code still distinguishes 2^803 patterns, which exceeds anything an organism will index by hundreds of orders of magnitude. Giving up capacity that was never going to be used in exchange for a twentyfold reduction in interference is an overwhelmingly favourable trade, and it is why sparse coding is found wherever one-trial learning is.',
      }),
      sort('Sort these properties by whether they belong to the hippocampal or the neocortical learning system.', ['Hippocampal', 'Neocortical'], [
        ['Fast learning from a single exposure', 0],
        ['Sparse, strongly separated representations', 0],
        ['Rapid recovery of a whole pattern from a fragment', 0],
        ['Slow learning across many interleaved exposures', 1],
        ['Dense, overlapping representations', 1],
        ['Extraction of regularities across episodes', 1],
      ], 'The division is not a taxonomy but an argument: each system has the property the other must lack. Fast learning with overlapping representations destroys what is already stored, which is catastrophic interference, and slow learning with separated representations never extracts a regularity because each episode is kept apart from every other. Having both, with a transfer mechanism between them, is the only arrangement that supports one-shot episodic memory and gradual semantic learning at once, and the transfer is interleaved replay during sleep and quiet rest, which is slow precisely so that the cortical structure survives it. The strongest prediction of the account is the one that is observed: retrograde amnesia after hippocampal damage should be temporally graded, because remote memories have already completed the transfer and recent ones have not.'),
    ],
  },
  {
    id: 'cogn-u4-4-2',
    title: 'The Number a Hit Rate Will Not Give You',
    intro: 'Eighty-four per cent of studied items called old is compatible with excellent memory and with none at all.',
    rounds: [
      dial({
        prompt: r`A recognition test has a hit rate of 0.84. Slide the false alarm rate until the sensitivity reaches **1.989**, the value for a neutral observer with this hit rate.`,
        label: 'false alarm rate', range: [0.01, 0.5], step: 0.001, start: 0.4,
        value: dPrimeFromFa, target: 1.9889158, tol: 0.02,
        readout: (x) => `a false alarm rate of ${x.toFixed(3)} gives d′ = ${dPrimeFromFa(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.160 — the mirror of the hit rate, and a criterion of exactly zero.`,
        why: 'Sensitivity is the difference of the two normal deviates, so the same hit rate supports any sensitivity at all depending on the false alarm rate: 0.84 with a 0.40 false alarm rate gives d′ = 1.25, with 0.16 gives 1.99, and with 0.02 gives 3.05. The arithmetic is why a hit rate reported without its false alarm rate is uninterpretable in principle rather than merely imprecise. The mirror case is worth noticing: when the false alarm rate equals one minus the hit rate, the criterion is exactly zero and the observer is unbiased, which is the only condition under which raw accuracy is a fair summary. Away from it, accuracy is a non-monotone function of criterion at fixed sensitivity, rising to a maximum at the neutral point and falling on both sides, so two conditions with identical memory and different biases can differ in accuracy in either direction.',
      }),
      match('Match each observed pattern to what it most likely reflects.', [
        ['Hit rate and false alarm rate both rise', 'A more liberal criterion with sensitivity unchanged'],
        ['Hit rate rises while the false alarm rate falls', 'A genuine increase in sensitivity'],
        ['Both rates fall', 'A more conservative criterion'],
        ['Accuracy rises while both rates are unreported', 'Nothing that can be determined'],
        ['The curve’s area shrinks and its shape is unchanged', 'A uniform reduction in sensitivity'],
        ['The curve’s asymmetry falls more than its area', 'A selective loss of the recollection component'],
      ], 'The first three rows are the complete decision table for a two-point design and are worth memorising, because between them they cover every reportable result and only one of the three licenses a claim about memory. The fourth row is the commonest publication in the area. The last two rows are what a confidence-rating design buys over a binary one: by tracing the whole curve rather than one point on it, the analysis can distinguish a change in how far apart the distributions are from a change in their shape, and that distinction is what separates a general sensitivity loss from the selective impairment of recollection seen after hippocampal damage. The extra cost is one rating scale, which is why there is little excuse for the binary design.'),
    ],
  },
];
