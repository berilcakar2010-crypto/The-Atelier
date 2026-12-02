import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Neuroscience topic.
 * - D. Purves et al., Neuroscience, 2nd ed. (Sinauer 2001; NCBI Bookshelf
 *   NBK10799): chapter and section titles as listed on the Bookshelf.
 * - OpenStax Biology 2e, chapters 35–36: section titles only; no text from
 *   the book was used (OpenStax asks that its books not be used to train
 *   generative AI).
 * - Original research papers for the key experiments, each checked on
 *   Crossref.
 * Full report: docs/verification/neuroscience.md.
 */

const PURVES_CH: Record<number, string> = {
  1: 'The Organization of the Nervous System', 2: 'Electrical Signals of Nerve Cells', 3: 'Voltage-Dependent Membrane Permeability',
  4: 'Channels and Transporters', 5: 'Synaptic Transmission', 6: 'Neurotransmitters', 7: 'Neurotransmitter Receptors and Their Effects',
  9: 'The Somatic Sensory System', 10: 'Pain', 11: 'Vision: The Eye', 12: 'Central Visual Pathways', 13: 'The Auditory System',
  14: 'The Vestibular System', 15: 'The Chemical Senses', 16: 'Lower Motor Neuron Circuits and Motor Control',
  17: 'Upper Motor Neuron Control of the Brainstem and Spinal Cord', 18: 'Modulation of Movement by the Basal Ganglia',
  19: 'Modulation of Movement by the Cerebellum', 21: 'The Visceral Motor System', 22: 'Early Brain Development',
  23: 'Construction of Neural Circuits', 24: 'Modification of Brain Circuits as a Result of Experience',
  25: 'Plasticity of Mature Synapses and Circuits', 26: 'The Association Cortices', 27: 'Language and Lateralization',
  28: 'Sleep and Wakefulness', 29: 'Emotions', 31: 'Human Memory',
};

const OS_BIO: Record<string, string> = {
  '35.1': 'Neurons and Glial Cells', '35.2': 'How Neurons Communicate', '35.3': 'The Central Nervous System',
  '35.4': 'The Peripheral Nervous System', '35.5': 'Nervous System Disorders', '36.1': 'Sensory Processes',
  '36.2': 'Somatosensation', '36.3': 'Taste and Smell', '36.4': 'Hearing and Vestibular Sensation', '36.5': 'Vision',
};

const P = (id: string, title: string, author: string, doi: string): Reference => ({ id, title, author, url: `https://doi.org/${doi}` });

