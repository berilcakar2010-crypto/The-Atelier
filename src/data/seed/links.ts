/**
 * Extra simulation links added to seed topics after the first release.
 * Applied to fresh seeds and merged into saved data by `applySeedPack`.
 */
export const SIM_LINKS: Record<string, string[]> = {
  'bio-u3-enzyme-catalysis': ['catalase-foam'],
  'bio-u3-3-1': ['catalase-foam'],
  'bio-u3-3-3': ['catalase-foam'],
  'bio-u2-2-5': ['potato-osmosis'],
  'bio-u2-2-8': ['potato-osmosis'],
  'bio-u2-2-9': ['potato-osmosis'],
  'bio-u6-6-1': ['gel-electrophoresis'],
  'bio-u6-6-8': ['gel-electrophoresis'],
  'stats-u3-3-3': ['bead-sampling'],
  'stats-u3-3-4': ['bead-sampling'],
  'stats-u5-5-1': ['bead-sampling'],
  'stats-u5-5-4': ['bead-sampling'],
  'stats-u5-5-5': ['bead-sampling'],
  'calc-u2-2-1': ['filling-flask'],
  'calc-u4-4-1': ['filling-flask'],
  'calc-u4-4-4': ['filling-flask'],
  'calc-u4-4-5': ['filling-flask'],
};


/** Second set of practicals: practical id → topic ids (shown in each topic's Visual exploration tab). */
export const PRACTICAL_LINKS_2: Record<string, string[]> = {
  'leaf-discs': ['bio-u3-3-5', 'bot-u3-3-1'],
  'yeast-respiration': ['bio-u3-3-6', 'bio-u3-3-4'],
  'root-tip-mitosis': ['bio-u4-4-6', 'bio-u4-4-7', 'bot-u1-1-2'],
  'fly-cross': ['bio-u5-5-3', 'bio-u5-5-4', 'bio-u5-5-6', 'stats-u8-8-3'],
  'agar-cubes': ['bio-u2-2-3', 'bio-u2-2-6'],
  transformation: ['bio-u6-6-8', 'bio-u6-6-5'],
  'mark-recapture': ['bio-u8-8-3', 'bio-u8-8-4', 'stats-u3-3-3'],
  'leaf-chromatography': ['bot-u3-3-1', 'bio-u3-3-5', 'bot-u5-5-7'],
  potometer: ['bot-u3-3-2', 'bot-u2-2-3'],
  'stomatal-peel': ['bot-u2-2-3', 'bot-u1-1-3', 'bot-u3-3-2'],
  'gibberellin-assay': ['bot-u3-3-5', 'bot-u2-2-5'],
  'dichotomous-key': ['bot-u4-4-6', 'bot-u4-4-1', 'bot-u4-4-4'],
  'newton-cooling': ['calc-u7-7-8', 'calc-u7-7-1', 'calc-u7-7-6'],
  'open-box': ['calc-u5-5-10', 'calc-u5-5-11'],
  'euler-hand': ['calc-u7-7-5', 'calc-u7-7-4'],
  'taylor-tuner': ['calc-u10-10-11', 'calc-u10-10-12', 'calc-u10-10-14'],
  'ramp-motion': ['calc-u4-4-2', 'calc-u8-8-2'],
  'ruler-drop': ['stats-u7-7-8', 'stats-u7-7-9', 'stats-u1-1-7'],
  'paper-helicopter': ['stats-u3-3-5', 'stats-u3-3-6', 'stats-u2-2-8'],
  'candy-chi-square': ['stats-u8-8-2', 'stats-u8-8-3', 'stats-u8-8-1'],
  'buffon-needle': ['stats-u4-prob-4-2', 'stats-u4-prob-4-3'],
  'arm-span': ['stats-u2-2-6', 'stats-u2-2-7', 'stats-u2-2-8'],
  'truth-table': ['phil-u8-8-1', 'phil-u1-1-2', 'phil-u1-1-3'],
  'trolley-lab': ['phil-u7-7-1', 'phil-u7-7-2', 'phil-u7-7-5', 'phil-u1-1-4'],
  'veil-of-ignorance': ['phil-u7-7-6', 'phil-u1-1-4'],
};

for (const [sim, nodes] of Object.entries(PRACTICAL_LINKS_2)) {
  for (const n of nodes) SIM_LINKS[n] = [...(SIM_LINKS[n] ?? []), sim];
}

