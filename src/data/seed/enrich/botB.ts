import type { Enrichment } from './kit';

const r = String.raw;

/**
 * Botany: Units 5–7 (pharmacognosy, pharmacology, toxicology).
 * For learning only: identification, chemistry, mechanisms, symptoms, history
 * and safety. No preparation, extraction or dosing of any plant.
 */
export const botEnrichB: Record<string, Enrichment> = {
  'bot-u5-5-1': {
    ex: ['Reading a crude drug name', 'A monograph is titled "Digitalis purpureae folium". What does the name tell you?', 'It is the dried leaf (folium) of Digitalis purpurea, foxglove. Pharmacopoeia names give the species and the plant part, because different parts of the same plant can contain very different amounts of active compounds.'],
    x: ['From crude drug to pure compound', 'In 1804 Friedrich Sertürner isolated morphine from opium, the first pure active compound obtained from a plant. Pure compounds allowed precise, consistent medicines and marked the move from herbalism to modern pharmacology.'],
    steps: [
      ['A "crude drug" is…', 'Before purification.', ['Dried, unprocessed plant (or animal) material used as a medicine source', 'An illegal drug', 'A synthetic drug'], 'Crude means unrefined.'],
      ['The word "pharmacognosy" comes from Greek for…', 'pharmakon + gnosis.', ['Drug knowledge', 'Plant growth', 'Poison cure'], 'Knowledge of drugs.'],
    ],
    qs: [
      { stem: 'A 5.0 g sample of dried leaf contains 0.10 g of a marker compound. Percentage content?', skill: 'application', num: 2, tol: 0.01, sol: '0.10/5.0 = 2%.', concept: 'Variability of natural drugs' },
      { stem: 'Two batches of the same species, harvested in different regions, differ in their main compound. Which is the best explanation?', skill: 'transfer', opts: [['Climate, soil, harvest time and genetics (chemotypes) change plant chemistry', 'Correct.'], ['One batch must be fake', 'Not necessarily.'], ['Plant chemistry never varies', 'It varies a lot.'], ['Drying adds compounds', 'No.']], sol: 'Natural variability is why herbal drugs need standardisation.', concept: 'Variability of natural drugs' },
    ],
  },
  'bot-u5-5-2': {
    ex: ['Counting isoprene units', 'Menthol has 10 carbons, a sesquiterpene 15 and β-carotene 40. How many C₅ isoprene units does each contain, and what class is each?', 'Menthol: 10/5 = 2 units, a monoterpene. Sesquiterpene: 3 units. β-carotene: 8 units, a tetraterpene.'],
    x: ['Three main pathways', 'Most secondary metabolites come from three routes: the shikimate pathway (aromatic amino acids, phenolics, many alkaloids), the acetate–malonate pathway (polyketides such as anthraquinones), and the mevalonate and MEP pathways (terpenoids and steroids). Knowing the pathway predicts the structure.'],
    steps: [
      ['How many isoprene units in a C₁₅ sesquiterpene?', 'C₅ units.', 3, '15/5 = 3.'],
      ['Most alkaloids are built from…', 'They contain nitrogen.', ['Amino acids', 'Fatty acids', 'Sugars only'], 'Amino acid precursors.'],
    ],
    qs: [
      { stem: 'A triterpene has how many carbons?', skill: 'application', num: 30, tol: 0.01, sol: '6 isoprene units × 5 = 30.', concept: 'Classifying terpenoids' },
      { stem: 'A new compound contains nitrogen in a ring and is made from tyrosine. Which class is it most likely in?', skill: 'transfer', opts: [['Alkaloids', 'Correct.'], ['Terpenoids', 'No nitrogen, from isoprene.'], ['Flavonoids', 'Phenolic, no ring nitrogen.'], ['Fatty acids', 'No.']], sol: 'Nitrogen from an amino acid points to an alkaloid.', concept: 'Alkaloid precursors' },
    ],
  },
  'bot-u5-5-3': {
    ex: ['Why medicines use alkaloid salts', 'Morphine, quinine and atropine are usually supplied as salts (e.g. sulfate). Why?', 'Alkaloids are bases. The free base is poorly soluble in water, but its salt is ionised and dissolves well, which makes it easier to formulate consistently as tablets or injections in a pharmacy.'],
    x: ['Tropane alkaloids and the eye', 'Atropine and hyoscine block muscarinic acetylcholine receptors. Ophthalmologists still use related drugs to widen the pupil for eye examinations, a medical use of the same effect that gave belladonna its name.'],
    steps: [
      ['What element defines an alkaloid?', 'Basic.', ['Nitrogen', 'Sulfur', 'Phosphorus'], 'Nitrogen.'],
      ['Tropane alkaloids are typical of which family?', 'Nightshades.', ['Solanaceae', 'Lamiaceae', 'Rosaceae'], 'Solanaceae.'],
    ],
    qs: [
      { stem: 'Of 20 herbarium leaf samples, 7 give a positive Dragendorff test. Percentage positive?', skill: 'application', num: 35, tol: 0.1, sol: '7/20 = 35%.', concept: 'Detecting alkaloids' },
      { stem: 'Atropine blocks muscarinic receptors. Which set of signs would you predict in poisoning?', skill: 'transfer', opts: [['Dry mouth, dilated pupils, fast heart rate, hot dry skin, confusion', 'Correct: the anticholinergic toxidrome.'], ['Heavy sweating, tiny pupils, slow heart', 'That is cholinergic excess.'], ['Low blood sugar only', 'No.'], ['No effects', 'No.']], sol: 'Blocking the parasympathetic system removes its "rest and digest" effects.', concept: 'Tropane alkaloids' },
    ],
  },
  'bot-u5-5-4': {
    ex: ['Glycone and aglycone', 'Salicin from willow bark is glucose joined to saligenin. Name the parts and explain why salicin acts only after it is swallowed.', 'Glucose is the glycone; saligenin is the aglycone. In the gut and liver the sugar is removed and saligenin is oxidised to salicylic acid, the active compound. Salicin works as a prodrug.'],
    x: ['Cardiac glycoside structure', 'Cardiac glycosides (from foxglove, oleander) have a steroid aglycone with a lactone ring, plus a chain of sugars. The aglycone binds the Na⁺/K⁺-ATPase; the sugars change how well the molecule is absorbed and how long it lasts.'],
    steps: [
      ['The sugar part of a glycoside is called the…', 'Glyc-one.', ['Glycone', 'Aglycone', 'Lactone'], 'Glycone.'],
      ['Saponins are recognised in the lab because they…', 'Soap-like.', ['Form a lasting foam when shaken with water', 'Turn blue with iodine', 'Smell of almonds'], 'Foam.'],
    ],
    qs: [
      { stem: 'In a screening test, 18 of 24 cassava samples are positive for cyanogenic glycosides. Percentage?', skill: 'application', num: 75, tol: 0.1, sol: '18/24 = 75%.', concept: 'Detecting cyanogenic glycosides' },
      { stem: 'Senna’s anthraquinone glycosides act mainly in the colon, hours after swallowing. Why?', skill: 'transfer', opts: [['Colon bacteria remove the sugars, releasing the active aglycone there', 'Correct.'], ['The stomach activates them at once', 'Then they would act sooner.'], ['They are absorbed in the mouth', 'No.'], ['They act on the brain', 'No.']], sol: 'Glycosides often pass the small intestine intact; bacteria activate them.', concept: 'Anthraquinone glycosides' },
    ],
  },
  'bot-u5-5-5': {
    ex: ['Grapefruit and medicines', 'A pharmacist warns a patient on certain statins not to drink grapefruit juice. Which compounds are responsible and how?', 'Furanocoumarins in grapefruit (such as bergamottin) irreversibly inhibit the enzyme CYP3A4 in the gut wall. Less of the drug is broken down before it reaches the blood, so its level rises and side effects become more likely.'],
    x: ['Anthocyanins as pH indicators', 'Anthocyanins change colour with pH: red in acid, purple near neutral, blue-green in alkaline conditions. Red cabbage juice is a classic indicator, and soil pH affects the colour of some flowers.'],
    steps: [
      ['Tannins taste astringent because they…', 'Dry, puckering feeling.', ['Bind and precipitate proteins', 'Are very sweet', 'Contain nitrogen'], 'They bind salivary proteins.'],
      ['A flavonoid spot travels 2.4 cm while the solvent travels 8.0 cm. Rf?', 'Spot / solvent.', 0.3, '2.4/8.0 = 0.3.'],
    ],
    qs: [
      { stem: 'Anthocyanin solution is red at pH 3. What colour is most likely at pH 11?', skill: 'application', opts: [['Blue-green or yellow', 'Correct.'], ['Deeper red', 'That is more acidic.'], ['Colourless always', 'No.'], ['Black', 'No.']], sol: 'Anthocyanins shift from red to blue-green as pH rises.', concept: 'Flavonoids as pigments' },
      { stem: 'People with low iron are sometimes advised not to drink strong tea with meals. Why?', skill: 'transfer', opts: [['Tea tannins bind non-haem iron and reduce its absorption', 'Correct.'], ['Tea contains no iron', 'Irrelevant.'], ['Caffeine destroys iron', 'No.'], ['Tea increases iron absorption', 'Opposite.']], sol: 'Polyphenols form complexes with iron in the gut.', concept: 'Tannins and absorption' },
    ],
  },
  'bot-u5-5-6': {
    ex: ['Where is the oil?', 'Where is the essential oil stored in peppermint leaves, fennel fruits and orange peel?', 'Peppermint (Lamiaceae): glandular trichomes on the leaf surface. Fennel (Apiaceae): oil ducts (vittae) in the fruit wall. Orange: oil glands (secretory cavities) in the peel. Storage structures are useful identification characters.'],
    x: ['Chemotypes', 'Plants of one species can make different main compounds. Thyme has chemotypes rich in thymol, linalool or geraniol, which smell and act differently. Labels that give only the species may hide big chemical differences.'],
    steps: [
      ['Monoterpenes contain how many carbons?', 'Two isoprene units.', 10, '10.'],
      ['Why should essential oils be kept away from small children?', 'Concentration.', ['They are highly concentrated and some (e.g. camphor, eucalyptus) can cause seizures if swallowed', 'They are harmless', 'They are always sugar-based'], 'Concentrated oils are a known cause of child poisoning.'],
    ],
    qs: [
      { stem: 'Analysis of an 8.0 g oil sample finds 3.2 g of menthol. Percentage menthol?', skill: 'application', num: 40, tol: 0.1, sol: '3.2/8.0 = 40%.', concept: 'Terpenoid classes' },
      { stem: 'A product says "100% natural essential oil". Which conclusion is justified?', skill: 'transfer', opts: [['Nothing about safety: natural oils can be toxic or irritating, especially if swallowed', 'Correct.'], ['It is safe to swallow', 'No.'], ['It contains no terpenoids', 'Essential oils are mostly terpenoids.'], ['It cannot cause allergy', 'It can.']], sol: '"Natural" is not the same as safe.', concept: 'Toxicity of essential oils' },
    ],
  },
  'bot-u5-5-7': {
    ex: ['Calculating ash values', 'A 2.000 g sample of dried root leaves 0.180 g of total ash. Treating the ash with acid leaves 0.040 g. Calculate both values and interpret.', 'Total ash = 0.180/2.000 = 9.0%. Acid-insoluble ash = 0.040/2.000 = 2.0%. Acid-insoluble ash is mostly silica (sand and soil), so a high value points to poor cleaning or deliberate adulteration with soil.'],
    x: ['Beyond the classic tests', 'Modern quality control adds HPTLC or HPLC fingerprints, DNA barcoding, and limits for heavy metals, pesticides, aflatoxins and microbes. A sample can pass identity tests and still fail because of contamination.'],
    steps: [
      ['A 2.5 g sample gives 0.15 g of total ash. Percentage?', 'Ash / sample × 100.', 6, '6%.'],
      ['A 5.00 g sample weighs 4.55 g after drying. Loss on drying (%)?', 'Mass lost / original.', 9, '0.45/5.00 = 9%.'],
    ],
    qs: [
      { stem: 'A 1.5 g sample leaves 0.03 g of acid-insoluble ash. Percentage?', skill: 'application', num: 2, tol: 0.01, sol: '0.03/1.5 = 2%.', concept: 'Calculating ash values' },
      { stem: 'A batch has a normal chemical profile but very high acid-insoluble ash. What is the most likely problem?', skill: 'transfer', opts: [['Contamination with soil or sand', 'Correct.'], ['Substitution with another species', 'Identity looks normal.'], ['Too little drying', 'That is loss on drying.'], ['Nothing', 'It fails the limit.']], sol: 'Acid-insoluble ash measures silica.', concept: 'Purity tests' },
    ],
  },
  'bot-u6-6-1': {
    ex: ['From willow to aspirin', 'Trace the path from willow bark to aspirin.', 'Willow bark contains salicin, which the body converts to salicylic acid. Salicylic acid itself irritated the stomach, so chemists made acetylsalicylic acid (aspirin, marketed 1899), which was better tolerated. A plant compound became a lead that was modified into a better drug.'],
    x: ['The paclitaxel supply problem', 'Paclitaxel (Taxol) was first isolated from the bark of the slow-growing Pacific yew; treating one patient needed bark from several trees. Supply was solved by semi-synthesis from a related compound in renewable needles of the European yew, and later by plant cell culture.'],
    steps: [
      ['Artemisinin, an antimalarial, comes from…', 'Tu Youyou, Nobel Prize 2015.', ['Artemisia annua (sweet wormwood)', 'Cinchona bark', 'Foxglove'], 'Sweet wormwood.'],
      ['Quinine comes from the bark of…', 'South American tree.', ['Cinchona', 'Willow', 'Yew'], 'Cinchona.'],
    ],
    qs: [
      { stem: 'If 25% of a list of 120 essential medicines are plant-derived, how many is that?', skill: 'application', num: 30, tol: 0.01, sol: '0.25 × 120 = 30.', concept: 'Plant-derived drugs' },
      { stem: 'Why do companies often make modified (semi-synthetic) versions of a natural compound rather than use it as found?', skill: 'transfer', opts: [['To improve potency, safety, stability or supply', 'Correct.'], ['Natural compounds never work', 'Many do.'], ['Plants cannot be grown', 'Not the reason.'], ['To make them more toxic', 'No.']], sol: 'Natural products are often leads that are optimised.', concept: 'Natural products as leads' },
    ],
  },
  'bot-u6-6-2': {
    ex: ['Competitive antagonism', 'Atropine blocks muscarinic receptors by occupying the acetylcholine binding site. What happens if the concentration of acetylcholine rises?', 'Because atropine competes for the same site, more acetylcholine can outcompete it and restore some response. This is competitive antagonism: the effect can be overcome by more agonist.'],
    x: ['Narrow therapeutic index', r`The therapeutic index is $TI=TD_{50}/ED_{50}$. Digoxin, from foxglove, has a narrow TI: the toxic level is close to the effective one. That is why prescribed digoxin is monitored with blood tests, and why plant sources are never a safe substitute.`],
    steps: [
      [r`Abstract example: $TD_{50}=200$, $ED_{50}=50$ (same units). TI?`, 'Toxic / effective.', 4, '200/50 = 4.'],
    ],
    qs: [
      { stem: r`Abstract example: $TD_{50}=900$ and $ED_{50}=30$ (same units). TI?`, skill: 'application', num: 30, tol: 0.01, sol: '900/30 = 30.', concept: 'Therapeutic index' },
      { stem: 'Which drug most needs careful monitoring?', skill: 'transfer', opts: [['One with a TI of 2', 'Correct: little margin between effect and toxicity.'], ['One with a TI of 100', 'Wide margin.'], ['Both equally', 'No.'], ['Neither', 'No.']], sol: 'Smaller TI means smaller safety margin.', concept: 'Therapeutic index' },
    ],
  },
  'bot-u6-6-3': {
    ex: ['St John’s wort and the pill', 'A person taking oral contraceptives starts a St John’s wort product. Why might contraception fail?', 'Hyperforin in St John’s wort activates the PXR receptor, which increases production of CYP3A4 and P-glycoprotein. The hormones are broken down and removed faster, their blood levels fall, and they may no longer prevent pregnancy. Always tell a doctor or pharmacist about herbal products.'],
    x: ['Why induction is slow', 'Induction means making more enzyme, which takes days. The effect builds over 1–2 weeks and lasts a similar time after stopping, as the extra enzyme is gradually broken down. Inhibition (as by grapefruit) can act within hours.'],
    steps: [
      ['An enzyme inducer makes the level of a drug it metabolises…', 'More enzyme.', ['Fall', 'Rise', 'Stay the same'], 'Faster breakdown.'],
      ['An enzyme inhibitor makes the level of that drug…', 'Less breakdown.', ['Rise', 'Fall', 'Stay the same'], 'Slower breakdown.'],
    ],
    qs: [
      { stem: 'A drug’s blood level falls from 200 to 120 units after an inducer is started. Percentage fall?', skill: 'application', num: 40, tol: 0.1, sol: '80/200 = 40%.', concept: 'Enzyme induction' },
      { stem: 'A patient on warfarin (an anticoagulant) starts taking ginkgo, which also affects platelets. What kind of interaction is the concern?', skill: 'transfer', opts: [['Pharmacodynamic: additive bleeding risk', 'Correct.'], ['Enzyme induction', 'Not the main concern here.'], ['No interaction is possible', 'Herbs can interact.'], ['Reduced bleeding', 'Opposite.']], sol: 'Two products acting on clotting add their effects.', concept: 'Pharmacodynamic interactions' },
    ],
  },
  'bot-u6-6-4': {
    ex: ['Ranking evidence', 'Rank: (a) a customer testimonial, (b) a single randomised controlled trial, (c) a systematic review of several good trials, (d) a laboratory study on cells.', 'Strongest to weakest for "does it work in people?": (c), (b), (d), (a). Cell studies show possible mechanisms but not effects in people; testimonials have no control group.'],
    x: ['Aristolochic acid: delayed harm', 'In the 1990s a Belgian slimming product had Aristolochia accidentally substituted for another herb. Users developed kidney failure and later urinary-tract cancers, years after exposure. The case shows how misidentification and delayed toxicity escape notice without careful monitoring.'],
    steps: [
      ['Which design best controls for the placebo effect?', 'Blinding and random assignment.', ['Double-blind randomised controlled trial', 'Case report', 'Survey of users'], 'RCT.'],
      ['"Natural" products are always safe.', 'Think of foxglove.', ['False', 'True'], 'Many potent poisons are natural.'],
    ],
    qs: [
      { stem: 'In a trial, 30 of 100 people on a herbal product and 20 of 100 on placebo improve. Difference in percentage points?', skill: 'application', num: 10, tol: 0.01, sol: '30% − 20% = 10 points.', concept: 'Evidence hierarchy' },
      { stem: 'A trial shows one standardised extract works. Does that prove another brand of the same herb works?', skill: 'transfer', opts: [['No: extracts differ in plant part, solvent and content', 'Correct.'], ['Yes, the species is the same', 'Products vary.'], ['Yes, if it is cheaper', 'No.'], ['Only if it is organic', 'No.']], sol: 'Evidence is product-specific.', concept: 'Product specificity of evidence' },
    ],
  },
  'bot-u7-7-1': {
    ex: ['Weighing evidence for two herbs', 'Reviews find that enteric-coated peppermint oil capsules reduce irritable bowel symptoms, but large trials find ginkgo does not prevent dementia. What should a student conclude?', 'Evidence varies by plant and use. Peppermint oil has reasonable trial support for one condition; ginkgo’s memory claims were not supported by large trials. Each claim must be judged on its own evidence.'],
    x: ['Bioavailability', 'A compound must reach its target to act. Curcumin from turmeric is poorly absorbed and quickly metabolised, so lab results often fail in people. Many promising plant compounds stall at this step.'],
    steps: [
      ['A compound active in cells but not absorbed from the gut has low…', 'Reaches the blood.', ['Bioavailability', 'Toxicity', 'Solubility in fat only'], 'Bioavailability.'],
      ['Before using any herbal product with a medicine, you should…', 'Safety first.', ['Ask a doctor or pharmacist', 'Double the medicine', 'Stop the medicine'], 'Interactions are common.'],
    ],
    qs: [
      { stem: 'In a trial, 45% improve on a herb and 20% on placebo. Number needed to treat (NNT) for one extra person to benefit?', skill: 'application', num: 4, tol: 0.01, sol: 'Difference 0.25; NNT = 1/0.25 = 4.', concept: 'Interpreting mixed evidence' },
      { stem: 'Small trials of a herb are positive, but one large well-run trial is negative. Which is the best summary?', skill: 'transfer', opts: [['Evidence is uncertain; the large trial carries more weight', 'Correct.'], ['The herb definitely works', 'Small trials can mislead.'], ['Count trials: more positive wins', 'Quality and size matter.'], ['All trials are worthless', 'No.']], sol: 'Small trials are prone to chance and publication bias.', concept: 'Interpreting mixed evidence' },
    ],
  },
  'bot-u7-7-2': {
    ex: ['Recognising a toxidrome', 'A child is hot, flushed, has dry skin, wide pupils, a fast heart rate and is confused after eating berries. Which toxidrome and which plants are suspects?', 'The anticholinergic toxidrome ("hot as a hare, red as a beet, dry as a bone, blind as a bat, mad as a hatter"). Suspects include deadly nightshade and thorn apple (Datura). Call 112 or the poison centre (114 in Türkiye) at once and keep a sample or photo of the plant.'],
    x: ['Why children are more at risk', 'Children explore with their mouths, have less body mass, and may not report symptoms. Most plant exposures in young children cause mild or no effects, but a few plants are dangerous even in small amounts, so every exposure should be reported to a poison centre.'],
    steps: [
      ['"The dose makes the poison" is attributed to…', '16th-century physician.', ['Paracelsus', 'Linnaeus', 'Darwin'], 'Paracelsus.'],
      ['Tiny pupils, sweating, drooling and slow heart rate suggest…', 'Opposite of anticholinergic.', ['Cholinergic toxidrome', 'Anticholinergic toxidrome', 'No poisoning'], 'Too much acetylcholine effect.'],
    ],
    qs: [
      { stem: 'Of 2000 plant-exposure calls to a poison centre, 85% involve children under 6. How many calls is that?', skill: 'application', num: 1700, tol: 1, sol: '0.85 × 2000 = 1700.', concept: 'Epidemiology of plant poisoning' },
      { stem: 'Most plant exposures in toddlers cause no harm. Why should a poison centre still be called every time?', skill: 'transfer', opts: [['A few plants are dangerous in small amounts and experts can judge the risk quickly', 'Correct.'], ['To induce vomiting at home', 'Not recommended without advice.'], ['Calls are legally required', 'Not the reason.'], ['Because all plants are poisonous', 'No.']], sol: 'Expert triage avoids both panic and missed danger.', concept: 'Recognising toxidromes' },
    ],
  },
  'bot-u7-7-3': {
    ex: ['Cardiac glycoside poisoning', 'Someone mistakes foxglove leaves for comfrey and swallows some. Which symptoms and lab finding would doctors expect, and how is it treated?', 'Nausea and vomiting, slow or irregular heartbeat, and visual changes such as yellow-green halos. Blood potassium is often high, because the Na⁺/K⁺-ATPase is blocked. Hospitals treat severe cases with digoxin-specific antibody fragments.'],
    x: ['Mad honey of the Black Sea', 'Honey from Rhododendron ponticum nectar contains grayanotoxins, which keep sodium channels open. In the eastern Black Sea region of Türkiye this "deli bal" causes poisoning with very slow heart rate and low blood pressure, usually treated successfully in hospital.'],
    steps: [
      ['Cardiac glycosides inhibit which pump?', 'Sodium and potassium.', ['Na⁺/K⁺-ATPase', 'Proton pump', 'Calcium channel'], 'The sodium pump.'],
      ['Which plant contains cardiac glycosides?', 'Shrub with pink flowers, common in gardens in Türkiye.', ['Oleander', 'Mint', 'Rose'], 'Nerium oleander.'],
    ],
    qs: [
      { stem: 'Of 40 reported oleander exposures, 6 needed hospital treatment. Percentage?', skill: 'application', num: 15, tol: 0.1, sol: '6/40 = 15%.', concept: 'Cardiac glycoside plants' },
      { stem: 'Yew hedge clippings are thrown into a horse paddock. Why is this dangerous even though they are dry and brown?', skill: 'transfer', opts: [['Taxine alkaloids remain toxic in dried leaves', 'Correct.'], ['Dry leaves are only a choking risk', 'They are toxic.'], ['Horses never eat yew', 'They do.'], ['Drying makes them harmless', 'No.']], sol: 'Many plant toxins survive drying.', concept: 'Yew poisoning' },
    ],
  },
  'bot-u7-7-4': {
    ex: ['Two hemlocks, two mechanisms', 'Compare poison hemlock (Conium maculatum) and water hemlock (Cicuta).', 'Poison hemlock contains coniine, which acts on nicotinic receptors and causes ascending paralysis; it is the poison of Socrates’ execution. Water hemlock contains cicutoxin, which blocks GABA-A receptors and causes violent seizures. Both are in Apiaceae and resemble edible relatives such as wild carrot and parsnip.'],
    x: ['A name from history', '"Belladonna" means "beautiful lady": the plant’s pupil-widening effect was once used cosmetically. The genus name Atropa refers to Atropos, the Fate who cut the thread of life, a reminder of its toxicity.'],
    steps: [
      ['Cicutoxin causes seizures by blocking…', 'The brain’s main inhibitory receptor.', ['GABA-A receptors', 'Muscarinic receptors', 'Na⁺/K⁺-ATPase'], 'Less inhibition → seizures.'],
      ['Aconitine from monkshood acts on…', 'Keeps them open.', ['Sodium channels', 'Calcium pumps', 'Insulin receptors'], 'Persistent sodium channel activation.'],
    ],
    qs: [
      { stem: 'In a case series of 50 Datura exposures, 42 had dilated pupils. Percentage?', skill: 'application', num: 84, tol: 0.1, sol: '42/50 = 84%.', concept: 'Identifying nightshade' },
      { stem: 'A hiker digs up a "wild parsnip" root near a stream and later has seizures. Which plant is the main suspect?', skill: 'transfer', opts: [['Water hemlock (Cicuta)', 'Correct: streamside Apiaceae, seizures.'], ['Foxglove', 'Heart, not seizures.'], ['Deadly nightshade', 'Anticholinergic signs.'], ['Mint', 'No.']], sol: 'Habitat, family and symptoms point to Cicuta.', concept: 'Water hemlock' },
    ],
  },
  'bot-u7-7-5': {
    ex: ['Why Dieffenbachia hurts', 'A toddler bites a Dieffenbachia leaf and cries, drooling, with a swollen mouth. Explain.', 'The leaf holds raphides, needle-like crystals of calcium oxalate in special cells that fire them out when chewed. They pierce the mouth lining and cause pain and swelling. Effects are usually local, but swelling must be watched in case it affects breathing.'],
    x: ['Pyrrolizidine alkaloids: slow damage', 'Comfrey, ragwort and some borage relatives contain pyrrolizidine alkaloids, which the liver converts into reactive compounds. Repeated small exposures, for example from contaminated grain or teas, can block small liver veins over weeks or months, so the cause is easily missed.'],
    steps: [
      ['Ricin damages cells by inactivating…', 'Protein synthesis.', ['Ribosomes', 'Mitochondria', 'Cell walls'], 'A ribosome-inactivating protein.'],
      ['Raphides are crystals of…', 'Also in kidney stones.', ['Calcium oxalate', 'Sodium chloride', 'Silica'], 'Calcium oxalate.'],
    ],
    qs: [
      { stem: 'Of 300 houseplant exposures, 120 involve oxalate-containing plants. Percentage?', skill: 'application', num: 40, tol: 0.1, sol: '120/300 = 40%.', concept: 'Calcium oxalate' },
      { stem: 'Why are pyrrolizidine alkaloid poisonings harder to spot than raphide injuries?', skill: 'transfer', opts: [['Damage is delayed and builds up in the liver with repeated exposure', 'Correct.'], ['They cause instant pain', 'That is raphides.'], ['They are not toxic', 'They are.'], ['They only affect the skin', 'No.']], sol: 'Chronic, delayed toxicity hides the link to the cause.', concept: 'Pyrrolizidine toxicity' },
    ],
  },
  'bot-u7-7-6': {
    ex: ['Wild garlic and its look-alikes', 'A forager picks "wild garlic" (Allium ursinum) in spring. Which look-alikes are dangerous, and why is the smell test unreliable?', 'Lily of the valley (cardiac glycosides) and autumn crocus (colchicine) grow in similar places with similar leaves. Once your hands smell of garlic, every leaf seems to smell of garlic, so smell alone is unreliable. Check each leaf individually with several features, and when in doubt, leave it.'],
    x: ['Folk tests do not work', 'Ideas such as "if animals eat it, it is safe", "poisons taste bitter" or "silver turns black" are false. Birds eat berries that are toxic to people, and some deadly plants taste mild. Only expert identification using several features is reliable.'],
    steps: [
      ['Which "test" reliably shows a wild plant is safe to eat?', 'Think about folk tests.', ['None: only confident expert identification', 'Animals eating it', 'A mild taste'], 'No shortcut test exists.'],
      ['After a suspected plant poisoning, you should first…', 'Emergency number.', ['Call 112 or the poison centre (114 in Türkiye) and keep a sample or photo', 'Make the person vomit', 'Wait for symptoms'], 'Get expert help at once.'],
    ],
    qs: [
      { stem: 'An identification app is 90% accurate. Out of 20 identifications, how many would you expect to be wrong?', skill: 'application', num: 2, tol: 0.01, sol: '10% of 20 = 2.', concept: 'Safe foraging reasoning' },
      { stem: 'Given that app accuracy, is an app identification enough to decide that a plant is safe to eat?', skill: 'transfer', opts: [['No: one wrong answer in ten could be fatal, so confirm with an expert or do not eat it', 'Correct.'], ['Yes, 90% is high', 'Not for a life-or-death decision.'], ['Yes, if two apps agree', 'Still not enough.'], ['Only for berries', 'No.']], sol: 'When the cost of an error is severe, high accuracy is not enough.', concept: 'Look-alikes' },
    ],
  },
};