const AZEVEDO = P('ref-azevedo-2009', 'Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain', 'F. A. C. Azevedo et al., J. Comp. Neurol. 513, 532–541 (2009)', '10.1002/cne.21974');
const VONBARTHELD = P('ref-vonbartheld-2016', 'The search for true numbers of neurons and glial cells in the human brain: a review of 150 years of cell counting', 'C. S. von Bartheld, J. Bahney and S. Herculano-Houzel, J. Comp. Neurol. 524, 3865–3895 (2016)', '10.1002/cne.24040');
const HK49 = P('ref-hodgkin-katz-1949', 'The effect of sodium ions on the electrical activity of the giant axon of the squid', 'A. L. Hodgkin and B. Katz, J. Physiol. 108, 37–77 (1949)', '10.1113/jphysiol.1949.sp004310');
const HH52 = P('ref-hodgkin-huxley-1952', 'A quantitative description of membrane current and its application to conduction and excitation in nerve', 'A. L. Hodgkin and A. F. Huxley, J. Physiol. 117, 500–544 (1952)', '10.1113/jphysiol.1952.sp004764');
const NEHER = P('ref-neher-sakmann-1976', 'Single-channel currents recorded from membrane of denervated frog muscle fibres', 'E. Neher and B. Sakmann, Nature 260, 799–802 (1976)', '10.1038/260799a0');
const DOYLE = P('ref-doyle-1998', 'The structure of the potassium channel: molecular basis of K⁺ conduction and selectivity', 'D. A. Doyle et al., Science 280, 69–77 (1998)', '10.1126/science.280.5360.69');
const HURSH = P('ref-hursh-1939', 'Conduction velocity and diameter of nerve fibers', 'J. B. Hursh, Am. J. Physiol. 127, 131–139 (1939)', '10.1152/ajplegacy.1939.127.1.131');
const FATTKATZ = P('ref-fatt-katz-1952', 'Spontaneous subthreshold activity at motor nerve endings', 'P. Fatt and B. Katz, J. Physiol. 117, 109–128 (1952)', '10.1113/jphysiol.1952.sp004735');
const DELCASTILLO = P('ref-delcastillo-katz-1954', 'Quantal components of the end-plate potential', 'J. del Castillo and B. Katz, J. Physiol. 124, 560–573 (1954)', '10.1113/jphysiol.1954.sp005129');
const HW62 = P('ref-hubel-wiesel-1962', 'Receptive fields, binocular interaction and functional architecture in the cat’s visual cortex', 'D. H. Hubel and T. N. Wiesel, J. Physiol. 160, 106–154 (1962)', '10.1113/jphysiol.1962.sp006837');
const WH63 = P('ref-wiesel-hubel-1963', 'Single-cell responses in striate cortex of kittens deprived of vision in one eye', 'T. N. Wiesel and D. H. Hubel, J. Neurophysiol. 26, 1003–1017 (1963)', '10.1152/jn.1963.26.6.1003');
const BUCKAXEL = P('ref-buck-axel-1991', 'A novel multigene family may encode odorant receptors: a molecular basis for odor recognition', 'L. Buck and R. Axel, Cell 65, 175–187 (1991)', '10.1016/0092-8674(91)90418-X');
const HENNEMAN = P('ref-henneman-1957', 'Relation between size of neurons and their susceptibility to discharge', 'E. Henneman, Science 126, 1345–1347 (1957)', '10.1126/science.126.3287.1345');
const GEORGOPOULOS = P('ref-georgopoulos-1986', 'Neuronal population coding of movement direction', 'A. P. Georgopoulos, A. B. Schwartz and R. E. Kettner, Science 233, 1416–1419 (1986)', '10.1126/science.3749885');
const ALBIN = P('ref-albin-1989', 'The functional anatomy of basal ganglia disorders', 'R. L. Albin, A. B. Young and J. B. Penney, Trends Neurosci. 12, 366–375 (1989)', '10.1016/0166-2236(89)90074-X');
const MARR = P('ref-marr-1969', 'A theory of cerebellar cortex', 'D. Marr, J. Physiol. 202, 437–470 (1969)', '10.1113/jphysiol.1969.sp008820');
const KENNEDY = P('ref-kennedy-1994', 'Netrins are diffusible chemotropic factors for commissural axons in the embryonic spinal cord', 'T. E. Kennedy et al., Cell 78, 425–435 (1994)', '10.1016/0092-8674(94)90421-9');
const SPERRY = P('ref-sperry-1963', 'Chemoaffinity in the orderly growth of nerve fiber patterns and connections', 'R. W. Sperry, PNAS 50, 703–710 (1963)', '10.1073/pnas.50.4.703');
const HENSCH = P('ref-hensch-2005', 'Critical period plasticity in local cortical circuits', 'T. K. Hensch, Nat. Rev. Neurosci. 6, 877–888 (2005)', '10.1038/nrn1787');
const BLISS = P('ref-bliss-lomo-1973', 'Long-lasting potentiation of synaptic transmission in the dentate area of the anaesthetized rabbit following stimulation of the perforant path', 'T. V. P. Bliss and T. Lømo, J. Physiol. 232, 331–356 (1973)', '10.1113/jphysiol.1973.sp010273');
const BIPOO = P('ref-bi-poo-1998', 'Synaptic modifications in cultured hippocampal neurons: dependence on spike timing, synaptic strength, and postsynaptic cell type', 'G. Bi and M. Poo, J. Neurosci. 18, 10464–10472 (1998)', '10.1523/JNEUROSCI.18-24-10464.1998');
const MORRIS = P('ref-morris-1986', 'Selective impairment of learning and blockade of long-term potentiation by an N-methyl-D-aspartate receptor antagonist, AP5', 'R. G. M. Morris, E. Anderson, G. S. Lynch and M. Baudry, Nature 319, 774–776 (1986)', '10.1038/319774a0');
const KANDEL = P('ref-kandel-2001', 'The molecular biology of memory storage: a dialogue between genes and synapses', 'E. R. Kandel, Science 294, 1030–1038 (2001)', '10.1126/science.1067020');
const ZHANG = P('ref-zhang-1994', 'Positional cloning of the mouse obese gene and its human homologue', 'Y. Zhang et al., Nature 372, 425–432 (1994)', '10.1038/372425a0');
const HATTAR = P('ref-hattar-2002', 'Melanopsin-containing retinal ganglion cells: architecture, projections, and intrinsic photosensitivity', 'S. Hattar et al., Science 295, 1065–1070 (2002)', '10.1126/science.1069609');
const LIN = P('ref-lin-1999', 'The sleep disorder canine narcolepsy is caused by a mutation in the hypocretin (orexin) receptor 2 gene', 'L. Lin et al., Cell 98, 365–376 (1999)', '10.1016/S0092-8674(00)81965-0');
const LEDOUX = P('ref-ledoux-2000', 'Emotion circuits in the brain', 'J. E. LeDoux, Annu. Rev. Neurosci. 23, 155–184 (2000)', '10.1146/annurev.neuro.23.1.155');
const SCHULTZ = P('ref-schultz-1997', 'A neural substrate of prediction and reward', 'W. Schultz, P. Dayan and P. R. Montague, Science 275, 1593–1599 (1997)', '10.1126/science.275.5306.1593');
const SCOVILLE = P('ref-scoville-milner-1957', 'Loss of recent memory after bilateral hippocampal lesions', 'W. B. Scoville and B. Milner, J. Neurol. Neurosurg. Psychiatry 20, 11–21 (1957)', '10.1136/jnnp.20.1.11');
const OKEEFE = P('ref-okeefe-1971', 'The hippocampus as a spatial map: preliminary evidence from unit activity in the freely-moving rat', 'J. O’Keefe and J. Dostrovsky, Brain Res. 34, 171–175 (1971)', '10.1016/0006-8993(71)90358-1');
const HAFTING = P('ref-hafting-2005', 'Microstructure of a spatial map in the entorhinal cortex', 'T. Hafting et al., Nature 436, 801–806 (2005)', '10.1038/nature03721');
const POSNER = P('ref-posner-1980', 'Orienting of attention', 'M. I. Posner, Q. J. Exp. Psychol. 32, 3–25 (1980)', '10.1080/00335558008248231');
const MOORE = P('ref-moore-armstrong-2003', 'Selective gating of visual signals by microstimulation of frontal cortex', 'T. Moore and K. M. Armstrong, Nature 421, 370–373 (2003)', '10.1038/nature01341');
const HICKOK = P('ref-hickok-poeppel-2007', 'The cortical organization of speech processing', 'G. Hickok and D. Poeppel, Nat. Rev. Neurosci. 8, 393–402 (2007)', '10.1038/nrn2113');
const NEWSOME = P('ref-newsome-1989', 'Neuronal correlates of a perceptual decision', 'W. T. Newsome, K. H. Britten and J. A. Movshon, Nature 341, 52–54 (1989)', '10.1038/341052a0');
const SALZMAN = P('ref-salzman-1990', 'Cortical microstimulation influences perceptual judgements of motion direction', 'C. D. Salzman, K. H. Britten and W. T. Newsome, Nature 346, 174–177 (1990)', '10.1038/346174a0');
const SHADLEN = P('ref-shadlen-newsome-2001', 'Neural basis of a perceptual decision in the parietal cortex (area LIP) of the rhesus monkey', 'M. N. Shadlen and W. T. Newsome, J. Neurophysiol. 86, 1916–1936 (2001)', '10.1152/jn.2001.86.4.1916');
const WEISKRANTZ = P('ref-weiskrantz-1974', 'Visual capacity in the hemianopic field following a restricted occipital ablation', 'L. Weiskrantz, E. K. Warrington, M. D. Sanders and J. Marshall, Brain 97, 709–728 (1974)', '10.1093/brain/97.1.709');
const OWEN = P('ref-owen-2006', 'Detecting awareness in the vegetative state', 'A. M. Owen et al., Science 313, 1402 (2006)', '10.1126/science.1130197');
const MONTI = P('ref-monti-2010', 'Willful modulation of brain activity in disorders of consciousness', 'M. M. Monti et al., N. Engl. J. Med. 362, 579–589 (2010)', '10.1056/NEJMoa0905370');
const CASAROTTO = P('ref-casarotto-2016', 'Stratification of unresponsive patients by an independently validated index of brain complexity', 'S. Casarotto et al., Ann. Neurol. 80, 718–729 (2016)', '10.1002/ana.24779');
const COGITATE = P('ref-cogitate-2025', 'Adversarial testing of global neuronal workspace and integrated information theories of consciousness', 'Cogitate Consortium, Nature 642, 133–142 (2025)', '10.1038/s41586-025-08888-1');