/** Third set of practicals (V2 priority courses): practical id → topic ids. */
export const PRACTICAL_LINKS_3: Record<string, string[]> = {
  'pendulum-g': ['cm-u5-5-1', 'cm-u1-1-2'],
  'spring-k': ['cm-u5-5-1', 'cm-u2-2-3'],
  'friction-ramp': ['cm-u1-1-3'],
  'photoelectric-h': ['qm-u1-1-2', 'qm-u1-1-1'],
  'electron-diffraction': ['qm-u1-1-3', 'qm-u1-1-4'],
  'photon-polarisers': ['qm-u8-8-1', 'qm-u4-4-4', 'qm-u6-6-2'],
  'resting-potential-k': ['neuro-u2-2-1', 'neuro-u2-2-3'],
  'nerve-conduction': ['neuro-u2-2-4', 'neuro-u1-1-1', 'neuro-u5-5-1'],
  'two-point-threshold': ['neuro-u4-4-4', 'neuro-u4-4-1'],
  'lif-fi-curve': ['cns-u5-5-1', 'cns-u2-2-1'],
  'tm-paired-pulse': ['cns-u7-7-1', 'cns-u8-8-1', 'cns-u8-8-2'],
  'spike-threshold': ['cns-u18-18-1', 'cns-u14-14-2'],
  'float-drift': ['prog-u1-1-3', 'prog-u2-2-3'],
  'search-race': ['prog-u1-1-1', 'prog-u4-4-4', 'prog-u5-5-4'],
  'euler-convergence': ['prog-u8-8-3', 'prog-u7-7-2', 'prog-u8-8-1'],
  'mc-pi': ['sci-u5-5-2', 'sci-u5-5-1'],
  'rk-order': ['sci-u4-4-1', 'sci-u4-4-2', 'sci-u8-8-4'],
  'fit-decay': ['sci-u7-7-1', 'sci-u7-7-2'],
  'knn-k': ['ml-u4-4-2', 'ml-u1-1-4', 'ml-u1-1-2'],
  'gd-rate': ['ml-u3-3-2', 'ml-u3-3-1', 'ml-u9-9-4'],
  'pr-threshold': ['ml-u5-5-2', 'ml-u5-5-3'],
  'power-n': ['rm-u5-5-3', 'rm-u10-10-2', 'rm-u2-2-2'],
  'peeking': ['rm-u7-7-2', 'rm-u10-10-2', 'rm-u4-4-1'],
  'reliability-r': ['rm-u5-5-4', 'rm-u6-6-1'],
  'radiocarbon': ['wh-u1-1-1', 'wh-u1-1-3', 'wh-u1-1-2'],
  'tree-rings': ['wh-u1-1-4', 'wh-u4-4-3', 'wh-u2-2-1'],
  'source-survival': ['wh-u2-2-1', 'wh-u3-3-1', 'wh-u5-5-4', 'wh-u8-8-3'],
  'validity-table': ['hp-u11-11-2', 'hp-u11-11-1', 'hp-u1-1-4'],
  'iterated-dilemma': ['hp-u7-7-1', 'hp-u3-3-3'],
  'condorcet-jury': ['hp-u7-7-2', 'hp-u12-12-4'],
  'power-iteration': ['la-u6-6-1', 'la-u6-6-5', 'la-u8-8-1'],
  'hilbert-condition': ['la-u2-2-2', 'la-u2-2-4', 'la-u1-1-1'],
  'pagerank-surfer': ['la-u6-6-5', 'la-u6-6-3'],
  'steinmetz-volume': ['mvc-u6-6-4', 'mvc-u6-6-1'],
  'gd-condition': ['mvc-u5-5-1', 'mvc-u4-4-3', 'mvc-u3-3-4'],
  'green-polygon': ['mvc-u8-8-1', 'mvc-u7-7-3', 'mvc-u8-8-2'],
  'lotka-volterra': ['de-u4-4-3', 'de-u4-4-1', 'de-u3-3-3'],
  'resonance': ['de-u2-2-5', 'de-u2-2-3'],
  'sir-final-size': ['de-u1-1-1', 'de-u4-4-1', 'de-u1-1-3'],
  'birthday-match': ['pt-u1-1-3', 'pt-u1-1-2', 'pt-u7-7-2'],
  'clt-dice': ['pt-u7-7-3', 'pt-u6-6-2', 'pt-u3-3-1'],
  'gamblers-ruin': ['pt-u8-8-4', 'pt-u8-8-2', 'pt-u2-2-3'],
  'prime-sieve': ['fm-u3-3-1', 'fm-u1-1-4'],
  'euclid-steps': ['fm-u3-3-1', 'fm-u4-4-2', 'fm-u1-1-5'],
  'compound-e': ['fm-u4-4-2', 'fm-u4-4-4', 'fm-u3-3-3'],
  'necklace-count': ['aa-u3-3-1', 'aa-u1-1-1'],
  'primitive-roots': ['aa-u1-1-3', 'aa-u5-5-2', 'aa-u1-1-5'],
  'commuting-pairs': ['aa-u2-2-2', 'aa-u1-1-4', 'aa-u1-1-2'],
  'prime-race': ['nt-u1-1-4', 'nt-u2-2-1'],
  'coprime-chance': ['nt-u1-1-2', 'nt-u3-3-1', 'nt-u1-1-3'],
  'fermat-liars': ['nt-u2-2-4', 'nt-u2-2-3', 'nt-u4-4-3'],
  'finite-topologies': ['top-u1-1-1', 'top-u1-1-4'],
  'cantor-dimension': ['top-u3-3-2', 'top-u3-3-1'],
  'hamming-decoder': ['top-u4-4-3', 'top-u4-4-1'],
};

for (const [sim, nodes] of Object.entries(PRACTICAL_LINKS_3)) {
  for (const n of nodes) SIM_LINKS[n] = [...(SIM_LINKS[n] ?? []), sim];
}
