import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const R = 8.314462618;
const RT25 = (R * 298.15) / 1000;

/** Fraction of a group protonated at pH 7.4 for a side chain of the given pKa. */
export const protonatedAt74 = (pka: number) => 1 / (1 + Math.pow(10, 7.4 - pka));
/** Unfolded fraction, in units of 10^-5, for a folding free energy of g kJ/mol at 298.15 K. */
export const unfoldedFraction = (g: number) => {
  const k = Math.exp((-g * 1000) / (R * 298.15));
  return (1e5 * k) / (1 + k);
};
/** Percentage of Vmax reached at a substrate concentration of x times Km. */
export const saturationPercent = (x: number) => (100 * x) / (1 + x);
/** Percentage of Vmax at [S] = Km with a competitive inhibitor of Ki = 20 uM present at i uM. */
export const inhibitedPercent = (i: number) => 100 / (2 + i / 20);
/** Magnitude of the anomeric free energy difference, in kJ/mol at 298.15 K, for a beta percentage of b. */
export const anomerFreeEnergy = (b: number) => RT25 * Math.log(b / (100 - b));
/** Magnitude of the free energy of micellisation, in kJ/mol at 298.15 K, for a critical micelle concentration of c mM. */
export const micelleFreeEnergy = (c: number) => RT25 * Math.log(1000 / c);
/** Melting temperature in degrees Celsius from the %GC rule for a 20-mer in 0.05 M sodium. */
export const gcRuleTm = (gc: number) => 81.5 + 16.6 * Math.log10(0.05) + 0.41 * gc - 30;
/** Yield of 30 PCR cycles, in units of 10^8 copies from one template, at a per-cycle efficiency of e. */
export const pcrYield = (e: number) => Math.pow(e, 30) / 1e8;

