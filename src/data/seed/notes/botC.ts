import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { BOT_SAFETY } from './botB';

const r = String.raw;

/** Botanics Units 6–7: phytopharmacology, medicinal and poisonous plants. */
export const botC: NoteSpec[] = [
  /* ---------------- Unit 6: Phytopharmacology ---------------- */
  {
    id: 'bot-u6-6-1',
    title: 'From Plant to Medicine',
    safety: BOT_SAFETY,
    core: r`Many medicines on a pharmacy shelf began as a plant. Reviews of new drugs approved over recent decades find that a large share of small-molecule medicines are natural products, derived from them, or modelled on them. The classic stories show the different routes.

| Plant | Compound | Story |
|---|---|---|
| White willow (*Salix alba*) | salicin → salicylic acid → **aspirin** | Willow bark was used for pain and fever since antiquity; Edward Stone reported it for fevers in 1763. Salicylic acid irritated the stomach, so in 1897 chemists at Bayer made **acetylsalicylic acid**: a **semi-synthetic** improvement. |
| Foxglove (*Digitalis purpurea*, *D. lanata*) | digitoxin, **digoxin** | William Withering's 1785 *Account of the Foxglove* carefully recorded its effect on "dropsy" (oedema from heart failure) and its toxicity. |
| Cinchona bark | **quinine** | Andean bark used against fevers; quinine isolated in 1820 by Pelletier and Caventou. Model for synthetic antimalarials (chloroquine). |
| Opium poppy | **morphine**, codeine | First isolated alkaloid (1804–05); template for many synthetic opioids. |
| Madagascar periwinkle (*Catharanthus roseus*) | **vinblastine, vincristine** | Studied in the 1950s for diabetes; extracts lowered white-blood-cell counts instead, which led to leukaemia and lymphoma drugs. |
| Pacific yew (*Taxus brevifolia*) | **paclitaxel** | Found in a US National Cancer Institute plant-screening programme (1960s); bark supply was unsustainable, so it is now made semi-synthetically from needles of other yews or in plant cell culture. |
| Sweet wormwood (*Artemisia annua*) | **artemisinin** | Tu Youyou's team (1970s) followed a 4th-century Chinese text describing a cold preparation; Nobel Prize 2015. |
| Snowdrop (*Galanthus*) | **galantamine** | Acetylcholinesterase inhibitor used in Alzheimer's disease. |
| Goat's rue (*Galega officinalis*) | galegine → **metformin** | Galegine lowered blood sugar but was toxic; a simpler related molecule became the most-used diabetes drug. |

**Routes from plant to drug:** (1) **ethnopharmacology**: follow traditional use (willow, artemisinin); (2) **random screening** of many extracts (paclitaxel); (3) **serendipity** (periwinkle); (4) using a natural molecule as a **lead** and improving it chemically (aspirin, metformin, ipratropium from atropine).

**Sustainability and benefit-sharing** matter: over-harvesting threatens species, and the **Nagoya Protocol** (2010) requires fair sharing of benefits with the countries and communities that supply genetic resources and knowledge.`,
    figures: [
      ['willow', 'Plate XVII. White willow, Salix alba: its bark contains salicin, the plant ancestor of aspirin.'],
      ['foxglove', 'Plate XVI: foxglove, from Withering’s careful observations to digoxin.'],
    ],
    terms: [
      ['Lead compound', 'A natural or synthetic molecule with useful activity that chemists modify to make a better drug.'],
      ['Semi-synthetic drug', 'A drug made by chemically modifying a natural product (e.g. aspirin from salicylic acid; paclitaxel from 10-deacetylbaccatin III).'],
      ['Ethnopharmacology', 'The study of traditional uses of plants and other natural materials as medicines.'],
    ],
    pitfall: ['Aspirin is a natural willow compound.', 'Willow contains **salicin**, which the body converts to salicylic acid. **Acetylsalicylic acid** (aspirin) was made in the laboratory and acts differently: it irreversibly acetylates the COX enzyme.'],
    qs: [
      mc('concept', 'Which plant led to the anticancer drugs vinblastine and vincristine?', [
        ['Madagascar periwinkle (Catharanthus roseus)', 'Correct.'],
        ['Pacific yew', 'Yew gave paclitaxel.'],
        ['Foxglove', 'Foxglove gave cardiac glycosides.'],
        ['Willow', 'Willow gave salicin.'],
      ], 'The periwinkle alkaloids came from a study that was looking for diabetes drugs.', 'Plant-derived drugs', 1),
      mc('application', 'Bark supplies of Pacific yew could not meet demand for paclitaxel. What was the solution?', [
        ['Semi-synthesis from a precursor in renewable yew needles, and plant cell culture', 'Correct.'],
        ['Harvesting every Pacific yew', 'Unsustainable, and it was not done.'],
        ['Replacing paclitaxel with willow bark', 'Willow has no taxanes.'],
        ['Using yew berries', 'The arils contain no taxanes and the seeds are toxic.'],
      ], 'Sustainable supply is part of developing a natural drug.', 'Supply of natural drugs'),
      mc('transfer', 'Galegine from goat’s rue lowered blood sugar but was too toxic. Metformin, a simpler related molecule, became a major diabetes drug. What role did galegine play?', [
        ['A lead compound that inspired a safer synthetic drug', 'Correct.'],
        ['The final drug', 'Galegine was too toxic.'],
        ['A placebo control', 'It had real activity.'],
        ['A natural antidote to metformin', 'They act similarly; galegine is not an antidote.'],
      ], 'Natural products often serve as leads rather than final drugs.', 'Natural products as leads', 2),
      mc('interpretation', 'Tu Youyou’s team found that a hot extract of *Artemisia annua* worked poorly, but a low-temperature extract worked well, as an old text suggested. What does this suggest about the active compound?', [
        ['It is unstable to heat, so traditional knowledge pointed to the right method', 'Correct: artemisinin’s endoperoxide bridge is heat-sensitive.'],
        ['It is made only when the plant is cold', 'The issue was degradation during preparation.'],
        ['Traditional texts are always right', 'Each claim still needs testing; this one held up.'],
        ['The plant has no active compound', 'The low-temperature extract was active.'],
      ], 'Preparation conditions can destroy or preserve activity.', 'Ethnopharmacology and discovery'),
    ],
  },
  {
    id: 'bot-u6-6-2',
    title: 'How Plant Compounds Act',
    safety: BOT_SAFETY,
    core: r`Plant compounds act on the same molecular targets as other drugs.

**1. Receptors**
- An **agonist** binds and activates: **morphine** at μ-opioid receptors (pain relief, but also breathing depression); **nicotine** at nicotinic acetylcholine receptors.
- An **antagonist** binds without activating and blocks: **atropine** and **scopolamine** block muscarinic acetylcholine receptors (dry mouth, fast heart, wide pupils, less gut movement); **caffeine** blocks adenosine receptors (alertness).

**2. Enzymes**
- **Physostigmine** (Calabar bean) and **galantamine** (snowdrop) inhibit acetylcholinesterase, so acetylcholine lasts longer.
- **Aspirin** irreversibly blocks cyclo-oxygenase (COX), reducing prostaglandins.

**3. Ion pumps and channels**
- **Cardiac glycosides** inhibit the **Na⁺/K⁺-ATPase** of heart cells. Sodium builds up inside, so the Na⁺/Ca²⁺ exchanger removes less calcium, more calcium is stored, and each beat is **stronger**. They also slow conduction through the AV node.
- **Aconitine** (monkshood) and **grayanotoxins** (rhododendron) hold **voltage-gated sodium channels** open.

**4. Structural proteins**
- **Colchicine** (autumn crocus) and **vinca alkaloids** stop microtubules from forming; **paclitaxel** freezes them. Either way, dividing cells cannot complete mitosis, which is why they treat cancer (and gout, for colchicine) and why they are very toxic.

**Dose and response.** Response rises with dose until the receptors are saturated. The **therapeutic index** (TI) compares the toxic dose with the effective dose:
$$\text{TI} = \frac{\text{TD}_{50}}{\text{ED}_{50}}$$
A **narrow** TI (digoxin, colchicine) means a small excess can poison, so these drugs are dosed by doctors and often monitored by blood levels.`,
    figures: [['belladonna', 'Plate XVIII. Deadly nightshade, Atropa belladonna: atropine blocks muscarinic receptors. Its name recalls the cosmetic use of its pupil-dilating juice.']],
    terms: [
      ['Agonist / antagonist', 'An agonist activates a receptor; an antagonist occupies it without activating, blocking the natural signal.'],
      ['Therapeutic index', 'Ratio of the toxic dose to the effective dose (TD₅₀ / ED₅₀); larger is safer.'],
      ['Na⁺/K⁺-ATPase', 'The membrane pump that exchanges Na⁺ out for K⁺ in; the target of cardiac glycosides.'],
    ],
    pitfall: ['A plant compound that is an antagonist does nothing.', 'An antagonist has big effects by **blocking** the body’s own signal: atropine blocks the “rest and digest” signal, so the heart races and secretions dry up.'],
    checks: [
      {
        p: 'A compound has ED₅₀ = 2 mg/kg and TD₅₀ = 6 mg/kg. What is its therapeutic index?',
        hint: 'TD₅₀ ÷ ED₅₀.',
        num: 3,
        tol: 0.01,
        why: '6 ÷ 2 = 3, a narrow margin.',
      },
    ],
    qs: [
      mc('concept', 'How does atropine act?', [
        ['It is an antagonist at muscarinic acetylcholine receptors', 'Correct.'],
        ['It is an agonist at opioid receptors', 'That is morphine.'],
        ['It inhibits acetylcholinesterase', 'That is physostigmine or galantamine.'],
        ['It blocks the Na⁺/K⁺ pump', 'That is cardiac glycosides.'],
      ], 'Atropine competitively blocks muscarinic receptors.', 'Receptor antagonists', 1),
      mc('application', 'Why does a cardiac glycoside make the heart beat more forcefully?', [
        ['Inhibiting Na⁺/K⁺-ATPase raises intracellular Na⁺, which reduces Ca²⁺ removal, so more Ca²⁺ is available for contraction', 'Correct.'],
        ['It stimulates adrenaline release', 'That is not the mechanism.'],
        ['It blocks muscarinic receptors', 'That is atropine.'],
        ['It opens sodium channels permanently', 'That is aconitine.'],
      ], 'Pump block → Na⁺ up → Ca²⁺ up → stronger contraction.', 'Cardiac glycoside mechanism'),
      nq('application', 'Drug A has ED₅₀ = 0.5 mg and TD₅₀ = 1.0 mg. Drug B has ED₅₀ = 10 mg and TD₅₀ = 1000 mg. What is the therapeutic index of the safer drug?', 100, 0, 'TI(A) = 1.0/0.5 = 2; TI(B) = 1000/10 = 100. Drug B has the larger margin, TI = 100.', 'Therapeutic index'),
      mc('transfer', 'Physostigmine is used to reverse severe anticholinergic poisoning (e.g. from Datura). Why could it work?', [
        ['By inhibiting acetylcholinesterase it raises acetylcholine, which competes with the antagonist at muscarinic receptors', 'Correct: more agonist outcompetes a competitive antagonist.'],
        ['It destroys atropine in the blood', 'It does not break down atropine.'],
        ['It blocks muscarinic receptors even more', 'That would worsen poisoning.'],
        ['It is a cardiac glycoside', 'It is an alkaloid enzyme inhibitor.'],
      ], 'Competitive antagonism can be overcome by more agonist. (Used only by doctors, with monitoring.)', 'Pharmacological antagonism', 2),
    ],
  },
  {
    id: 'bot-u6-6-3',
    title: 'Herb–Drug Interactions',
    safety: BOT_SAFETY,
    core: r`What the body does to a compound is **pharmacokinetics**: **A**bsorption, **D**istribution, **M**etabolism, **E**xcretion. Herbs act through the same machinery as medicines, so they can change how medicines behave.

**The key players**
- **Cytochrome P450 enzymes**, especially **CYP3A4** in the liver and gut wall, metabolise about half of all medicines.
- **P-glycoprotein** (P-gp) is a pump in the gut wall that pushes drugs back out into the gut.

**Two kinds of pharmacokinetic interaction**
- **Induction** (more enzyme or pump is made → drug levels **fall** → treatment may fail).
  **St John's wort** (*Hypericum perforatum*): its constituent **hyperforin** activates the PXR receptor, which switches on CYP3A4 and P-gp. Documented consequences include **lower levels** of ciclosporin (transplant rejection), oral contraceptives (breakthrough bleeding, unplanned pregnancy), some HIV drugs, warfarin and digoxin.
- **Inhibition** (enzyme blocked → drug levels **rise** → toxicity).
  **Grapefruit juice**: furanocoumarins irreversibly inactivate **gut CYP3A4**, so more of an oral drug gets through. Levels of felodipine and some statins (e.g. simvastatin) can rise several-fold. One glass can act for a day or more, because new enzyme must be made.

**Pharmacodynamic interactions** (effects add up at the target)
- **Liquorice** (glycyrrhizin) in large amounts causes sodium retention and **potassium loss**; low potassium makes the heart more sensitive to digoxin.
- Herbs with anticoagulant or antiplatelet effects added to warfarin may increase bleeding risk (reports exist for ginkgo, garlic and others; evidence varies).
- Sedative herbs (valerian, kava) may add to sedative medicines.

**Practical rule:** always tell doctors and pharmacists about herbal products, teas and supplements, and check before combining them with medicines.`,
    terms: [
      ['Enzyme induction', 'Increased production of a drug-metabolising enzyme, lowering levels of drugs it metabolises.'],
      ['Enzyme inhibition', 'Blocking of a drug-metabolising enzyme, raising levels of drugs it metabolises.'],
      ['CYP3A4', 'The cytochrome P450 enzyme that metabolises the largest share of medicines; found in liver and gut wall.'],
    ],
    pitfall: ['Herbal products cannot interact with medicines because they are natural.', 'St John’s wort and grapefruit are textbook examples of serious interactions. Natural compounds use the same enzymes and transporters as medicines.'],
    qs: [
      mc('concept', 'St John’s wort lowers blood levels of many drugs. By which mechanism?', [
        ['Induction of CYP3A4 and P-glycoprotein (via hyperforin activating PXR)', 'Correct.'],
        ['Inhibition of CYP3A4', 'Inhibition would raise levels.'],
        ['Binding the drugs in the stomach', 'The mechanism is enzyme and transporter induction.'],
        ['Blocking kidney excretion', 'That would raise levels.'],
      ], 'Induction → more metabolism and efflux → lower levels.', 'Enzyme induction', 1),
      mc('application', 'A patient on simvastatin drinks a lot of grapefruit juice and develops muscle pain. What is the likely mechanism?', [
        ['Grapefruit furanocoumarins inhibit gut CYP3A4, raising simvastatin levels', 'Correct: high statin levels can damage muscle.'],
        ['Grapefruit induces CYP3A4', 'Induction would lower levels.'],
        ['Grapefruit contains simvastatin', 'It does not.'],
        ['Vitamin C destroys simvastatin', 'Not the mechanism.'],
      ], 'Inhibition → higher levels → toxicity.', 'Enzyme inhibition'),
      mc('transfer', 'A patient’s blood level of a drug metabolised by CYP3A4 falls by half after starting a herbal remedy. When the herb is stopped, the level rises back over about two weeks. Which explanation fits?', [
        ['The herb induced CYP3A4; extra enzyme takes time to be broken down after stopping', 'Correct: induction and its reversal take days to weeks.'],
        ['The herb inhibited CYP3A4', 'Inhibition raises levels.'],
        ['The herb contains the same drug', 'Then levels would rise.'],
        ['The drug stopped being absorbed forever', 'Levels recovered.'],
      ], 'Induction is slow on and slow off because it involves making new protein.', 'Time course of induction', 2),
      mc('interpretation', 'A patient taking digoxin who eats large amounts of liquorice sweets develops low blood potassium and an irregular heartbeat. What is the best explanation?', [
        ['Glycyrrhizin causes potassium loss, and low potassium increases digoxin’s toxic effect on the heart', 'Correct: a pharmacodynamic interaction.'],
        ['Liquorice inhibits CYP3A4 and digoxin is metabolised by it', 'Digoxin is mainly excreted unchanged; this interaction is through potassium.'],
        ['Liquorice contains digoxin', 'It does not.'],
        ['Potassium loss is unrelated', 'Low potassium is a recognised risk factor for digoxin toxicity.'],
      ], 'Interactions can happen at the target, not only through metabolism.', 'Pharmacodynamic interactions'),
    ],
  },
  {
    id: 'bot-u6-6-4',
    title: 'Evidence and Safety of Herbal Medicines',
    safety: BOT_SAFETY,
    core: r`How do we know whether a herbal medicine works and is safe? The same way as for any medicine.

**Levels of evidence** (weakest to strongest): traditional use and anecdotes → laboratory and animal studies → observational studies → **randomised controlled trials** (RCTs), ideally double-blind and placebo-controlled → **systematic reviews** and meta-analyses of RCTs (e.g. Cochrane reviews).

**Special problems with herbs**
- **Which product?** Results from one standardised extract do not transfer to another product of the same plant, a tea, or a different plant part.
- **Variability** of content between batches (Unit 5).
- **Small, short trials** are common; **publication bias** hides negative ones.

**Regulation differs by country.** In the European Union, herbal medicines can be authorised on **well-established use** (published scientific evidence) or registered on **traditional use** (at least 30 years of use, 15 of them in the EU, with evidence of safety but not of efficacy; Directive 2004/24/EC). The EMA's Committee on Herbal Medicinal Products publishes monographs. In the USA most herbs are sold as **dietary supplements**, which do not need proof of efficacy before sale.

**“Natural” does not mean safe.** Documented harms include:
- **Liver injury**: kava, high-dose green-tea extracts, and **pyrrolizidine alkaloids** (comfrey, coltsfoot, ragwort, borage) that cause veno-occlusive disease and are carcinogenic.
- **Kidney failure and cancer**: aristolochic acid.
- **Heart attacks and strokes**: ephedra supplements (banned in US supplements in 2004).
- **Interactions**: St John's wort.
- **Special groups**: pregnancy, breastfeeding, children, older people, and anyone before surgery.

A herbal medicine with good evidence is still a medicine: right product, right indication, right person, and a pharmacist or doctor in the loop.`,
    terms: [
      ['Randomised controlled trial', 'A study that randomly assigns participants to treatment or control (often placebo), so differences in outcome can be attributed to the treatment.'],
      ['Traditional-use registration', 'An EU route for herbal products based on long use and safety data, without proof of efficacy.'],
      ['Pyrrolizidine alkaloids', 'Liver-toxic and carcinogenic alkaloids found in comfrey, ragwort, borage and related plants.'],
    ],
    pitfall: ['Herbs that have been used for centuries must be safe.', 'Long use can miss slow or rare harms. Aristolochic acid damaged kidneys and caused cancers despite centuries of use; pyrrolizidine liver damage often appears months later.'],
    qs: [
      mc('concept', 'Which kind of study gives the strongest single-study evidence that a herbal extract causes an effect?', [
        ['A randomised, double-blind, placebo-controlled trial', 'Correct.'],
        ['A survey of satisfied users', 'Prone to bias; no control group.'],
        ['A test-tube experiment', 'Shows a possible mechanism, not a clinical effect.'],
        ['Traditional use for 500 years', 'Valuable for hypotheses, not proof.'],
      ], 'Randomisation and blinding remove most biases.', 'Evidence hierarchy', 1),
      mc('application', 'An EU product says “Traditional herbal medicinal product … exclusively based upon long-standing use”. What does this registration tell you?', [
        ['It has a long record of use and acceptable safety data, but efficacy has not been proven in trials', 'Correct.'],
        ['It has been proven effective in large RCTs', 'That would be well-established use.'],
        ['It has no active constituents', 'Not what the label means.'],
        ['It cannot have side effects', 'Registration does not mean risk-free.'],
      ], 'Traditional-use status is about safety and plausibility, not proven efficacy.', 'Regulation of herbal medicines'),
      mc('transfer', 'A trial shows a specific standardised ginkgo extract has a small effect. A shop sells ginkgo leaf tea with the same claim. What is the best judgement?', [
        ['The trial result does not apply automatically: the tea differs in content and dose from the tested extract', 'Correct.'],
        ['Any ginkgo product will work the same', 'Product differences matter.'],
        ['The tea will be stronger because it is less processed', 'Not supported.'],
        ['The trial proves the tea is harmful', 'The trial did not test the tea.'],
      ], 'Evidence belongs to the product tested.', 'Product specificity of evidence', 2),
      mc('interpretation', 'Several people develop liver damage months after regularly drinking a herbal tea; analysis finds pyrrolizidine alkaloids. What does the delay suggest?', [
        ['Some plant toxins cause slow, cumulative damage, so harm can be missed by short-term use or anecdotes', 'Correct.'],
        ['The tea could not be the cause because symptoms were late', 'Delayed toxicity is typical of pyrrolizidines.'],
        ['Liver damage is always immediate', 'Not for chronic toxins.'],
        ['The alkaloids formed in the liver from nothing', 'They came from the plant.'],
      ], 'Chronic toxicity requires long-term surveillance.', 'Delayed toxicity'),
    ],
  },

  /* ---------------- Unit 7: Medicinal and Poisonous Plants ---------------- */
  {
    id: 'bot-u7-7-1',
    title: 'Medicinal Plants and Their Evidence',
    safety: BOT_SAFETY,
    core: r`A selection of widely used medicinal plants, with their main constituents and a fair summary of the evidence (from EMA monographs and systematic reviews; details change as new trials appear).

| Plant | Part | Key constituents | Main use | Evidence (summary) |
|---|---|---|---|---|
| **Senna** (*Senna alexandrina*) | Leaf, pod | Sennosides (anthraquinone glycosides) | Short-term constipation | Well established; not for long-term use |
| **Peppermint** (*Mentha* × *piperita*) | Leaf, oil | Menthol, menthone | Oil capsules for irritable bowel syndrome; tea for indigestion | Good for IBS symptoms (oil capsules) |
| **Ginger** (*Zingiber officinale*) | Rhizome | Gingerols, shogaols | Nausea, motion sickness | Moderate for nausea, including pregnancy nausea (with medical advice) |
| **St John's wort** (*Hypericum perforatum*) | Flowering tops | Hyperforin, hypericin | Mild to moderate depression | Trials of specific extracts positive; **many interactions** |
| **Psyllium** (*Plantago ovata*) | Seed husk | Mucilage (fibre) | Constipation, cholesterol | Well established |
| **Chamomile** (*Matricaria chamomilla*) | Flower heads | Bisabolol, chamazulene, apigenin | Minor digestive upsets, skin | Mostly traditional; limited trials |
| **Valerian** (*Valeriana officinalis*) | Root | Valerenic acid | Sleep, mild anxiety | Inconsistent |
| ***Echinacea*** spp. | Herb, root | Alkamides, polysaccharides | Common cold | Mixed; at most small effects |
| **Turmeric** (*Curcuma longa*) | Rhizome | Curcuminoids | Digestion, inflammation | Limited; curcumin is poorly absorbed |
| **Garlic** (*Allium sativum*) | Bulb | Alliin → allicin | Blood pressure, cholesterol | Small effects |
| **Cranberry** (*Vaccinium macrocarpon*) | Fruit | Proanthocyanidins | Preventing recurrent urinary infections | Some benefit in some groups |

**How to read this table:** "traditional" means plausible and long used, not proven; "well established" means trials support it. Even a well-supported herb has a right product, a right use and people who should avoid it.`,
    figures: [['plant-habit', 'Plate II: medicinal drugs come from every organ: leaf (senna, peppermint), root (valerian), rhizome (ginger, turmeric), flower (chamomile), seed husk (psyllium), bark (willow).']],
    terms: [
      ['Phytotherapy', 'The use of plant-based medicines, ideally guided by scientific evidence.'],
      ['Standardised extract', 'An extract adjusted to contain a defined amount of an active or marker compound.'],
    ],
    pitfall: ['If a herb helps one condition, it is good for health in general.', 'Evidence is specific to a product, a use and a group of people. Peppermint oil helps IBS symptoms; it can worsen heartburn.'],
    qs: [
      mc('concept', 'Which medicinal plant is a stimulant laxative because of anthraquinone glycosides?', [
        ['Senna', 'Correct.'],
        ['Psyllium', 'Psyllium is a bulk-forming fibre laxative.'],
        ['Ginger', 'Ginger is used for nausea.'],
        ['Valerian', 'Valerian is used for sleep.'],
      ], 'Sennosides are activated in the colon.', 'Medicinal plants', 1),
      mc('application', 'A person wants to start St John’s wort and already takes an oral contraceptive. What is the most important advice?', [
        ['Talk to a pharmacist or doctor first: St John’s wort can lower contraceptive levels and cause unplanned pregnancy', 'Correct.'],
        ['It is safe because it is herbal', 'This interaction is well documented.'],
        ['Take a double dose of the contraceptive', 'Never change medicine doses without medical advice.'],
        ['Only the tea interacts, capsules do not', 'Hyperforin-containing products interact.'],
      ], 'Check interactions before combining herbs with medicines.', 'Using herbal medicines safely'),
      mc('transfer', 'Turmeric’s curcumin shows strong activity in cell experiments, but clinical results are weak. Which explanation is most likely?', [
        ['Curcumin is poorly absorbed and rapidly metabolised, so little reaches tissues', 'Correct: bioavailability limits it.'],
        ['Cells and people respond identically', 'Then results would match.'],
        ['Curcumin is destroyed by light in the body', 'Not the main reason.'],
        ['The cell experiments used ginger', 'The issue is pharmacokinetics.'],
      ], 'Pharmacokinetics bridges test-tube activity and clinical effect.', 'Bioavailability', 2),
      mc('interpretation', 'Two trials of Echinacea for colds: one finds a small benefit, another none; they used different species, parts and preparations. What is the fairest conclusion?', [
        ['The evidence is mixed and product-dependent; any effect is probably small', 'Correct.'],
        ['Echinacea is proven to cure colds', 'Not supported.'],
        ['Echinacea is proven useless for every product', 'Not all products have been tested.'],
        ['The positive trial must be fraudulent', 'Heterogeneity explains differences.'],
      ], 'Different products and methods give heterogeneous results.', 'Interpreting mixed evidence'),
    ],
  },
  {
    id: 'bot-u7-7-2',
    title: 'Principles of Plant Toxicology',
    safety: BOT_SAFETY,
    core: r`"*All things are poison, and nothing is without poison; only the dose makes a thing not a poison.*" (Paracelsus, 16th century)

**What decides whether a plant exposure is dangerous**
- **Dose** relative to body weight: a few berries can matter for a toddler and not for an adult.
- **Which plant and which part**: potato tubers are food, green potato skin and sprouts contain solanine; rhubarb stalks are food, leaves are high in oxalate.
- **Season, growth stage, chemotype**.
- **Route**: swallowed, on skin, in the eye, inhaled smoke (burning oleander or poison ivy).
- **Preparation**: chewing releases cyanide from seeds; swallowed whole, hard seeds may pass intact.
- **The person**: children, pets, older adults, kidney or heart disease, other medicines.

**Measures of toxicity:** the **LD₅₀** (dose lethal to 50% of test animals) compares toxicity but does not tell you a safe dose for a person.

**Toxidromes** are recognisable symptom patterns that point to a mechanism:
- **Anticholinergic** (tropane alkaloids: belladonna, *Datura*, henbane): "hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter": fever, dry skin and mouth, flushing, wide pupils and blurred vision, confusion and hallucinations, fast heart, urinary retention.
- **Cholinergic / nicotinic** (nicotine, coniine, cytisine in laburnum): salivation, vomiting, sweating, tremor, then weakness and paralysis.
- **Cardiac** (cardiac glycosides, taxines, grayanotoxins, aconitine): nausea and vomiting, slow or irregular pulse, low blood pressure, collapse.
- **Convulsant** (water hemlock's cicutoxin, strychnine): seizures.
- **Gastrointestinal irritant** (many plants, e.g. spurges, daffodil bulbs): vomiting, diarrhoea; usually self-limiting but dehydrating.
- **Local irritant / mechanical** (calcium oxalate raphides): immediate mouth pain and swelling.

Most plant exposures reported to poison centres, mostly small children tasting a leaf or berry, cause no or mild symptoms. A small number of species cause most serious poisonings. That is why knowing those species matters.`,
    terms: [
      ['Toxidrome', 'A cluster of signs and symptoms typical of a class of toxin.'],
      ['LD₅₀', 'The dose that kills half of a test population; used to compare toxicity, not to define a safe human dose.'],
      ['Dose–response', 'The relationship between the amount of exposure and the size or frequency of the effect.'],
    ],
    math: [[r`\text{dose per kg} = \dfrac{\text{amount}}{\text{body mass}}`, 'Why the same amount is more dangerous for a child']],
    pitfall: ['If a plant is eaten by birds or animals, it is safe for people.', 'Birds eat belladonna and yew arils without harm; many animals tolerate toxins that poison humans, and the reverse.'],
    qs: [
      mc('concept', 'What does Paracelsus’s principle mean?', [
        ['Toxicity depends on dose: almost anything is harmful in excess and many toxins are harmless in tiny amounts', 'Correct.'],
        ['Only plants are poisonous', 'The principle is universal.'],
        ['Natural substances are never poisonous', 'The opposite.'],
        ['Every substance has the same toxicity', 'Toxicity differs; dose determines effect.'],
      ], 'The dose makes the poison.', 'Dose–response', 1),
      nq('application', 'A plant part contains enough toxin that 0.5 mg per kg of body mass causes symptoms. How many mg of toxin would cause symptoms in a 12 kg toddler?', 6, 0.01, '0.5 mg/kg × 12 kg = 6 mg. An adult of 72 kg would need 36 mg: six times more.', 'Dose per body mass', 'mg'),
      mc('transfer', 'A patient is hot, flushed, with very dry skin, wide pupils, a fast pulse and confusion after eating seeds from a spiny capsule. Which toxidrome and plant fit best?', [
        ['Anticholinergic syndrome from Datura (thorn apple), a tropane-alkaloid plant', 'Correct.'],
        ['Cholinergic syndrome from nicotine', 'Cholinergic poisoning causes sweating and salivation, not dryness.'],
        ['Cyanide poisoning from bitter almond', 'Cyanide does not produce this pattern.'],
        ['Calcium oxalate injury from Dieffenbachia', 'That causes local mouth pain.'],
      ], 'Hot, dry, red, blind, mad = anticholinergic.', 'Recognising toxidromes', 2),
      mc('interpretation', 'Poison-centre data show thousands of calls a year about plants, but very few serious cases, mostly involving a handful of species. What does this suggest for safety education?', [
        ['Focus on recognising the few dangerous species, while knowing most tastes of most plants are minor', 'Correct.'],
        ['All plants are equally dangerous', 'The data show otherwise.'],
        ['Plants are never dangerous', 'Some cause severe poisoning.'],
        ['Calls should not be made', 'Calling a poison centre is always right when unsure.'],
      ], 'Risk is concentrated in a few species.', 'Epidemiology of plant poisoning'),
    ],
  },
  {
    id: 'bot-u7-7-3',
    title: 'Plants That Poison the Heart',
    safety: BOT_SAFETY,
    core: r`The heart is the target of some of the most dangerous plant toxins.

**Cardiac glycosides** (block the Na⁺/K⁺-ATPase; Unit 6.2)
- **Foxglove** (*Digitalis purpurea*): tall spikes of purple, tube-shaped, spotted flowers; soft hairy leaves in a first-year rosette that has been mistaken for comfrey or borage.
- **Oleander** (*Nerium oleander*): common evergreen ornamental of the Mediterranean (widespread in Türkiye); all parts contain **oleandrin**; smoke from burning it is also harmful.
- **Lily of the valley** (*Convallaria majalis*): **convallatoxin**; its spring leaves resemble wild garlic.
- **Yellow oleander** (*Cascabela thevetia*): a major cause of deliberate self-poisoning in South Asia.

Typical features: nausea and vomiting, slow pulse, heart block and arrhythmias, high blood potassium, and visual disturbances (yellow-green colouring, halos). Hospital care includes heart monitoring and, for severe cases, **digoxin-specific antibody fragments (Fab)**, which bind glycosides.

**Taxine alkaloids**: **Yew** (*Taxus baccata*). Taxines block sodium and calcium channels in heart muscle. Poisoning can cause sudden collapse with little warning. Livestock die after eating yew clippings.

**Grayanotoxins**: *Rhododendron* species. Diterpenes that keep **sodium channels open**. In Türkiye's eastern Black Sea region, bees visiting *Rhododendron ponticum* make **"mad honey" (deli bal)**; eating it can cause dizziness, sweating, vomiting, a very slow pulse and low blood pressure. Cases are reported every year; most recover with hospital treatment.

**Aconitine** (monkshood, *Aconitum*) also causes deadly arrhythmias; it is covered with the nerve toxins in 7.4.

**History:** Withering's foxglove study (1785) is a founding text of clinical pharmacology because it recorded both benefit and toxicity, and the narrow margin between them.`,
    figures: [['foxglove', 'Plate XVI: foxglove. Recognise the flower spike; the leaf rosette alone is easy to confuse.']],
    terms: [
      ['Arrhythmia', 'An abnormal heart rhythm; many plant cardiotoxins kill this way.'],
      ['Grayanotoxin', 'A diterpene from Rhododendron that holds sodium channels open; the toxin in “mad honey”.'],
      ['Digoxin-specific Fab', 'Antibody fragments that bind digoxin and related glycosides; a hospital antidote.'],
    ],
    pitfall: ['Ornamental plants in parks are safe because they are planted on purpose.', 'Oleander, yew, foxglove and rhododendron are all common ornamentals and all toxic. Planting is for looks, not edibility.'],
    qs: [
      mc('concept', 'What do foxglove, oleander and lily of the valley have in common?', [
        ['All contain cardiac glycosides that inhibit the heart’s Na⁺/K⁺-ATPase', 'Correct.'],
        ['All contain tropane alkaloids', 'Those are in the Solanaceae.'],
        ['All are in the same family', 'They are in Plantaginaceae, Apocynaceae and Asparagaceae.'],
        ['All are safe once cooked', 'Cooking does not destroy cardiac glycosides.'],
      ], 'Unrelated plants evolved the same toxin class.', 'Cardiac glycoside plants', 1),
      mc('application', 'After eating local honey on holiday in the eastern Black Sea region, a person feels dizzy, sweaty and nauseated and has a very slow pulse. What is the most likely cause?', [
        ['Grayanotoxins from Rhododendron nectar in “mad honey”', 'Correct: seek medical care.'],
        ['Cardiac glycosides from foxglove honey', 'Grayanotoxin honey is the documented regional problem.'],
        ['Sugar overload', 'Not this pattern.'],
        ['Anticholinergic poisoning', 'That causes a fast, not slow, pulse.'],
      ], 'Grayanotoxins open sodium channels and increase vagal tone → slow pulse, low blood pressure.', 'Mad honey poisoning'),
      mc('transfer', 'Farmers are warned never to throw yew hedge clippings into fields with horses or cattle. Why?', [
        ['Yew foliage contains taxine alkaloids that can cause sudden fatal heart failure in animals', 'Correct.'],
        ['Yew clippings poison the soil', 'The danger is to animals eating them.'],
        ['Yew is only toxic when green', 'Dried clippings remain toxic.'],
        ['Animals always avoid yew', 'Animals often eat clippings.'],
      ], 'Taxines are cardiotoxic to livestock and people.', 'Yew poisoning', 2),
      mc('interpretation', 'A patient poisoned with oleander has high blood potassium. Why does this fit the mechanism?', [
        ['Blocked Na⁺/K⁺ pumps cannot move potassium into cells, so it accumulates in the blood', 'Correct.'],
        ['Oleander contains potassium', 'The plant’s potassium content is not the cause.'],
        ['The kidneys excrete too much potassium', 'That would lower blood potassium.'],
        ['High potassium is unrelated', 'It is a recognised marker of severe glycoside poisoning.'],
      ], 'Pump inhibition shifts K⁺ out of cells.', 'Mechanism and lab signs'),
    ],
  },
  {
    id: 'bot-u7-7-4',
    title: 'Plants That Poison the Nerves',
    safety: BOT_SAFETY,
    core: r`Many of the most notorious poisonous plants act on the nervous system.

**Anticholinergic (tropane alkaloids, Solanaceae)**
- **Deadly nightshade** (*Atropa belladonna*): bell-shaped purple-brown flowers, **shiny black cherry-sized berries** sitting on a green star-shaped calyx. Atropine, hyoscyamine, scopolamine. Children are attracted by the sweet berries.
- **Thorn apple / jimsonweed** (*Datura stramonium*): large white or violet trumpet flowers, **spiny capsules** full of black seeds. Misuse as a hallucinogen causes severe poisoning.
- **Henbane** (*Hyoscyamus niger*) and **mandrake** (*Mandragora*): historically central to medieval "witches' ointments" and myths.

**Nicotinic**
- **Poison hemlock** (*Conium maculatum*, Apiaceae): tall, **hairless stem with purple blotches**, finely divided leaves, white umbels, **mousy smell**. **Coniine** acts at nicotinic receptors, causing ascending muscle paralysis; death is by respiratory failure. Socrates was executed with hemlock in 399 BCE.
- **Laburnum** (cytisine) and tobacco (nicotine): "green tobacco sickness" affects workers handling wet leaves.

**Convulsant**
- **Water hemlock** (*Cicuta* spp., Apiaceae): grows by water; its root has **chambered hollow cross-sections** and yellowish oily sap. **Cicutoxin** blocks GABA-A receptors, causing violent seizures within an hour. Among the most toxic plants of the northern temperate zone.
- **Strychnine** (*Strychnos nux-vomica* seeds) blocks glycine receptors in the spinal cord.

**Sodium-channel openers**
- **Monkshood / aconite** (*Aconitum napellus*, Ranunculaceae): hooded blue-violet flowers. **Aconitine** holds sodium channels open: tingling and numbness of mouth and limbs, vomiting, then dangerous arrhythmias. Poisonings occur from mistaken identity and from badly processed traditional remedies. Gardeners should wear gloves when handling it.

**Mitotic poison**
- **Autumn crocus** (*Colchicum autumnale*): **colchicine** stops cell division; symptoms start hours later with severe vomiting and diarrhoea, followed by multi-organ failure. Its spring leaves are confused with wild garlic (7.6).`,
    figures: [['belladonna', 'Plate XVIII: deadly nightshade. Learn the black berry on its five-pointed green calyx.']],
    terms: [
      ['Coniine', 'A piperidine alkaloid of poison hemlock that blocks neuromuscular transmission via nicotinic receptors.'],
      ['Cicutoxin', 'A polyacetylene from water hemlock that blocks GABA-A receptors, causing seizures.'],
      ['Aconitine', 'A diterpenoid alkaloid from monkshood that keeps voltage-gated sodium channels open.'],
    ],
    pitfall: ['Poison hemlock and water hemlock are the same plant.', 'They are different genera with different toxins: *Conium* (coniine, paralysis) and *Cicuta* (cicutoxin, seizures). Both are Apiaceae and both are deadly.'],
    qs: [
      mc('concept', 'How does coniine from poison hemlock kill?', [
        ['By blocking nicotinic transmission to muscles, causing paralysis that reaches the breathing muscles', 'Correct.'],
        ['By blocking the heart’s Na⁺/K⁺ pump', 'That is cardiac glycosides.'],
        ['By causing seizures through GABA-A block', 'That is water hemlock.'],
        ['By releasing cyanide', 'That is cyanogenic plants.'],
      ], 'Ascending paralysis with a clear mind was described at Socrates’ death.', 'Coniine', 1),
      mc('application', 'Which description best fits deadly nightshade?', [
        ['Shiny black berries on a star-shaped green calyx; bell-shaped purple-brown flowers', 'Correct.'],
        ['Spiny green capsules and white trumpet flowers', 'That is Datura.'],
        ['Hooded blue-violet flowers on a tall spike', 'That is monkshood.'],
        ['White umbels and a purple-spotted hairless stem', 'That is poison hemlock.'],
      ], 'Know the diagnostic features of each species.', 'Identifying nightshade'),
      mc('transfer', 'A person eats a root dug near a stream, thinking it is wild parsnip; within an hour they have seizures. Which plant and mechanism fit best?', [
        ['Water hemlock (Cicuta); cicutoxin blocks GABA-A receptors', 'Correct: rapid onset seizures, wet habitat, root eaten.'],
        ['Poison hemlock; coniine causes paralysis without seizures', 'Coniine mainly paralyses.'],
        ['Belladonna; anticholinergic', 'Seizures within an hour after a root by water fit Cicuta better.'],
        ['Foxglove; cardiac glycosides', 'The picture is neurological.'],
      ], 'Habitat, part eaten and rapid seizures point to Cicuta. Call emergency services at once.', 'Water hemlock', 2),
      mc('interpretation', 'Tingling and numbness spreading from the mouth to the limbs, vomiting, and then irregular heartbeat follow a herbal remedy. Which toxin best explains the sequence?', [
        ['Aconitine from Aconitum, which keeps sodium channels open in nerves and heart', 'Correct.'],
        ['Atropine', 'Atropine causes dryness, flushing and confusion, not paraesthesia.'],
        ['Colchicine', 'Colchicine symptoms start later with severe gastrointestinal illness.'],
        ['Tannins', 'Tannins do not cause this.'],
      ], 'Paraesthesia + arrhythmia is the classic aconite picture.', 'Aconite poisoning'),
    ],
  },
  {
    id: 'bot-u7-7-5',
    title: 'Other Poisonous Plants',
    safety: BOT_SAFETY,
    core: r`Not every plant poison acts on the heart or nerves.

**Ribosome-inactivating proteins (toxalbumins)**
- **Castor bean** (*Ricinus communis*): seeds contain **ricin**, a protein that enters cells and destroys ribosomes, stopping protein synthesis. Chewed seeds cause severe gastroenteritis, dehydration and organ failure. Castor oil is safe because ricin stays in the seed cake, not the oil.
- **Rosary pea** (*Abrus precatorius*): bright red seeds with a black spot, used in jewellery; **abrin** acts like ricin.

**Cyanogenic plants**: cyanide blocks cytochrome c oxidase, stopping cellular respiration.
- **Bitter almonds, apricot and peach kernels** (amygdalin). "Laetrile" (amygdalin) sold as an alternative cancer treatment has no proven benefit and has caused cyanide poisoning.
- **Cassava** (linamarin): a staple food that is safe when traditionally processed; insufficient processing during famine and drought has caused **konzo**, a permanent paralytic disease.

**Calcium oxalate**
- **Raphides** in *Dieffenbachia* ("dumb cane"), Arum, Philodendron cause immediate burning pain and swelling of mouth and throat when chewed.
- **Soluble oxalate** in **rhubarb leaves** can lower blood calcium and damage kidneys in large amounts.

**Pyrrolizidine alkaloids** (liver)
- **Ragwort** (*Jacobaea vulgaris*), **comfrey**, **heliotrope**, borage: liver veno-occlusive disease, often after long exposure. Contaminated grain has caused outbreaks.

**Skin and eyes**
- **Giant hogweed** and **rue**: phototoxic furanocoumarins (5.5).
- **Spurges** (*Euphorbia*): irritant milky latex; dangerous in the eyes.
- **Poison ivy** (*Toxicodendron*): urushiol causes allergic contact dermatitis.

**Solanine**: green potato skin and sprouts; gastrointestinal and neurological symptoms in large amounts. Store potatoes in the dark and discard green or sprouting parts.

**Fungi are not plants.** Deadly mushrooms (death cap, *Amanita phalloides*) are in a separate kingdom, but the same rule applies: never eat a wild species unless an expert has identified it.`,
    figures: [['seed-fruit', 'Plate IX: many of the most toxic plant parts are seeds, where plants concentrate defences.']],
    terms: [
      ['Ricin', 'A ribosome-inactivating protein from castor seeds.'],
      ['Konzo', 'A permanent paralytic disease linked to cyanide exposure from insufficiently processed bitter cassava.'],
      ['Raphides', 'Needle crystals of calcium oxalate that injure the mouth when chewed.'],
    ],
    pitfall: ['Castor oil is dangerous because castor beans contain ricin.', 'Ricin is a water-soluble protein that stays in the seed residue; it does not pass into the oil. Castor oil is a laxative with its own (non-ricin) cautions.'],
    qs: [
      mc('concept', 'How does ricin harm cells?', [
        ['It inactivates ribosomes, stopping protein synthesis', 'Correct.'],
        ['It blocks muscarinic receptors', 'That is atropine.'],
        ['It releases cyanide', 'That is cyanogenic glycosides.'],
        ['It forms crystals in the mouth', 'That is calcium oxalate.'],
      ], 'Ribosome-inactivating proteins are enzymatic toxins.', 'Ricin', 1),
      mc('application', 'A toddler bites a Dieffenbachia leaf, cries at once and drools; the lips swell. What is the cause?', [
        ['Calcium oxalate raphides injuring the mouth', 'Correct: give nothing by mouth that is unsafe, and seek advice from a poison centre.'],
        ['Cardiac glycosides', 'Not in Dieffenbachia.'],
        ['Delayed liver toxicity', 'The effect is immediate and local.'],
        ['Cyanide', 'Not this pattern.'],
      ], 'Immediate mouth pain and swelling = oxalate raphides.', 'Calcium oxalate'),
      mc('transfer', 'During a drought, people in a cassava-dependent area shorten traditional processing to save time and water. Months later, cases of sudden leg paralysis appear. What links these?', [
        ['Shortened processing leaves more cyanogenic glycoside, causing cyanide exposure and konzo', 'Correct.'],
        ['Drought makes cassava contain ricin', 'Cassava does not contain ricin.'],
        ['Paralysis is caused by too much water', 'Water shortage was the problem.'],
        ['Cassava contains coniine', 'Not true.'],
      ], 'Food processing that removes toxins is part of food safety.', 'Cyanogenic foods', 2),
      mc('interpretation', 'A horse pasture is full of ragwort. The horses seem fine for months, then several develop liver failure. What does this pattern indicate?', [
        ['Pyrrolizidine alkaloids cause cumulative, delayed liver damage', 'Correct.'],
        ['Ragwort is harmless and something else is to blame', 'Ragwort is a recognised cause.'],
        ['Liver failure must have been immediate', 'Delay is typical.'],
        ['The horses must have eaten castor beans', 'Nothing suggests that.'],
      ], 'Chronic exposure to pyrrolizidines damages the liver slowly.', 'Pyrrolizidine toxicity'),
    ],
  },
  {
    id: 'bot-u7-7-6',
    title: 'Look-alikes and Safety',
    safety: BOT_SAFETY,
    core: r`Most serious plant poisonings in adults come from **mistaken identity**: a toxic plant taken for a food or medicinal one.

**Classic look-alikes**

| Safe plant | Dangerous look-alike(s) | How they differ |
|---|---|---|
| **Wild garlic** (*Allium ursinum*) | **Lily of the valley** (cardiac glycosides); **autumn crocus** (colchicine) | Wild garlic leaves have a single stalk each, a strong garlic smell, and white star-shaped flowers in umbels. Lily of the valley leaves come in pairs wrapped around one stem; autumn crocus leaves grow in a tuft without stalks. Smell is unreliable once your hands smell of garlic. |
| **Wild carrot, parsnip, parsley, chervil** | **Poison hemlock**, **water hemlock** | Hemlock: hairless stem with purple blotches, mousy smell; water hemlock: chambered root by water. Many Apiaceae are hard to tell apart even for experts. |
| **Blueberries, cherries** | **Deadly nightshade** berries | Nightshade berries sit singly on a five-pointed green calyx. |
| **Chinese star anise** (spice) | **Japanese star anise** (anisatin) | Very similar dried fruits; needs laboratory testing. |
| **Comfrey / borage leaves** | **Foxglove** first-year rosette | Do not use leaf shape alone. |
| **Edible bulbs (onion)** | **Daffodil** bulbs (lycorine; vomiting) | Daffodil bulbs have no onion smell; keep them apart in storage. |

**Rules for safety**
1. Never eat, brew or apply a wild plant unless it has been identified with certainty by someone with expertise. Apps and photos are not enough.
2. Learn the dangerous plants in your own garden, park and region.
3. Teach children not to eat any plant part without asking; keep houseplants and bulbs out of reach.
4. Wear gloves when handling monkshood, euphorbia sap or giant hogweed; wash skin promptly.
5. Buy herbal products from regulated sources with clear botanical names.

**If you think someone has been poisoned**
- If they are unconscious, fitting, struggling to breathe or have chest pain: call **112** at once.
- Otherwise call a **poison centre** (Türkiye: **UZEM, 114**) for advice, even if they seem well.
- **Do not** make them vomit and do not give salt water, milk or home remedies unless told to.
- Keep a **sample or photo** of the plant (the whole plant if possible) and note what part, how much and when.`,
    figures: [['lookalikes', 'Plate XIV. Characters that separate a safe plant from its risky look-alike: leaf attachment, venation, stem markings, bulb and flower.']],
    terms: [
      ['Look-alike', 'A plant easily confused with another; the main cause of serious plant poisoning in adults.'],
      ['Poison centre', 'A 24-hour service that advises the public and doctors on exposures to plants, medicines and chemicals.'],
    ],
    pitfall: ['A plant is safe if it smells right.', 'Smell is unreliable: once your hands smell of a herb, every leaf you pick seems to smell of it. Use several structural characters instead, and when unsure, leave it.'],
    qs: [
      mc('concept', 'Why is mistaken identity the main cause of serious plant poisoning in adults?', [
        ['People collect a toxic plant believing it is an edible or medicinal one', 'Correct.'],
        ['Toxic plants are more common than edible ones', 'Frequency is not the issue.'],
        ['Adults eat more plants than children', 'Children have more exposures; adults have more severe ones from misidentification.'],
        ['Toxic plants taste pleasant', 'Many are bitter; the error is made before tasting.'],
      ], 'Correct identification is the key safety step.', 'Look-alikes', 1),
      mc('application', 'What is the correct first action if a child may have eaten part of an unknown plant and seems well?', [
        ['Call a poison centre for advice and keep a sample or photo of the plant', 'Correct.'],
        ['Make the child vomit', 'Inducing vomiting is not recommended and can cause harm.'],
        ['Wait a few days to see what happens', 'Advice should be sought at once, even if the child looks well.'],
        ['Give salt water to flush the stomach', 'Salt water is dangerous and is not used.'],
      ], 'Ring for expert advice early and keep the plant for identification.', 'What to do after an exposure'),
      mc('transfer', 'Two spring leaves are collected in a wood. One has a single stalk per leaf and a garlic smell; the other has two leaves wrapped around a common stem. Which reasoning is sound?', [
        ['The paired, sheathing leaves do not match wild garlic, so none of this material should be eaten', 'Correct: when any part of a collection does not match, discard it all.'],
        ['Both are wild garlic because they grew together', 'Growing together means nothing.'],
        ['The smell proves the whole handful is wild garlic', 'Hands carry the smell between leaves.'],
        ['Cooking would make both safe', 'Cooking does not remove cardiac glycosides or colchicine.'],
      ], 'If any plant in a handful does not match, throw the whole handful away.', 'Safe foraging reasoning', 2),
      mc('interpretation', 'Poison-centre reports show that serious cases often involve plants collected “for a healthy tea”. What does this suggest about health messaging?', [
        ['Interest in natural remedies needs to come with identification skills and clear warnings', 'Correct.'],
        ['Teas are always dangerous', 'Properly identified, many are safe.'],
        ['Only careless people are poisoned', 'Experienced collectors make these errors too.'],
        ['No plant should ever be used medicinally', 'Regulated herbal medicines are a different matter.'],
      ], 'Education must pair interest with identification and caution.', 'Safety messaging'),
    ],
  },
];