/** [Purves [chapter, sections][], OpenStax Biology 2e sections, extra papers]. */
type Row = [[number, string[]][], string[], Reference[]?];

const MAP: Record<string, Row> = {
  'neuro-u1-1-1': [[[1, ['The Cellular Components of the Nervous System', 'Neural Systems']]], ['35.1'], [AZEVEDO]],
  'neuro-u1-1-2': [[[1, ['Neural Circuits', 'Neural Systems', 'The Subdivisions of the Central Nervous System', 'The External Anatomy of the Spinal Cord']], [21, ['The Sympathetic Division of the Visceral Motor System', 'The Parasympathetic Division of the Visceral Motor System', 'The Enteric Nervous System']]], ['35.3', '35.4']],
  'neuro-u1-1-3': [[[1, ['Nerve Cells', 'Neuroglial Cells']]], ['35.1'], [VONBARTHELD]],
  'neuro-u1-1-4': [[[1, ['Some Anatomical Terminology', 'The Lateral Surface of the Brain', 'The Midline Sagittal Surface of the Brain', 'The Internal Anatomy of the Brain', 'The Ventricular System', 'The Meninges', 'The Blood Supply of the Brain and Spinal Cord']]], ['35.3']],
  'neuro-u2-2-1': [[[2, ['Electrical Potentials Across Nerve Cell Membranes', 'How Ionic Movements Produce Electrical Signals', 'The Forces that Create Membrane Potentials', 'Electrochemical Equilibrium in an Environment with More Than One Permeant Ion', 'The Ionic Basis of the Resting Membrane Potential']], [4, ['Active Transporters Create and Maintain Ion Gradients', 'Functional Properties of the Na+/K+ Pump']]], ['35.2'], [HK49]],
  'neuro-u2-2-2': [[[2, ['The Ionic Basis of Action Potentials']], [3, ['Ionic Currents Across Nerve Cell Membranes', 'Two Types of Voltage-Dependent Ionic Current', 'Two Voltage-Dependent Membrane Conductances', 'Reconstruction of the Action Potential', 'The Refractory Period']]], ['35.2'], [HH52]],
  'neuro-u2-2-3': [[[4, ['Ion Channels Underlying Action Potentials', 'The Diversity of Ion Channels', 'Voltage-Gated Ion Channels', 'Ligand-Gated Ion Channels', 'Stretch- and Heat-Activated Channels', 'The Molecular Structure of Ion Channels']]], [], [NEHER, DOYLE]],
  'neuro-u2-2-4': [[[3, ['Long-Distance Signaling by Means of Action Potentials', 'Increased Conduction Velocity as a Result of Myelination']]], ['35.2'], [HURSH]],
  'neuro-u3-3-1': [[[5, ['Electrical Synapses', 'Chemical Synapses']]], ['35.2']],
  'neuro-u3-3-2': [[[5, ['Quantal Transmission at Neuromuscular Synapses', 'Release of Transmitters from Synaptic Vesicles', 'Local Recycling of Synaptic Vesicles', 'The Role of Calcium in Transmitter Secretion', 'Molecular Mechanisms of Transmitter Secretion']]], [], [FATTKATZ, DELCASTILLO]],
  'neuro-u3-3-3': [[[7, ['Neurotransmitter Receptors Alter Postsynaptic Membrane Permeability', 'Excitatory and Inhibitory Postsynaptic Potentials', 'Summation of Synaptic Potentials', 'Two Families of Postsynaptic Receptors', 'Glutamate Receptors', 'GABA and Glycine Receptors']]], ['35.2']],
  'neuro-u3-3-4': [[[6, []], [7, ['Cholinergic Receptors', 'Serotonin Receptors', 'Catecholamine Receptors', 'Peptide Receptors']]], ['35.5']],
  'neuro-u4-4-1': [[[9, ['Cutaneous and Subcutaneous Somatic Sensory Receptors']]], ['36.1']],
  'neuro-u4-4-2': [[[11, ['Anatomy of the Eye', 'The Formation of Images on the Retina', 'The Retina', 'Phototransduction', 'Cones and Color Vision', 'Retinal Circuits for Detecting Differences in Luminance']], [12, ['Central Projections of Retinal Ganglion Cells', 'Visual Field Deficits', 'The Columnar Organization of the Striate Cortex', 'The Functional Organization of Extrastriate Visual Areas']]], ['36.5'], [HW62]],
  'neuro-u4-4-3': [[[13, ['Sound', 'The Middle Ear', 'The Inner Ear', 'Hair Cells and the Mechanoelectrical Transduction of Sound Waves', 'Two Kinds of Hair Cells in the Cochlea', 'Integrating Information from the Two Ears']], [14, ['The Otolith Organs: The Utricle and Sacculus', 'The Semicircular Canals', 'Central Vestibular Pathways: Eye, Head, and Body Reflexes']]], ['36.4']],
  'neuro-u4-4-4': [[[9, ['Mechanoreceptors Specialized to Receive Tactile Information', 'Differences in Mechanosensory Discrimination Across the Body Surface', 'The Major Afferent Pathway for Mechanosensory Information: The Dorsal Column-Medial Lemniscus System', 'The Somatic Sensory Cortex']], [10, ['Nociceptors', 'Hyperalgesia and Sensitization', 'Central Pain Pathways: The Spinothalamic Tract', 'Central Regulation of Pain Perception', 'The Placebo Effect']]], ['36.2']],
  'neuro-u4-4-5': [[[15, ['The Olfactory Epithelium and Olfactory Receptor Neurons', 'The Transduction of Olfactory Signals', 'Odorant Receptors and Olfactory Coding', 'The Olfactory Bulb', 'Taste Receptors and the Transduction of Taste Signals', 'Neural Coding in the Taste System']]], ['36.3'], [BUCKAXEL]],
  'neuro-u5-5-1': [[[16, ['The Motor Unit', 'The Regulation of Muscle Force', 'The Spinal Cord Circuitry Underlying Muscle Stretch Reflexes', 'Flexion Reflex Pathways', 'Spinal Cord Circuitry and Locomotion', 'The Lower Motor Neuron Syndrome']]], ['35.4'], [HENNEMAN]],
  'neuro-u5-5-2': [[[17, ['The Primary Motor Cortex: Upper Motor Neurons That Initiate Complex Voluntary Movements', 'Functional Organization of the Primary Motor Cortex', 'The Premotor Cortex', 'Damage to Descending Motor Pathways: The Upper Motor Neuron Syndrome']]], ['35.3'], [GEORGOPOULOS]],
  'neuro-u5-5-3': [[[18, ['Projections to the Basal Ganglia', 'Projections from the Basal Ganglia to Other Brain Regions', 'Circuits within the Basal Ganglia System']]], ['35.5'], [ALBIN]],
  'neuro-u5-5-4': [[[19, ['Organization of the Cerebellum', 'Circuits within the Cerebellum', 'Cerebellar Circuitry and the Coordination of Ongoing Movement', 'Consequences of Cerebellar Lesions']]], ['35.3'], [MARR]],
  'neuro-u6-6-1': [[[22, ['The Initial Formation of the Nervous System: Gastrulation and Neurulation', 'The Molecular Basis of Neural Induction', 'Formation of the Major Brain Subdivisions', 'The Generation of Neuronal Diversity', 'Neuronal Migration']]], []],
  'neuro-u6-6-2': [[[23, ['The Axonal Growth Cone', 'Non-Diffusible Signals for Axon Guidance', 'Diffusible Signals for Axon Guidance: Chemoattraction and Repulsion', 'The Formation of Topographic Maps', 'Trophic Interactions and the Ultimate Size of Neuronal Populations']]], [], [KENNEDY, SPERRY]],
  'neuro-u6-6-3': [[[24, ['Critical Periods', 'Critical Periods in Visual System Development', 'Effects of Visual Deprivation on Ocular Dominance', 'Critical Periods, Cortical Plasticity, and Amblyopia in Humans']]], [], [WH63, HENSCH]],
  'neuro-u6-6-4': [[[25, ['Mechanisms of Synaptic Plasticity in Relatively Simple Invertebrates', 'Mechanisms of Short-Term Synaptic Plasticity in the Mammalian Nervous System', 'Long-Term Synaptic Potentiation', 'Molecular Mechanisms Underlying LTP', 'Long-Term Synaptic Depression']]], [], [BLISS, BIPOO, MORRIS, KANDEL]],
  'neuro-u7-7-1': [[[21, ['Central Control of the Visceral Motor Functions']]], ['35.3'], [ZHANG]],
  'neuro-u7-7-2': [[[28, ['The Circadian Cycle of Sleep and Wakefulness', 'Stages of Sleep', 'Physiological Changes in Sleep States', 'Neural Circuits Governing Sleep', 'Sleep Disorders']]], [], [HATTAR, LIN]],
  'neuro-u7-7-3': [[[29, ['Physiological Changes Associated with Emotion', 'The Integration of Emotional Behavior', 'The Importance of the Amygdala', 'The Relationship between Neocortex and Amygdala']]], [], [LEDOUX, SCHULTZ]],
  'neuro-u7-7-4': [[[31, []]], [], [SCOVILLE, OKEEFE, HAFTING]],
  'neuro-u8-8-1': [[[26, []]], [], [POSNER, MOORE]],
  'neuro-u8-8-2': [[[27, ['Language Is Both Localized and Lateralized', 'Aphasias', 'A Dramatic Confirmation of Language Lateralization', 'Mapping Language Function', 'Sign Language']]], [], [HICKOK]],
  'neuro-u8-8-3': [[[26, []]], [], [NEWSOME, SALZMAN, SHADLEN]],
  'neuro-u8-8-4': [[[28, ['Thalamocortical Interactions']]], [], [WEISKRANTZ, OWEN, MONTI, CASAROTTO, COGITATE]],
};

export function neuroTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [purves, os, extra = []] = row;
  const refs: Reference[] = purves.map(([ch, secs]) => ({
    id: `ref-purves-${ch}-${id}`,
    title: `Neuroscience (2nd ed.), ch. ${ch} ${PURVES_CH[ch]}${secs.length ? `: ${secs.join('; ')}` : ''}`,
    author: 'D. Purves et al. (Sinauer, 2001; NCBI Bookshelf)',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK10799/',
  }));
  if (os.length)
    refs.push({
      id: `ref-os-bio-${id}`,
      title: `Biology 2e: ${os.map((k) => `${k} ${OS_BIO[k]}`).join('; ')}`,
      author: 'OpenStax (CC BY-NC-SA 4.0)',
      url: 'https://openstax.org/details/books/biology-2e',
    });
  return [...refs, ...extra];
}

/** Attaches the section-level sources to each spec. */
export const withNeuroRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? neuroTopicRefs(s.id) }));