export const BIOC_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'bioc-u1-1-1',
    title: 'The Only Side Chain That Titrates',
    intro: 'A general acid–base catalyst has to be able to hand a proton over and take it back at the pH the cell actually keeps.',
    rounds: [
      dial({
        prompt: r`Slide a side chain's $pK_a$ until the fraction protonated at pH 7.4 falls to **0.0383** — the value that makes a residue useful as an acid and as a base.`,
        label: 'side chain pKa', range: [4, 12], step: 0.001, start: 9,
        value: protonatedAt74, target: 0.0382865, tol: 0.002,
        readout: (x) => `pKa = ${x.toFixed(3)} gives ${(100 * protonatedAt74(x)).toFixed(2)} % protonated at pH 7.4`,
        reveal: (x) => `You chose pKa ${x.toFixed(3)}. The answer is 6.0 — histidine.`,
        why: 'The Henderson–Hasselbalch relation makes the protonated fraction 1/(1 + 10^(pH − pKa)), so it is a sigmoid centred on the pKa and essentially saturated one and a half units either side. At pH 7.4 a carboxylate of pKa 4 is 0.04 % protonated and a lysine of pKa 10.53 is 99.93 % protonated: both are fixed charges, useful electrostatically and useless catalytically. Only histidine, near pKa 6, keeps a few per cent of both forms, and a few per cent is plenty when the turnover is a thousand a second. That is why histidine appears in the catalytic triad of every serine protease, in carbonic anhydrase, and as the proton acceptor in haemoglobin’s Bohr effect.',
      }),
      sort('Sort these groups by whether they can act as a general acid–base catalyst at pH 7.4 or are effectively a fixed charge.', ['Titrates usefully near pH 7.4', 'Effectively a fixed charge at pH 7.4'], [
        ['Histidine imidazole, pKa ≈ 6.0', 0],
        ['A cysteine thiol in a lowered-pKa active site, pKa ≈ 7.5', 0],
        ['An aspartate buried in a hydrophobic pocket, pKa ≈ 7.2', 0],
        ['Free aspartate carboxylate, pKa ≈ 3.9', 1],
        ['Lysine side chain, pKa ≈ 10.5', 1],
        ['Arginine guanidinium, pKa ≈ 12.5', 1],
      ], 'Whether a group can do acid–base chemistry at a given pH is decided by how close its pKa is to that pH, and nothing else. More than about two units away and one form is present to better than 99 %, so the group cannot cycle. Note that the first list is not fixed by amino acid identity: a cysteine with a free-solution pKa near 8.3 and an aspartate with one near 3.9 both land in the useful window when their environment shifts them, and environmental shifts of two or three units are common in buried sites. That is why reading catalytic competence off a table of free-amino-acid pKa values gets the wrong answer for exactly the residues that matter.'),
    ],
  },
  {
    id: 'bioc-u1-1-2',
    title: 'How Little Holds a Fold Together',
    intro: 'A protein makes hundreds of favourable interactions and is stable by the margin of two or three of them.',
    rounds: [
      dial({
        prompt: r`Slide the folding free energy until the unfolded fraction reaches **4.17** $\times 10^{-5}$ — about four molecules in a hundred thousand.`,
        label: 'ΔG of unfolding (kJ/mol)', range: [10, 40], step: 0.001, start: 15,
        value: unfoldedFraction, target: 4.17034, tol: 0.05,
        readout: (x) => `ΔG = ${x.toFixed(3)} kJ/mol leaves ${unfoldedFraction(x).toFixed(3)} × 10⁻⁵ unfolded`,
        reveal: (x) => `You chose ${x.toFixed(3)} kJ/mol. The answer is 25.000 kJ/mol, a typical small protein.`,
        why: 'The unfolded fraction is K/(1+K) with K = exp(−ΔG/RT), so it falls by a factor of about fifty for every 10 kJ/mol of added stability. Twenty-five kJ/mol is the middle of the ordinary range for a small protein, and it is worth two or three hydrogen bonds. The reason is cancellation: the fold makes hundreds of hydrogen bonds, but each replaces one the unfolded chain made with water, and immobilising a hundred residues costs 90–180 kJ/mol of conformational entropy at 300 K. What survives is the small difference, which is why a single mutation can abolish a fold and why the unfolded fraction a protease can find is never zero.',
      }),
      order('Put these events in the order a folding polypeptide passes through them, from the newly released chain to the native state.', [
        'A random-coil chain with transient local structure and no persistent contacts',
        'Collapse driven by burial of nonpolar surface, giving a compact molten globule',
        'Formation of native secondary structure elements within the collapsed state',
        'Docking of those elements into the native tertiary packing, through the transition state',
        'The native fold, marginally stable and in exchange with a small unfolded population',
      ], 'The order matters because it says what the rate-determining barrier is. Collapse is fast and driven by the hydrophobic effect, which is why it is detectable within milliseconds and why it precedes most native contacts rather than following them. The slow step is the docking of already-formed elements into their unique packing, which requires finding one arrangement among many and is where the folding funnel is narrowest. The last line is the one most often left out: folding does not end in a single rigid structure but in an equilibrium, and the few molecules in a hundred thousand that are unfolded at any instant are what the cell’s proteases and chaperones act on, which is how protein turnover gets its specificity.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'bioc-u2-2-1',
    title: 'How Slowly an Enzyme Saturates',
    intro: 'A kinetic experiment that never approaches saturation cannot measure the maximal rate, and the hyperbola is why.',
    rounds: [
      dial({
        prompt: r`Slide the substrate concentration, in multiples of $K_m$, until the rate reaches **90 %** of $V_{\max}$.`,
        label: '[S] in multiples of Km', range: [0.1, 20], step: 0.01, start: 1,
        value: saturationPercent, target: 90, tol: 0.5,
        readout: (x) => `[S] = ${x.toFixed(2)} Km gives ${saturationPercent(x).toFixed(2)} % of Vmax`,
        reveal: (x) => `You chose ${x.toFixed(2)} Km. The answer is 9.00 Km — and 99 % would need 99 Km.`,
        why: 'The scaled rate is x/(1+x) with x = [S]/Km, so reaching a fraction f requires x = f/(1−f): nine Km for 90 %, nineteen for 95 %, ninety-nine for 99 %. Saturation is approached hyperbolically, which means the last few per cent cost more substrate than all the rest put together. The experimental consequence is severe and is routinely ignored: a substrate range topping out at half of Km reaches only a third of Vmax, so Vmax has to be obtained by extrapolating a long way beyond the data, and no fitting method can rescue that. Design the range to reach several Km, and if the substrate is insoluble or inhibitory at those concentrations, report kcat/Km instead and say that Vmax was not determined.',
      }),
      match('Match each kinetic constant to what it actually tells you.', [
        ['Km', 'The substrate concentration giving half-maximal rate, read off a saturation curve'],
        ['kcat', 'How many reactions one active site completes per second'],
        ['kcat/Km', 'The apparent second-order rate constant at low substrate, and the basis for comparing enzymes'],
        ['Kd', 'The true dissociation constant of the complex, which equals Km only when turnover is slow'],
        ['Vmax', 'A rate that depends on how much enzyme is in the tube, so it is not a property of the enzyme'],
      ], 'The last two entries are where most errors live. Km = (k−1 + kcat)/k1 while Kd = k−1/k1, so the two coincide only when the complex falls apart far faster than it reacts; for an efficient enzyme Km can exceed Kd substantially, and inferring a binding energy from Km can then be wrong by an order of magnitude. Vmax, meanwhile, is proportional to the enzyme concentration, so quoting it without the enzyme amount conveys nothing transferable — which is why kcat, obtained by dividing it by that amount, is the number that belongs in a table, and kcat/Km is the number that belongs in a comparison.'),
    ],
  },
  {
    id: 'bioc-u2-2-2',
    title: 'What a Competitive Inhibitor Costs',
    intro: 'A competitive inhibitor does not lower the ceiling; it moves the substrate concentration you need to approach it.',
    rounds: [
      dial({
        prompt: r`An enzyme at $[S] = K_m$ meets a competitive inhibitor of $K_i = 20$ µM. Slide the inhibitor concentration until the rate falls to **22.2 %** of $V_{\max}$.`,
        label: 'inhibitor concentration (µM)', range: [0, 200], step: 0.1, start: 0,
        value: inhibitedPercent, target: 22.2222, tol: 0.2,
        readout: (x) => `[I] = ${x.toFixed(1)} µM gives ${inhibitedPercent(x).toFixed(2)} % of Vmax`,
        reveal: (x) => `You chose ${x.toFixed(1)} µM. The answer is 50.0 µM, which makes α = 3.5.`,
        why: 'With α = 1 + [I]/Ki the rate at [S] = Km is 100/(α+1), so 50 µM against a Ki of 20 µM gives α = 3.5 and a rate of 22.2 % instead of 50 %. Note what the dial does not show: Vmax has not moved at all. Raise the substrate to 1 mM and the same inhibitor leaves 88 % of Vmax intact, because enough substrate outcompetes it. That is the defining property of competitive inhibition and it has a direct consequence for drug design — a competitive inhibitor of an enzyme whose substrate accumulates when the enzyme is blocked is fighting a rising concentration, which is why many such inhibitors look potent in a cuvette and disappointing in a cell.',
      }),
      sort('Sort these observations by the mode of inhibition they indicate.', ['Competitive', 'Uncompetitive', 'Irreversible inactivation'], [
        ['Apparent Km rises, Vmax unchanged', 0],
        ['Inhibition is relieved by raising substrate to saturating levels', 0],
        ['Both Vmax and Km fall by the same factor, leaving kcat/Km unchanged', 1],
        ['The inhibitor binds only the enzyme–substrate complex', 1],
        ['Vmax falls progressively with incubation time and is not restored by dialysis', 2],
        ['Activity loss is proportional to the fraction of active sites modified', 2],
      ], 'The three modes are distinguished by which constant moves, and that is an experimental test rather than a definition. Competitive inhibitors raise the apparent Km because they compete for free enzyme; uncompetitive ones scale both constants because they bind the complex; irreversible ones are not an equilibrium at all and lower the effective enzyme concentration, which mimics a falling Vmax with unchanged Km. The last pair of criteria matters practically: a reversible inhibitor’s effect is restored by dialysis or dilution and an irreversible one’s is not, and that single test separates a lead compound that can be dosed from one that permanently consumes its target.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'bioc-u3-3-1',
    title: 'A Fraction of a Kilojoule, Frozen into a Bond',
    intro: 'Glucose in water barely prefers one anomer over the other, and that barely-preference separates bread from wood.',
    rounds: [
      dial({
        prompt: r`Slide the percentage of the $\beta$ anomer at equilibrium until the free energy difference reaches **1.426** kJ/mol.`,
        label: 'percentage β anomer', range: [50, 95], step: 0.01, start: 80,
        value: anomerFreeEnergy, target: 1.42633, tol: 0.02,
        readout: (x) => `${x.toFixed(2)} % β corresponds to ΔG = ${anomerFreeEnergy(x).toFixed(4)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 64.00 % — D-glucose’s own equilibrium.`,
        why: 'A 64:36 ratio is a free energy difference of RT ln(1.778) = 1.43 kJ/mol, which is 0.58 RT and less than a tenth of a hydrogen bond. In free solution this is almost nothing: both anomers are present, they interconvert within minutes through the open chain, and no enzyme need care. What makes it consequential is that forming a glycosidic bond locks the configuration. An α(1→4) chain curls into a helix and is attacked by amylase; a β(1→4) chain lies flat, hydrogen bonds into crystalline microfibrils with the tensile strength of steel per unit mass, and no vertebrate encodes an enzyme for it. A 1.4 kJ/mol preference, frozen, is the difference between a storage granule and the structural material of trees.',
      }),
      match('Match each polysaccharide or glycoconjugate to the structural feature that gives it its function.', [
        ['Cellulose', 'β(1→4) links let the chain lie flat and crystallise into fibrils'],
        ['Glycogen', 'α(1→6) branches every ten residues multiply the non-reducing ends enzymes attack'],
        ['A proteoglycan', 'Dense sulfate charge holds the water that makes cartilage load-bearing'],
        ['An N-linked glycan', 'A branched structure read by lectins, governing folding checks and circulatory lifetime'],
        ['Peptidoglycan', 'Peptide cross-links between sugar chains give a bacterial wall its tensile strength'],
      ], 'Every entry is the same chemistry — sugars joined by acetal links — put to a different use by a difference in linkage or substitution. Two general points follow. First, carbohydrate function is structural information rather than energy in most of these cases: only glycogen is a store, and the rest are materials or signals. Second, the variety is available because sugars can be joined at several positions in either anomeric configuration and can branch, which gives three hexoses over a thousand distinct trisaccharides where three amino acids give six tripeptides. The cost of that capacity is that glycan structure is not templated, so a glycoprotein is a population of related glycoforms rather than one molecule.'),
    ],
  },
  {
    id: 'bioc-u3-3-2',
    title: 'Where a Detergent Starts Aggregating',
    intro: 'Amphiphiles do not dissolve gradually; above a sharp concentration everything extra goes into aggregates.',
    rounds: [
      dial({
        prompt: r`Slide the critical micelle concentration until the free energy of micellisation reaches **17.12** kJ/mol in magnitude.`,
        label: 'critical micelle concentration (mM)', range: [0.01, 10], step: 0.001, start: 5,
        value: micelleFreeEnergy, target: 17.1239, tol: 0.1,
        readout: (x) => `CMC = ${x.toFixed(3)} mM gives |ΔG| = ${micelleFreeEnergy(x).toFixed(3)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(3)} mM. The answer is 1.000 mM.`,
        why: 'Treating micellisation as transfer of a monomer out of water at the CMC gives |ΔG| ≈ RT ln(1/CMC), so a millimolar CMC corresponds to 17 kJ/mol and a micromolar one to 34 — each factor of ten in the CMC is 5.7 kJ/mol, which is roughly two additional CH2 groups at RT ln 3 each. That is why a homologous series of detergents has CMCs falling geometrically with chain length, and why the practical choice of a detergent for solubilising a membrane protein is a choice of chain length: too short and the CMC is so high that dialysis cannot remove it, too long and the micelles are too stable to exchange the protein into a bilayer afterwards.',
      }),
      sort('Sort these amphiphiles by the aggregate their packing geometry favours in water.', ['Micelle', 'Bilayer'], [
        ['A single-tailed detergent such as sodium dodecyl sulfate', 0],
        ['A free fatty acid above its CMC', 0],
        ['A lysophospholipid, with one chain removed', 0],
        ['A diacyl phosphatidylcholine', 1],
        ['A sphingomyelin', 1],
        ['A phosphatidylethanolamine with cholesterol', 1],
      ], 'The packing argument predicts the aggregate from the molecule’s overall shape: one tail with a large head is a cone, which tiles a sphere, and two tails with a comparable head is a cylinder, which tiles a sheet. The prediction is why detergents dissolve membranes and phospholipids make them, and it is quantitative enough to explain the awkward cases — phosphatidylethanolamine has a small head for its two tails, so it is slightly wedge-shaped the other way and favours curvature that bends away from the water, which is what lets it participate in membrane fusion. A lysophospholipid, with one chain cleaved off, becomes cone-shaped and lyses membranes, which is how phospholipase damage does its harm.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'bioc-u4-4-1',
    title: 'A Melting Temperature Is Not a Property of a Sequence',
    intro: 'The composition rule gives a number quickly, and the number is incomplete in two specific ways.',
    rounds: [
      dial({
        prompt: r`Slide the GC content of a 20-mer in 0.05 M Na$^+$ until the $\%$GC rule gives a melting temperature of **50.40** °C.`,
        label: 'GC content (%)', range: [20, 80], step: 0.01, start: 70,
        value: gcRuleTm, target: 50.4029, tol: 0.1,
        readout: (x) => `${x.toFixed(2)} % GC gives Tm = ${gcRuleTm(x).toFixed(3)} °C`,
        reveal: (x) => `You chose ${x.toFixed(2)} % GC. The answer is 50.00 %.`,
        why: 'The rule is Tm = 81.5 + 16.6 log[Na⁺] + 0.41(%GC) − 600/N, so GC content contributes 0.41 °C per per cent and salt contributes 16.6 °C per decade. It is useful for an order of magnitude and wrong in two ways that matter. It knows nothing of sequence order, yet stability comes mostly from stacking between adjacent pairs, so two 20-mers of identical composition can melt four degrees apart. And it has no strand-concentration term, while a real bimolecular melt shifts by a couple of degrees per tenfold dilution — the same duplex whose nearest-neighbour parameters give 22.5 °C at 1 µM is credited with 50.4 °C here. Quote a Tm with its salt and its concentration or do not quote it.',
      }),
      order('Put these steps in the order a duplex passes through them as the temperature is raised past its melting transition.', [
        'A fully base-paired helix with stacked bases and a low absorbance at 260 nm',
        'Fraying at the ends, where a terminal pair has a neighbour on one side only',
        'Opening of the AT-rich interior regions, which have the weaker stacking',
        'Cooperative loss of the remaining helix over a span of a few degrees',
        'Two separated single strands, with absorbance 30–40 % higher',
      ], 'The order is the evidence that melting is cooperative rather than residue-by-residue. Ends go first because a terminal pair is stabilised on one side only, which is also why a mismatch placed near an end is partly relieved by fraying and discriminates poorly. AT-rich regions follow, which is why long genomic DNA melts as a staircase of domains rather than a single step. The middle collapse is sharp for a short duplex because losing part of a helix destabilises what remains, so the population is nearly all helix or all coil with little in between — and the width of that step is fixed by ΔH, which is why a melt broader than the fitted enthalpy allows is evidence of an intermediate.'),
    ],
  },
  {
    id: 'bioc-u4-4-2',
    title: 'What a Five Per Cent Efficiency Loss Costs',
    intro: 'Exponential amplification compounds every per-cycle shortfall, which is why quantitative PCR must measure its own efficiency.',
    rounds: [
      dial({
        prompt: r`Slide the per-cycle efficiency until 30 cycles yield **2.305** $\times 10^8$ copies from a single template, instead of the ideal $10.7 \times 10^8$.`,
        label: 'per-cycle efficiency', range: [1.5, 2], step: 0.0001, start: 2,
        value: pcrYield, target: 2.30467, tol: 0.02,
        readout: (x) => `efficiency ${x.toFixed(4)} gives ${pcrYield(x).toFixed(3)} × 10⁸ copies after 30 cycles`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 1.9000 — a 5 % shortfall.`,
        why: 'Yield is E^n, so a ratio of efficiencies is raised to the power of the cycle count: (1.9/2.0)^30 = 0.21, meaning a 5 % per-cycle loss destroys nearly 80 % of the product after thirty cycles. This is why the ΔΔCt shortcut is risky. It assumes the compared reactions amplify identically, and a target at 1.85 against a reference at 1.98 gives a fold change that drifts with template amount — an artefact that looks exactly like a dose response. The remedy is one dilution series per primer pair: compute the efficiency from the slope, then either match the pairs within a few per cent or correct for the difference explicitly.',
      }),
      match('Match each sequencing or amplification method to the limitation that decides when it is the wrong choice.', [
        ['Sanger sequencing', 'One template at a time, so it cannot survey a population or a genome'],
        ['Short-read massively parallel sequencing', 'No read spans a long repeat, so structural variants stay ambiguous at any depth'],
        ['Single-molecule long reads', 'Indel errors in homopolymers, which coverage averages away less well than substitutions'],
        ['Nanopore sequencing', 'Errors correlated with sequence context, so more coverage does not remove them'],
        ['Quantitative PCR', 'Requires the amplification efficiency to be measured, not assumed, for any comparison'],
      ], 'Each limitation is a property of the method’s physics rather than a defect to be engineered away, and knowing which one applies decides whether a conclusion is safe. Random, independent errors are removed by depth, which is why short reads give excellent variant calls. Errors that are correlated with the sequence are not removed by depth at all, because every read of that site makes the same mistake — so a nanopore consensus can be confidently wrong in a specific context. And a limitation of span, as in the second entry, is not an error rate at all: the data are accurate and simply do not contain the information, which no amount of collecting more of them will supply.'),
    ],
  },
];
