import type { BenchSpec } from '../types';
import { curve, match, order, pick, sort, tune } from './helpers';

/**
 * One bench per Botanics topic, Units 5–7 (pharmacognosy, phytopharmacology,
 * medicinal and poisonous plants). Toxicology rounds practise recognition,
 * mechanism and safe action only: no preparation, extraction or dosing.
 */
export const BOT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5: Pharmacognosy ---------------- */
  {
    id: 'bot-u5-5-1',
    title: 'Crude Drug Bench',
    intro: 'Read a pharmacopoeia shelf: which plant part, and what the label promises.',
    rounds: [
      match('Match each Latin drug name to the plant part.', [
        ['Folium', 'Leaf'],
        ['Radix', 'Root'],
        ['Cortex', 'Bark'],
        ['Flos', 'Flower'],
        ['Fructus', 'Fruit'],
        ['Semen', 'Seed'],
      ], 'Pharmacopoeia titles name species and part, because different parts of one plant differ completely in content.'),
      sort('Which plant part is the crude drug?', ['Leaf', 'Root or rhizome', 'Bark', 'Flower'], [
        ['Senna', 0], ['Peppermint', 0], ['Valerian', 1], ['Ginger', 1], ['Cinchona', 2], ['Willow', 2], ['Chamomile', 3],
      ], 'Knowing the part matters: willow bark contains salicin while its leaves are not the drug.'),
      pick('Which factors change how much active compound a herb contains?', [
        ['Genetics (chemotype)', true], ['Season and time of harvest', true], ['Which part of the plant is used', true], ['Drying and storage', true], ['The colour of the packaging', false],
      ], 'Variability is the central problem of natural drugs, and the reason for standardisation and testing.'),
    ],
  },
  {
    id: 'bot-u5-5-2',
    title: 'Biosynthesis Bench',
    intro: 'Trace each compound back to the pathway that built it.',
    rounds: [
      sort('Which pathway builds each class?', ['Shikimate', 'Acetate–malonate', 'Mevalonate / MEP', 'Amino acids'], [
        ['Lignin', 0], ['Coumarins', 0], ['Anthraquinones of senna', 1], ['Fatty acids', 1], ['Essential oils', 2], ['Steroid cores', 2], ['Tropane alkaloids', 3], ['Indole alkaloids', 3],
      ], 'Four routes from primary metabolism account for almost every plant drug.'),
      match('Match each alkaloid to its amino-acid precursor.', [
        ['Atropine', 'Ornithine'],
        ['Morphine', 'Tyrosine'],
        ['Vincristine', 'Tryptophan'],
        ['Coniine', 'Lysine / acetate route'],
      ], 'Knowing the precursor predicts the ring system and the plants likely to contain it.'),
      tune({
        prompt: 'Terpenoids are built from C₅ isoprene units. Set the number of units so the compound has **15 carbons** (a sesquiterpene).',
        control: { label: 'Isoprene units', min: 1, max: 10, step: 1, start: 2 },
        value: (n) => 5 * n,
        target: 15,
        tolerance: 0.5,
        readout: (n) => `Carbons: ${5 * n}`,
        reveal: (n) => `${n} units × C₅ = C${5 * n}. A sesquiterpene such as artemisinin is C₁₅, so it takes 3 units.`,
        why: 'Mono = 2 units (C₁₀), sesqui = 3 (C₁₅), di = 4 (C₂₀), tri = 6 (C₃₀), tetra = 8 (C₄₀). Counting carbons classifies a terpenoid at a glance.',
      }),
    ],
  },
  {
    id: 'bot-u5-5-3',
    title: 'Alkaloid Bench',
    intro: 'Sort the alkaloids by ring system, then place them in their plants.',
    rounds: [
      sort('Which class does each alkaloid belong to?', ['Tropane', 'Isoquinoline', 'Indole', 'Purine'], [
        ['Atropine', 0], ['Scopolamine', 0], ['Morphine', 1], ['Berberine', 1], ['Strychnine', 2], ['Reserpine', 2], ['Caffeine', 3], ['Theobromine', 3],
      ], 'The ring system groups alkaloids by biosynthesis and often by the kind of effect they have.'),
      match('Match each alkaloid to its source plant.', [
        ['Atropine', 'Deadly nightshade'],
        ['Morphine', 'Opium poppy'],
        ['Quinine', 'Cinchona bark'],
        ['Nicotine', 'Tobacco'],
        ['Coniine', 'Poison hemlock'],
      ], 'Alkaloid classes cluster in families: tropanes in the Solanaceae, isoquinolines in the Papaveraceae.'),
      pick('Which statements about alkaloids are correct?', [
        ['They contain nitrogen, usually in a ring', true], ['They are usually basic and form salts with acids', true], ['They are often bitter, which deters herbivores', true], ['Every alkaloid is a poison at every dose', false], ['They are usually stored in the vacuole', true],
      ], 'Caffeine, quinine and codeine are alkaloids used safely at the right dose: the dose and the context decide.'),
    ],
  },
  {
    id: 'bot-u5-5-4',
    title: 'Glycoside Bench',
    intro: 'Split sugar from aglycone and see what each class does.',
    rounds: [
      sort('Which class of glycoside?', ['Cardiac', 'Anthraquinone', 'Saponin', 'Cyanogenic'], [
        ['Digitoxin', 0], ['Oleandrin', 0], ['Sennosides', 1], ['Aloin', 1], ['Glycyrrhizin', 2], ['Ginsenosides', 2], ['Amygdalin', 3], ['Linamarin', 3],
      ], 'The aglycone names the class: steroid-lactone, anthraquinone, triterpene or steroid, nitrile.'),
      match('Match each class to its laboratory test or sign.', [
        ['Saponins', 'Stable soapy foam when shaken with water'],
        ['Anthraquinones', 'Red colour in the Borntraeger test'],
        ['Cardiac glycosides', 'Keller–Kiliani test for deoxy sugars'],
        ['Cyanogenic glycosides', 'Picrate paper turns red-brown over crushed, moist tissue'],
      ], 'Class tests are quick screens; chromatography then says which compound.'),
      order('Order what happens to a senna glycoside after it is swallowed.', ['The glycoside passes the small intestine unchanged', 'It reaches the colon', 'Gut bacteria split off the sugars', 'The active aglycone stimulates the colon wall'], 'The sugar is what delays activation until the colon, which is why senna acts after about 8–12 hours.'),
    ],
  },
  {
    id: 'bot-u5-5-5',
    title: 'Phenolic Bench',
    intro: 'Precipitate some protein, then test a pigment against pH.',
    rounds: [
      sort('Which group does each compound belong to?', ['Simple phenolic / coumarin', 'Flavonoid', 'Tannin'], [
        ['Salicylic acid', 0], ['Rosmarinic acid', 0], ['Bergapten (a furanocoumarin)', 0], ['Quercetin', 1], ['Rutin', 1], ['Anthocyanins', 1], ['Gallotannins of oak galls', 2], ['Proanthocyanidins of tea', 2],
      ], 'All come from the shikimate pathway, but they differ in size and in what they do.'),
      match('Match each phenolic property to its consequence.', [
        ['Tannins precipitate proteins', 'Astringent taste; used to tan leather'],
        ['Furanocoumarins are phototoxic', 'Sap plus sunlight burns the skin'],
        ['Anthocyanins change with pH', 'Red cabbage juice works as an indicator'],
        ['Tannins chelate metal ions', 'Strong tea reduces iron absorption'],
      ], 'Each effect follows directly from the chemistry: many hydroxyls, aromatic rings, large size.'),
      pick('Which cautions about phenolics are sound?', [
        ['Wear gloves and keep skin covered when cutting giant hogweed', true], ['Wash sap off the skin and keep it out of the sun', true], ['Test-tube antioxidant activity proves a health benefit in people', false], ['Tannin-rich drinks can interfere with absorbing iron and some medicines', true], ['Furanocoumarins in grapefruit can affect how medicines are metabolised', true],
      ], 'Phenolics are useful and real, but test-tube activity is not a clinical result.'),
    ],
  },
  {
    id: 'bot-u5-5-6',
    title: 'Essential Oil Bench',
    intro: 'Find where a plant keeps its oil, and what the oil is made of.',
    rounds: [
      match('Match each oil component to its plant.', [
        ['Menthol', 'Peppermint'],
        ['Thymol', 'Thyme'],
        ['1,8-Cineole', 'Eucalyptus'],
        ['Eugenol', 'Clove'],
        ['Anethole', 'Anise'],
      ], 'Most are monoterpenes; eugenol and anethole are phenylpropanoids from the shikimate route.'),
      sort('Where is the oil stored?', ['Glandular trichomes', 'Oil ducts in fruits', 'Cavities in peel or leaf'], [
        ['Peppermint leaf', 0], ['Sage leaf', 0], ['Fennel fruit', 1], ['Caraway fruit', 1], ['Orange peel', 2], ['Eucalyptus leaf', 2],
      ], 'Secretory structures are family characters, and they are how a powdered herb is identified under the microscope.'),
      tune({
        prompt: 'Steam distillation of **250 g** of dried herb gives an oil yield. Set the mass of oil collected so the yield is **1.2% w/w**.',
        control: { label: 'Oil collected (g)', min: 0, max: 10, step: 0.1, start: 0.5, unit: 'g' },
        value: (m) => (m / 250) * 100,
        target: 1.2,
        tolerance: 0.05,
        readout: (m) => `Yield: ${((m / 250) * 100).toFixed(2)}% w/w`,
        reveal: (m) => `${m.toFixed(1)} g from 250 g is ${((m / 250) * 100).toFixed(2)}%. A 1.2% yield needs 3.0 g.`,
        why: 'Yield = mass of oil ÷ mass of herb × 100. Monographs set a minimum yield, because a low yield means poor material or poor storage.',
      }),
    ],
  },
  {
    id: 'bot-u5-5-7',
    title: 'Quality Control Bench',
    intro: 'Run a batch through identity, purity and assay, and decide whether it passes.',
    rounds: [
      sort('Which question does each test answer?', ['Identity', 'Purity', 'Strength (assay)'], [
        ['Powder microscopy', 0], ['TLC fingerprint against a reference', 0], ['DNA barcoding', 0], ['Acid-insoluble ash', 1], ['Loss on drying', 1], ['Aflatoxin test', 1], ['% sennosides by HPLC', 2],
      ], 'Three questions in order: is it the right plant, is anything else in it, and is there enough of the active?'),
      order('Order a quality check on an incoming batch.', ['Check the label: species, part, batch', 'Examine the whole and powdered drug (macroscopy, microscopy)', 'Run a TLC fingerprint against a reference', 'Test purity: ash, loss on drying, contaminants', 'Assay the active or marker compound', 'Release or reject the batch'], 'Identity first: there is no point assaying the wrong plant.'),
      tune({
        prompt: 'A **5.00 g** sample leaves ash after burning. The monograph allows at most **6.0%** total ash. Set the ash mass so the batch comes out at exactly **7.0%** (a fail).',
        control: { label: 'Ash remaining (g)', min: 0, max: 1, step: 0.01, start: 0.1, unit: 'g' },
        value: (m) => (m / 5) * 100,
        target: 7,
        tolerance: 0.2,
        readout: (m) => `Total ash: ${((m / 5) * 100).toFixed(1)}%`,
        reveal: (m) => `${m.toFixed(2)} g from 5.00 g is ${((m / 5) * 100).toFixed(1)}%. 7.0% needs 0.35 g, which is over the 6.0% limit, so the batch fails.`,
        why: 'Ash is the inorganic residue. A high value, especially acid-insoluble ash, usually means soil or sand in the material.',
        plot: {
          x: [0, 1],
          y: [0, 20],
          xLabel: 'ash mass (g)',
          yLabel: 'total ash (%)',
          series: () => [curve((m) => (m / 5) * 100, 0, 1, 40)],
          dots: (m) => [[m, (m / 5) * 100]],
          guides: [6, 7],
        },
      }),
    ],
  },

  /* ---------------- Unit 6: Phytopharmacology ---------------- */
  {
    id: 'bot-u6-6-1',
    title: 'Plant to Medicine Bench',
    intro: 'Follow eight molecules from a plant to a pharmacy shelf.',
    rounds: [
      match('Match each plant to the drug that came from it.', [
        ['White willow', 'Aspirin (via salicin)'],
        ['Foxglove', 'Digoxin'],
        ['Cinchona bark', 'Quinine'],
        ['Madagascar periwinkle', 'Vincristine'],
        ['Pacific yew', 'Paclitaxel'],
        ['Sweet wormwood', 'Artemisinin'],
      ], 'Each came by a different route: tradition, careful observation, screening and chance.'),
      sort('Which route of discovery?', ['Followed traditional use', 'Random screening', 'Chance observation'], [
        ['Artemisinin from an old Chinese text', 0], ['Willow bark for fever', 0], ['Paclitaxel from a plant-screening programme', 1], ['Vinca alkaloids found while looking for a diabetes drug', 2],
      ], 'Natural-product discovery still uses all three routes.'),
      order('Order the steps from a promising plant to an approved medicine.', ['Collect and identify the plant (keep a voucher)', 'Extract and isolate the active compound', 'Test activity and toxicity in the laboratory', 'Secure a sustainable supply or semi-synthesis', 'Run clinical trials', 'Approval and monitoring'], 'Supply and sustainability are part of the problem, not an afterthought: yew bark could never have supplied paclitaxel.'),
    ],
  },
  {
    id: 'bot-u6-6-2',
    title: 'Mechanism Bench',
    intro: 'Put each plant compound on its molecular target.',
    rounds: [
      sort('What kind of target does each compound act on?', ['Receptor', 'Enzyme', 'Ion pump or channel', 'Microtubules'], [
        ['Morphine', 0], ['Atropine', 0], ['Caffeine', 0], ['Galantamine', 1], ['Aspirin', 1], ['Digoxin', 2], ['Aconitine', 2], ['Colchicine', 3], ['Paclitaxel', 3],
      ], 'Four kinds of target cover almost every plant drug: receptors, enzymes, pumps and channels, and the cytoskeleton.'),
      order('Order the steps by which a cardiac glycoside strengthens a heartbeat.', ['Na⁺/K⁺-ATPase is inhibited', 'Sodium builds up inside the cell', 'The Na⁺/Ca²⁺ exchanger removes less calcium', 'More calcium is available in the cell', 'Each contraction is stronger'], 'One pump block changes two ion gradients, and calcium is what the contractile machinery actually needs.'),
      tune({
        prompt: 'Therapeutic index is $\\mathrm{TD}_{50} / \\mathrm{ED}_{50}$. A compound has $\\mathrm{ED}_{50} = 2$ mg/kg. Set $\\mathrm{TD}_{50}$ so the therapeutic index is **3** (a narrow margin).',
        control: { label: 'TD₅₀ (mg/kg)', min: 2, max: 40, step: 0.5, start: 20, unit: 'mg/kg' },
        value: (td) => td / 2,
        target: 3,
        tolerance: 0.15,
        readout: (td) => `Therapeutic index: ${(td / 2).toFixed(2)}`,
        reveal: (td) => `TD₅₀ ${td} ÷ ED₅₀ 2 = ${(td / 2).toFixed(2)}. An index of 3 needs TD₅₀ = 6 mg/kg: digoxin and colchicine are this narrow, which is why doctors monitor them.`,
        why: 'A small index means the effective and toxic doses are close together, so the drug must be dosed and monitored carefully.',
      }),
    ],
  },
  {
    id: 'bot-u6-6-3',
    title: 'Interaction Bench',
    intro: 'Decide whether a herb raises or lowers a medicine’s level, and why.',
    rounds: [
      sort('Does the herb raise or lower the level of a medicine metabolised by CYP3A4?', ['Lowers it (induction)', 'Raises it (inhibition)'], [
        ['St John’s wort', 0], ['A herb that switches on more CYP3A4 and P-glycoprotein', 0], ['Grapefruit juice', 1], ['A furanocoumarin that inactivates gut CYP3A4', 1],
      ], 'Induction means more enzyme and faster clearance; inhibition means less enzyme and higher levels.'),
      match('Match each interaction to its consequence.', [
        ['St John’s wort with an oral contraceptive', 'Lower contraceptive levels; risk of unplanned pregnancy'],
        ['Grapefruit juice with simvastatin', 'Higher statin levels; muscle damage'],
        ['Large amounts of liquorice with digoxin', 'Potassium loss raises digoxin toxicity'],
        ['A sedative herb with a sedative medicine', 'Added drowsiness'],
      ], 'Interactions happen either through metabolism and transport, or at the target itself.'),
      pick('Which are sensible rules about herbs and medicines?', [
        ['Tell your doctor and pharmacist about every herbal product, tea and supplement', true], ['Check for interactions before starting a herbal product', true], ['“Natural” does not mean free of interactions', true], ['Never change a prescribed dose yourself to compensate', true], ['Herbal teas cannot affect medicines', false],
      ], 'The safest step is simply telling the people who manage your medicines.'),
    ],
  },
  {
    id: 'bot-u6-6-4',
    title: 'Evidence Bench',
    intro: 'Rank the evidence, then read a label honestly.',
    rounds: [
      order('Order these kinds of evidence from weakest to strongest.', ['A friend’s testimonial', 'Traditional use over centuries', 'A test-tube experiment', 'An observational study', 'A randomised placebo-controlled trial', 'A systematic review of several trials'], 'Each step removes more bias; reviews of trials sit at the top.'),
      sort('Which claim does each statement support?', ['Safety and plausibility only', 'Efficacy shown in trials'], [
        ['“Traditional herbal medicinal product based on long-standing use”', 0], ['Used for 500 years in several countries', 0], ['Two randomised placebo-controlled trials of this extract found a benefit', 1], ['A Cochrane review of trials found a small benefit', 1],
      ], 'Traditional-use registration is about safety and plausibility; proof of efficacy needs trials.'),
      pick('Which are good reasons to be careful with a herbal product despite long traditional use?', [
        ['Long use can miss slow harms, as with pyrrolizidine liver damage', true], ['Long use can miss rare harms and cancers, as with aristolochic acid', true], ['Content varies between batches and products', true], ['Evidence from one standardised extract may not apply to a tea', true], ['Products are always tested before sale everywhere', false],
      ], 'Regulation differs between countries, and long use is not a safety trial.'),
    ],
  },

  /* ---------------- Unit 7: Medicinal and poisonous plants ---------------- */
  {
    id: 'bot-u7-7-1',
    title: 'Medicinal Plant Bench',
    intro: 'Match the plant to its use, then grade the evidence behind it.',
    rounds: [
      match('Match each medicinal plant to its main use.', [
        ['Senna', 'Short-term constipation'],
        ['Peppermint oil capsules', 'Irritable bowel symptoms'],
        ['Ginger', 'Nausea'],
        ['Psyllium husk', 'Bulk-forming fibre'],
        ['St John’s wort', 'Mild to moderate depression (many interactions)'],
      ], 'Each has a defined use, a right product and people who should avoid it.'),
      sort('How strong is the evidence?', ['Well established in trials', 'Mixed or limited'], [
        ['Senna for short-term constipation', 0], ['Psyllium for constipation', 0], ['Peppermint oil for IBS symptoms', 0], ['Echinacea for colds', 1], ['Valerian for sleep', 1], ['Turmeric for inflammation', 1],
      ], 'Being widely sold is not the same as being well supported.'),
      pick('Which statements about using herbal medicines are correct?', [
        ['Evidence belongs to the specific product and dose that was tested', true], ['A herb with good evidence still has cautions and interactions', true], ['Children, pregnancy and surgery need extra care', true], ['If a herb helps one condition it must be generally healthy', false], ['A pharmacist can check a product against your medicines', true],
      ], 'Herbal medicines are medicines: right product, right use, right person.'),
    ],
  },
  {
    id: 'bot-u7-7-2',
    title: 'Dose Bench',
    intro: 'Paracelsus at the bench: the dose makes the poison.',
    rounds: [
      sort('Which part of each plant is the risky one?', ['The usual food part', 'The part to avoid'], [
        ['Potato tuber (firm, unsprouted)', 0], ['Rhubarb stalk', 0], ['Tomato fruit', 0], ['Green or sprouting potato skin', 1], ['Rhubarb leaf', 1], ['Apricot kernel inside the stone', 1],
      ], 'Toxins are often concentrated in seeds, leaves or green tissue, not in the part we eat.'),
      match('Match each toxidrome to its signs.', [
        ['Anticholinergic', 'Hot, dry skin, flushing, wide pupils, confusion, fast pulse'],
        ['Nicotinic / cholinergic', 'Salivation, vomiting, sweating, tremor, then weakness'],
        ['Cardiac', 'Vomiting, slow or irregular pulse, low blood pressure'],
        ['Convulsant', 'Seizures soon after swallowing'],
        ['Local irritant (oxalate raphides)', 'Immediate mouth pain and swelling'],
      ], 'A pattern of symptoms points to a mechanism, which is how clinicians work out what to treat.'),
      tune({
        prompt: 'A toxin causes symptoms at **0.5 mg per kg** of body mass. Set a body mass so the amount needed is **6 mg** (a small child).',
        control: { label: 'Body mass (kg)', min: 5, max: 90, step: 1, start: 60, unit: 'kg' },
        value: (m) => 0.5 * m,
        target: 6,
        tolerance: 0.3,
        readout: (m) => `Amount needed: ${(0.5 * m).toFixed(1)} mg`,
        reveal: (m) => `At ${m} kg it takes ${(0.5 * m).toFixed(1)} mg. 6 mg corresponds to 12 kg: a toddler needs about six times less than a 72 kg adult, which is why children are at much greater risk.`,
        why: 'Dose per kilogram is what matters, so the same mouthful of plant is a far larger dose for a small child or a pet.',
        plot: {
          x: [0, 90],
          y: [0, 50],
          xLabel: 'body mass (kg)',
          yLabel: 'amount needed (mg)',
          series: () => [curve((m) => 0.5 * m, 0, 90, 40)],
          dots: (m) => [[m, 0.5 * m]],
          guides: [6],
        },
      }),
    ],
  },
  {
    id: 'bot-u7-7-3',
    title: 'Cardiotoxin Bench',
    intro: 'Four plants, one organ: recognise what each does to the heart.',
    rounds: [
      sort('Which toxin class does each plant contain?', ['Cardiac glycoside', 'Taxine alkaloids', 'Grayanotoxins'], [
        ['Foxglove', 0], ['Oleander', 0], ['Lily of the valley', 0], ['Yew', 1], ['Rhododendron', 2],
      ], 'Unrelated families evolved different molecules that all end up disturbing the heart.'),
      match('Match each toxin to its mechanism.', [
        ['Cardiac glycosides', 'Inhibit the Na⁺/K⁺-ATPase'],
        ['Grayanotoxins', 'Hold sodium channels open'],
        ['Taxines', 'Block sodium and calcium channels in heart muscle'],
        ['Aconitine', 'Keeps sodium channels open in nerve and heart'],
      ], 'Channels and pumps are the heart’s weak point, because its rhythm depends on precise ion gradients.'),
      pick('Which are sound precautions around these plants?', [
        ['Treat garden oleander, yew and foxglove as toxic, not as safe because they are ornamental', true], ['Never give yew clippings to livestock', true], ['Get medical help after any suspected ingestion, even if the person feels well', true], ['Berries that birds eat are safe for people', false], ['Cooking destroys cardiac glycosides', false],
      ], 'Ornamental, bird-eaten and cooked are all false reassurances.'),
    ],
  },
  {
    id: 'bot-u7-7-4',
    title: 'Neurotoxin Bench',
    intro: 'Recognise the famous poisonous plants by their structure and their effect.',
    rounds: [
      sort('Which effect does each plant’s toxin produce?', ['Anticholinergic', 'Paralysis (nicotinic)', 'Seizures', 'Stops cell division'], [
        ['Deadly nightshade', 0], ['Datura', 0], ['Henbane', 0], ['Poison hemlock', 1], ['Laburnum', 1], ['Water hemlock', 2], ['Strychnine tree', 2], ['Autumn crocus', 3],
      ], 'Grouping by mechanism is more useful than grouping by family, because it predicts the symptoms.'),
      match('Match each plant to a feature you can see or smell.', [
        ['Deadly nightshade', 'Shiny black berry on a five-pointed green calyx'],
        ['Datura', 'White or violet trumpet flowers and a spiny capsule'],
        ['Poison hemlock', 'Hairless stem with purple blotches and a mousy smell'],
        ['Monkshood', 'Hooded blue-violet flowers'],
        ['Water hemlock', 'Grows by water; chambered root'],
      ], 'Learning the structural characters is how you avoid these plants in the field.'),
      pick('Which statements are correct?', [
        ['Poison hemlock and water hemlock are different genera with different toxins', true], ['Both are in the Apiaceae and both are deadly', true], ['Wear gloves when handling monkshood in the garden', true], ['Poison hemlock causes violent seizures and water hemlock causes paralysis', false], ['Misuse of Datura as a hallucinogen causes severe poisoning', true],
      ], '*Conium* paralyses (coniine); *Cicuta* convulses (cicutoxin). Mixing them up matters clinically.'),
    ],
  },
  {
    id: 'bot-u7-7-5',
    title: 'Other Toxin Bench',
    intro: 'Proteins, cyanide, crystals and slow liver damage.',
    rounds: [
      sort('Which kind of toxin?', ['Ribosome-inactivating protein', 'Cyanogenic', 'Calcium oxalate', 'Pyrrolizidine alkaloid (liver)'], [
        ['Castor seed (ricin)', 0], ['Rosary pea (abrin)', 0], ['Bitter almond (amygdalin)', 1], ['Bitter cassava (linamarin)', 1], ['Dieffenbachia', 2], ['Arum', 2], ['Ragwort', 3], ['Comfrey', 3],
      ], 'Grouping by mechanism explains both the symptoms and how fast they appear.'),
      sort('How fast do the effects appear?', ['Within minutes', 'Hours', 'Weeks to months'], [
        ['Oxalate raphides in the mouth', 0], ['Cyanide from crushed seeds', 0], ['Colchicine illness after autumn crocus', 1], ['Ricin gastroenteritis', 1], ['Pyrrolizidine liver damage', 2], ['Konzo after poor cassava processing', 2],
      ], 'Delayed poisons are the dangerous ones to study by anecdote: by the time harm appears, nobody blames the plant.'),
      pick('Which are correct?', [
        ['Castor oil contains no ricin, because ricin is a protein left in the seed residue', true], ['Traditional cassava processing removes the cyanogenic glycosides', true], ['Rhubarb leaves contain much more oxalate than the stalks', true], ['Deadly mushrooms are plants', false], ['Amygdalin sold as a cancer treatment has caused cyanide poisoning', true],
      ], 'Fungi belong to a separate kingdom, but the rule is the same: never eat a wild species without expert identification.'),
    ],
  },
  {
    id: 'bot-u7-7-6',
    title: 'Safety Bench',
    intro: 'Tell the look-alikes apart, then do the right thing.',
    rounds: [
      match('Match each spring plant to how its leaves are attached.', [
        ['Wild garlic', 'Each leaf on its own stalk, strong garlic smell'],
        ['Lily of the valley', 'Two leaves sheathing one stem'],
        ['Autumn crocus', 'A stalkless tuft straight from the ground'],
        ['Ramsons in flower', 'White star-shaped flowers in an umbel'],
      ], 'Leaf attachment is reliable; smell is not, because your hands carry the scent from leaf to leaf.'),
      sort('Is each a safe habit or an unsafe one?', ['Safe habit', 'Unsafe habit'], [
        ['Having an expert confirm an identification before eating anything wild', 0], ['Discarding a whole handful if one leaf does not match', 0], ['Wearing gloves with monkshood or hogweed sap', 0], ['Trusting a phone app’s guess from one photo', 1], ['Relying on smell alone', 1], ['Assuming park plants are edible', 1],
      ], 'Most serious adult poisonings are mistaken identity, so the habits that matter are about certainty.'),
      order('Order what to do if someone may have eaten a poisonous plant.', ['Check whether they are conscious and breathing', 'If unconscious, fitting or struggling to breathe, call emergency services (112)', 'Otherwise call a poison centre for advice (Türkiye: UZEM 114), even if they seem well', 'Keep a sample or photo of the plant and note what part, how much and when', 'Do not make them vomit or give home remedies unless told to'], 'Assess, call, keep the evidence, and give nothing on your own initiative: inducing vomiting can make things worse.'),
    ],
  },
];
