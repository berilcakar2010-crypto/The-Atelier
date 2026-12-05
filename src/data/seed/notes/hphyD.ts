import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Human Physiology Units 7–8: the renal system, and digestion.
 */
export const hphyD: NoteSpec[] = [
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'hphy-u7-7-1',
    title: 'Filtration, Clearance and Glomerular Filtration Rate',
    core: r`**Filter everything, then take back what you want.** The kidney's strategy is extravagant: about 125 mL of plasma is filtered every minute — 180 L a day, roughly sixty times the plasma volume — and more than 99 % of the water and essentially all of the glucose and amino acids are then reabsorbed. The point of the extravagance is regulation. A system that reabsorbed selectively from a small filtrate could only control what it chose to take; a system that filters everything and reclaims what it wants can control the excretion of anything, including substances it has never encountered.

**Clearance is the one measurement that reveals handling.** The **clearance** of a substance is the volume of plasma cleared of it per unit time:

$$C = \frac{U\times \dot{V}}{P}$$

with $U$ and $P$ its urine and plasma concentrations and $\dot{V}$ the urine flow. Urine creatinine of 60 mg/dL at 1.5 mL/min against a plasma of 1.0 mg/dL gives $60\times1.5/1.0 = 90$ mL/min. Because creatinine is filtered and barely reabsorbed or secreted, its clearance estimates the **glomerular filtration rate** — and the comparison of any other substance's clearance against that figure says immediately what the tubule did to it. A clearance below the filtration rate means net reabsorption; above it means net secretion; equal to it means neither. Inulin is the reference substance because it is filtered and then left alone entirely.

**Filtration fraction and filtered load.** Renal plasma flow is about 600 mL/min, so the **filtration fraction** is $125/600 = 21$ % — only a fifth of the plasma reaching the glomerulus is filtered, and the rest carries on into the peritubular capillaries where it collects what is reabsorbed. The **filtered load** of any freely filtered solute is the filtration rate times its plasma concentration: glucose at 5 mmol/L gives $0.125\times5 = 0.625$ mmol/min, all of which is normally reclaimed.

**Transport maxima make thresholds.** Reabsorption of glucose uses carriers with a maximum rate of about 375 mg/min. Below that the tubule reclaims everything; above it the excess appears in the urine. The plasma concentration at which that happens is the maximum divided by the filtration rate: $375/0.125 = 3000$ mg/L, or 300 mg/dL. That is why glucose appears in the urine only once plasma glucose is well above normal, and why the threshold is a property of the kidney rather than of the pancreas. This is mechanism, not advice for any individual.

**Why plasma creatinine is a poor early warning.** At steady state, production equals excretion, so plasma creatinine is inversely proportional to the filtration rate. Halving the filtration rate doubles the plasma value — so a rise from 1.0 to 2.0 mg/dL means the filtration rate has fallen by half, from 90 to 45 mL/min. But the first halving, from 125 to 62, moves plasma creatinine only from about 0.7 to 1.4 mg/dL, inside or barely outside a laboratory's reference range. A hyperbola is insensitive where it is flat, which is why considerable function can be lost before the number looks abnormal. Mechanism again, and not advice for any individual.`,
    terms: [
      ['Glomerular filtration rate', 'The volume of plasma filtered per minute, about 125 mL/min, estimated by creatinine clearance.'],
      ['Clearance', 'The volume of plasma cleared of a substance per unit time, equal to urine concentration times flow over plasma concentration.'],
      ['Filtration fraction', 'The fraction of renal plasma flow that is filtered, about 21 %.'],
      ['Filtered load', 'The amount of a solute entering the tubule per minute: filtration rate times plasma concentration.'],
      ['Creatinine', 'A product of muscle metabolism, filtered and scarcely transported, whose clearance estimates the filtration rate.'],
    ],
    math: [
      [r`C=\frac{U\dot{V}}{P}`, 'Clearance from urine concentration, urine flow and plasma concentration.'],
      [r`\text{load}=\text{GFR}\times P`, 'Filtered load of a freely filtered solute.'],
    ],
    example: {
      title: 'A clearance from three numbers',
      q: 'Urine creatinine is 60 mg/dL, urine flow 1.5 mL/min and plasma creatinine 1.0 mg/dL. What is the clearance?',
      a: r`$60\times1.5/1.0 = 90$ mL/min, which estimates the glomerular filtration rate because creatinine is filtered and hardly transported.`,
    },
    pitfall: ['“A normal plasma creatinine means a normal filtration rate.”', 'Plasma creatinine is inversely proportional to the filtration rate, and a hyperbola is flat where the rate is high. Losing the first half of filtration moves the number barely outside its reference range, and creatinine production also depends on muscle mass, so a small person can hide a large loss behind a normal value.'],
    extension: ['Why comparing clearances is more informative than measuring either one', 'The clearance of a substance relative to the filtration rate is a direct statement about the tubule, needing no knowledge of transporters. Para-aminohippurate is cleared almost completely in one pass, so its clearance measures plasma flow; inulin is filtered and untouched, so its clearance measures the filtration rate; the ratio of the two gives the filtration fraction. Three numbers, one of them derived, and the whole of glomerular function described without a single biopsy.'],
    checks: [
      { p: 'Urine creatinine is 60 mg/dL, urine flow 1.5 mL/min and plasma creatinine 1.0 mg/dL. What is the clearance in mL/min?', hint: 'Urine concentration times flow, over plasma concentration.', num: 90, tol: 1, why: '60 × 1.5/1.0 = 90 mL/min.' },
      { p: 'With a filtration rate of 125 mL/min and a renal plasma flow of 600 mL/min, what is the filtration fraction as a percentage?', hint: 'The ratio of the two.', num: 20.83, tol: 0.2, why: '125/600 = 20.83 %.' },
    ],
    qs: [
      nq('application', 'Plasma glucose is 5 mmol/L and the filtration rate is 125 mL/min. What is the filtered load of glucose, in mmol/min?', 0.625, 0.005, r`$0.125\ \text{L/min}\times5\ \text{mmol/L} = 0.625$ mmol/min.`, 'Filtered load'),
      nq('application', 'Plasma creatinine doubles from 1.0 to 2.0 mg/dL at a constant production rate. If the clearance was 90 mL/min, what is it now, in mL/min?', 45, 1, r`Clearance is inversely proportional to plasma concentration at steady state, so it halves to 45 mL/min.`, 'Creatinine'),
      nq('application', 'The transport maximum for glucose is 375 mg/min at a filtration rate of 125 mL/min. At what plasma glucose, in mg/dL, does glucose first appear in the urine?', 300, 2, r`$375/0.125 = 3000$ mg/L $= 300$ mg/dL.`, 'Glomerular filtration rate'),
      mc('concept', 'A substance’s clearance is well above the glomerular filtration rate. What does the tubule do to it?', [
        ['It secretes it, adding to what was filtered', 'Correct — only secretion can clear more plasma than was filtered.'],
        ['It reabsorbs it', 'Reabsorption gives a clearance below the filtration rate.'],
        ['It neither secretes nor reabsorbs it', 'That gives a clearance equal to the filtration rate.'],
        ['It metabolises it in the tubular cells', 'Metabolism would lower the amount excreted, not raise the clearance.'],
      ], 'Compare the clearance with the filtration rate and read off the direction.', 'Clearance'),
      mc('transfer', 'Why does the kidney filter 180 L a day only to reabsorb more than 99 % of it?', [
        ['Filtering everything and reclaiming selectively lets it control the excretion of anything, including novel substances', 'Correct — the extravagance buys generality.'],
        ['Because filtration is the only way to move water', 'Water is reabsorbed osmotically throughout the tubule.'],
        ['Because the glomerulus cannot filter selectively', 'It is selective by size and charge; the point is what happens afterwards.'],
        ['To generate heat', 'The metabolic cost is a price paid, not a purpose.'],
      ], 'Ask what a filter-everything design makes possible that a selective one does not.', 'Glomerular filtration rate'),
      mc('interpretation', 'A plasma creatinine rises from 0.7 to 1.4 mg/dL, still near the top of the reference range. What has happened to filtration?', [
        ['It has roughly halved, because plasma creatinine is inversely proportional to the filtration rate', 'Correct — the hyperbola is flat here, which is why the number looks reassuring.'],
        ['It has fallen slightly, in proportion to the rise', 'The relation is inverse, not additive, and a doubling means a halving.'],
        ['It is unchanged, since the value is within range', 'Being within range does not make a doubling meaningless.'],
        ['It has risen, since creatinine is being cleared faster', 'A higher plasma value at constant production means slower clearance.'],
      ], 'Read the shape of the relation, not the reference range. This is mechanism, not advice for any individual.', 'Creatinine'),
    ],
  },
  {
    id: 'hphy-u7-7-2',
    title: 'Concentrating the Urine and Acid–Base Balance',
    core: r`**A gradient built by a loop.** Producing urine more concentrated than plasma requires a hyperosmotic interstitium to draw water out of the collecting duct, and the kidney builds one with a **countercurrent multiplier**. The thick ascending limb of the loop of Henle pumps sodium out without water following, so the fluid leaving it is dilute and the interstitium around it is concentrated; the descending limb, running the other way and permeable to water, equilibrates with that interstitium. Each turn of the loop multiplies a small single-step gradient along the axis of the medulla, reaching about 1200 mOsm/kg at the tip. Urea recycling contributes about half of it, and the vasa recta run countercurrent too so that blood flow does not wash the gradient away.

**The gradient is only useful if the duct can be made permeable.** **Antidiuretic hormone** inserts water channels into the collecting duct, so the same medullary gradient produces either a concentrated small volume or a dilute large one. Osmolarity, not volume, is what the hormone defends: a rise of 1 % in plasma osmolality is enough to provoke secretion, while volume has to fall several per cent before it does. **Free water clearance** quantifies the outcome: with urine at 600 mOsm/kg flowing at 1.5 mL/min against a plasma of 300, osmolar clearance is $1.5\times600/300 = 3$ mL/min, so free water clearance is $1.5 - 3 = -1.5$ mL/min — water is being retained.

**Acid–base balance is one equation used carefully.** The bicarbonate buffer dominates because the lung can remove its acid form:

$$\text{pH} = 6.1 + \log_{10}\frac{[\text{HCO}_3^-]}{0.03\times P_aCO_2}$$

At 24 mmol/L of bicarbonate and 40 mmHg of carbon dioxide the ratio is 20 and the pH is $6.1 + \log_{10}20 = 7.40$. The **Henderson–Hasselbalch equation** separates the two organs cleanly: the numerator is regulated by the kidney over days, the denominator by the lung within minutes. So a raised carbon dioxide at 60 mmHg with an unchanged bicarbonate gives a pH of 7.23 — a respiratory acidosis before any renal compensation; the kidney then raises bicarbonate to bring the ratio back towards 20. Compensation restores the ratio and never quite restores the pH, exactly as a feedback loop with finite gain must.

**The anion gap tells you which acid.** Plasma sodium minus chloride and bicarbonate — $140 - (105 + 24) = 11$ mmol/L — is the unmeasured anion. An acidosis in which bicarbonate has been consumed by an added acid raises that gap, because the acid's anion is in it; an acidosis from bicarbonate loss does not, because chloride replaces the lost bicarbonate. One subtraction therefore distinguishes two mechanisms. Respiratory compensation can also be computed: to restore pH 7.40 at a bicarbonate of 12 mmol/L requires a carbon dioxide of $12/(0.03\times19.95) = 20$ mmHg, and whether a patient has achieved that figure says whether the lung is compensating fully. All of this is mechanism, and it is not advice for any individual.`,
    terms: [
      ['Countercurrent multiplier', 'The loop of Henle’s mechanism for multiplying a small osmotic step into a large medullary gradient.'],
      ['Osmolality', 'Osmoles of solute per kilogram of water, reaching about 1200 mOsm/kg at the medullary tip.'],
      ['Antidiuretic hormone', 'The hormone that makes the collecting duct water-permeable, defending plasma osmolality.'],
      ['Henderson–Hasselbalch equation', 'pH as 6.1 plus the logarithm of bicarbonate over the dissolved carbon dioxide.'],
      ['Anion gap', 'Sodium minus chloride and bicarbonate, which rises when an acid’s own anion is added.'],
    ],
    math: [
      [r`\text{pH}=6.1+\log_{10}\frac{[\text{HCO}_3^-]}{0.03P_aCO_2}`, 'Henderson–Hasselbalch equation for the bicarbonate buffer.'],
      [r`C_{H_2O}=\dot{V}-\frac{\dot{V}U_{\text{osm}}}{P_{\text{osm}}}`, 'Free water clearance from urine flow and osmolalities.'],
    ],
    example: {
      title: 'A normal pH from two numbers',
      q: 'Bicarbonate is 24 mmol/L and arterial carbon dioxide 40 mmHg. What is the pH?',
      a: r`Dissolved carbon dioxide is $0.03\times40 = 1.2$ mmol/L, so the ratio is 20 and $\text{pH} = 6.1+\log_{10}20 = 7.40$.`,
    },
    pitfall: ['“Compensation returns the pH to normal.”', 'It returns the ratio towards 20 and so moves the pH back towards 7.40, but a feedback loop with finite gain always leaves residual error. A fully compensated disturbance still has an abnormal pH, and a pH that is exactly normal in the presence of a large disturbance suggests two opposing disturbances rather than perfect compensation.'],
    extension: ['Why the bicarbonate system buffers better than its pKa suggests', 'A buffer is most effective near its pKa, and 6.1 is more than a unit away from 7.40, so on its own bicarbonate would be a mediocre buffer at blood pH. What rescues it is that its acid form is a gas the lung removes: adding acid converts bicarbonate to carbon dioxide, which is blown off rather than accumulating. An open system beats a closed one with a better pKa, which is why the body’s main buffer is the one with a lung attached.'],
    checks: [
      { p: 'Bicarbonate is 24 mmol/L and arterial carbon dioxide 40 mmHg. What is the pH?', hint: '6.1 plus the log of the ratio.', num: 7.4, tol: 0.01, why: '6.1 + log10(24/1.2) = 6.1 + 1.301 = 7.40.' },
      { p: 'Arterial carbon dioxide rises to 60 mmHg with bicarbonate still 24 mmol/L. What is the pH?', hint: 'Only the denominator has changed.', num: 7.225, tol: 0.01, why: '6.1 + log10(24/1.8) = 6.1 + 1.125 = 7.225.' },
    ],
    qs: [
      nq('application', 'Sodium is 140, chloride 105 and bicarbonate 24 mmol/L. What is the anion gap, in mmol/L?', 11, 0.2, r`$140-(105+24) = 11$ mmol/L.`, 'Anion gap'),
      nq('application', 'Urine flows at 1.5 mL/min at 600 mOsm/kg against a plasma of 300 mOsm/kg. What is the free water clearance, in mL/min?', -1.5, 0.05, r`Osmolar clearance is $1.5\times600/300 = 3$ mL/min, so free water clearance is $1.5-3 = -1.5$ mL/min.`, 'Antidiuretic hormone'),
      nq('application', 'Bicarbonate has fallen to 12 mmol/L. What arterial carbon dioxide, in mmHg, would restore a pH of 7.40?', 20.05, 0.2, r`$7.40 = 6.1+\log_{10}\!\left(12/(0.03P)\right)$ gives $12/(0.03P) = 19.95$, so $P = 20.05$ mmHg.`, 'Henderson–Hasselbalch equation'),
      mc('concept', 'What does the countercurrent multiplier actually multiply?', [
        ['A small osmotic step produced at each level of the loop, into a large gradient along the medulla', 'Correct — the geometry turns a modest single-step gradient into a steep axial one.'],
        ['The volume of filtrate passing through the loop', 'Volume falls along the loop rather than being multiplied.'],
        ['The concentration of antidiuretic hormone', 'The hormone acts on the collecting duct and is not multiplied.'],
        ['The rate of sodium pumping in the ascending limb', 'The pumping rate is the input, not the thing multiplied.'],
      ], 'The multiplication is of a gradient, along an axis.', 'Countercurrent multiplier'),
      mc('transfer', 'A negative free water clearance is measured. What is the body doing?', [
        ['Retaining water, because more solute than water is being excreted relative to plasma', 'Correct — a concentrated urine means net water retention.'],
        ['Excreting excess water', 'That gives a positive free water clearance and a dilute urine.'],
        ['Excreting nothing at all', 'Urine is flowing at 1.5 mL/min in such a measurement.'],
        ['Losing solute without water', 'That would raise, not lower, the free water clearance.'],
      ], 'Compare the urine’s osmolality with the plasma’s. This is mechanism, not advice for any individual.', 'Osmolality'),
      mc('interpretation', 'An acidosis is found with a raised anion gap. What does that distinguish?', [
        ['An acid was added whose own anion is unmeasured, rather than bicarbonate simply being lost', 'Correct — lost bicarbonate is replaced by chloride, which is measured, so the gap stays normal.'],
        ['The acidosis is respiratory rather than metabolic', 'A respiratory acidosis raises carbon dioxide and does not widen the gap.'],
        ['The kidney has stopped excreting acid', 'That is one possible cause but not what the gap itself distinguishes.'],
        ['Compensation is complete', 'The gap says nothing about compensation.'],
      ], 'Ask what replaced the bicarbonate that disappeared. This is mechanism, not advice for any individual.', 'Anion gap'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'hphy-u8-8-1',
    title: 'Motility, Secretion and Digestion',
    core: r`**Two kinds of movement, for two different jobs.** **Peristalsis** is a travelling ring of contraction that propels contents forward; **segmentation** is a stationary pattern of alternating contractions that mixes them without net movement. The stomach and oesophagus mostly propel; the small intestine mostly mixes, because its job is to bring chyme into contact with enzymes and with the absorptive surface rather than to move it on quickly. The result is slow: 2 L of chyme leaving the stomach over 4 hours is about 8.3 mL/min, and a 6 m small intestine traversed in 4 hours is 1.5 m/h, or 25 mm/min — barely perceptible movement for a process that has to be thorough.

**Secretion is the other half, and the stomach's is extraordinary.** Parietal cells secrete hydrogen ions against a gradient of a million to one. Gastric juice at pH 1.5 has a hydrogen ion concentration of $10^{-1.5} = 31.6$ mmol/L, against about $4\times10^{-5}$ mmol/L in blood at pH 7.4 — a difference of 5.9 pH units, so a concentration ratio of nearly $10^{6}$. Secreting about 2.5 L of such juice a day at 150 mmol/L of hydrogen ion means handling 375 mmol of acid daily, and every ion of it is produced by carbonic anhydrase inside the cell, with a bicarbonate ion exported into the blood for each one — the alkaline tide that follows a meal.

**Each enzyme has a pH it needs, which is why the sequence is ordered.** Pepsin works near pH 2 and is irreversibly inactivated above 6; pancreatic enzymes need pH 7–8. Bicarbonate from the pancreas therefore has to neutralise gastric acid before pancreatic digestion can begin, which is why the duodenum has both the highest acid load and the strongest bicarbonate secretion. The order of the organs is an order of pH environments, not merely of anatomy.

**Control is mostly local.** The enteric nervous system has as many neurons as the spinal cord and runs peristalsis, segmentation and most secretion on its own; a length of isolated intestine still conducts a peristaltic reflex. Hormones tune it: gastrin raises acid secretion, cholecystokinin and secretin released by duodenal contents raise pancreatic enzyme and bicarbonate secretion and slow gastric emptying. That last effect is a feedback loop — the arrival of fat and acid in the duodenum slows the delivery of more — and it is why gastric emptying rate is set by the duodenum rather than by the stomach.

**Why the mucosa survives its own secretions.** A mucus layer holding bicarbonate keeps the epithelial surface near neutrality despite a lumen at pH 1.5, tight junctions prevent back-diffusion, and the epithelium is replaced every few days. Failures of that barrier rather than excesses of acid are what produce ulceration, which is why the discovery of a bacterial cause changed the treatment of a disease that had been attributed to acid for a century. This is mechanism, not advice for any individual.`,
    terms: [
      ['Peristalsis', 'A travelling ring of contraction that propels gut contents forward.'],
      ['Segmentation', 'Stationary alternating contractions that mix contents without net propulsion.'],
      ['Gastric secretion', 'Secretion of hydrogen ions and pepsinogen by the stomach, about 2.5 L a day at pH near 1.5.'],
      ['Pancreatic secretion', 'Enzymes and bicarbonate delivered to the duodenum, which neutralise acid and digest at pH 7 to 8.'],
      ['Transit time', 'The time contents take to traverse a segment, about 4 hours for the small intestine.'],
    ],
    math: [
      [r`[\text{H}^+]=10^{-\text{pH}}`, 'Hydrogen ion concentration in mol/L from pH.'],
      [r`\text{acid load}=V\times[\text{H}^+]`, 'Daily acid secreted from volume and concentration.'],
    ],
    example: {
      title: 'How acid is gastric acid',
      q: 'Gastric juice is at pH 1.5. What is its hydrogen ion concentration in mmol/L, and how does it compare with blood at pH 7.4?',
      a: r`$10^{-1.5} = 0.0316$ mol/L $= 31.6$ mmol/L. Blood at pH 7.4 is 5.9 pH units higher, so the ratio is about $10^{5.9}$, nearly a millionfold.`,
    },
    pitfall: ['“Digestion is mainly a matter of having the right enzymes.”', 'Each enzyme needs a pH, a surface and a residence time. Pepsin is destroyed above pH 6 and pancreatic lipase is useless below pH 7, so the enzymes are useless without the bicarbonate that sets the environment, the bile that emulsifies the substrate, and the segmentation that keeps them in contact for hours.'],
    extension: ['Why the duodenum, not the stomach, controls gastric emptying', 'Fat and acid arriving in the duodenum release cholecystokinin and secretin, which slow gastric emptying. That makes the rate of delivery a function of the receiving organ’s current load — a negative feedback loop whose set point is the duodenum’s capacity to neutralise and digest. A stomach that emptied at its own pace would overwhelm it, and the dumping that follows surgical loss of this control is the demonstration.'],
    checks: [
      { p: 'Gastric juice is at pH 1.5. What is its hydrogen ion concentration, in mmol/L?', hint: 'Ten to the minus pH, then convert to millimoles.', num: 31.62, tol: 0.3, why: '10^(−1.5) = 0.03162 mol/L = 31.62 mmol/L.' },
      { p: 'The stomach secretes 2.5 L a day of juice containing 150 mmol/L of hydrogen ion. How many mmol of acid is that per day?', hint: 'Volume times concentration.', num: 375, tol: 2, why: '2.5 × 150 = 375 mmol/day.' },
    ],
    qs: [
      nq('application', 'Two litres of chyme leave the stomach over 4 hours. What is the average rate, in mL/min?', 8.333, 0.05, r`$2000/240 = 8.33$ mL/min.`, 'Transit time'),
      nq('application', 'A 6 m small intestine is traversed in 4 hours. What is the average speed, in mm/min?', 25, 0.3, r`$6000\ \text{mm}/240\ \text{min} = 25$ mm/min.`, 'Segmentation'),
      nq('application', 'Gastric juice is at pH 1.5 and blood at pH 7.4. How many pH units separate them?', 5.9, 0.05, r`$7.4-1.5 = 5.9$ pH units, a concentration ratio of about $10^{5.9}$.`, 'Gastric secretion'),
      mc('concept', 'What is the functional difference between peristalsis and segmentation?', [
        ['Peristalsis propels contents along; segmentation mixes them in place', 'Correct — propulsion and mixing are different jobs.'],
        ['Peristalsis occurs in the small intestine and segmentation in the stomach', 'Both occur in both, with different emphases.'],
        ['Peristalsis is voluntary and segmentation is not', 'Neither is voluntary beyond the upper oesophagus.'],
        ['Segmentation is faster than peristalsis', 'Segmentation produces no net movement at all.'],
      ], 'Ask whether the contents end up somewhere else.', 'Peristalsis'),
      mc('transfer', 'Why must pancreatic bicarbonate reach the duodenum before pancreatic enzymes can work?', [
        ['Those enzymes need pH 7 to 8, and gastric acid arriving in the duodenum is far below that', 'Correct — the bicarbonate creates the environment the enzymes require.'],
        ['Bicarbonate activates the enzymes directly', 'Activation of trypsinogen is by enteropeptidase, not by bicarbonate.'],
        ['Bicarbonate emulsifies fat', 'Bile salts do that.'],
        ['Because enzymes cannot be secreted into an acid duct', 'They are secreted into the same duct as the bicarbonate.'],
      ], 'Each enzyme works in a pH window; check whether the window is open.', 'Pancreatic secretion'),
      mc('interpretation', 'Ulceration is now understood to follow failures of the mucosal barrier rather than excesses of acid. What does the near-neutral pH at the epithelial surface, under a lumen at pH 1.5, support?', [
        ['That the epithelium is normally protected, so disease follows when that protection fails', 'Correct — the barrier, not the acid, is the variable.'],
        ['That gastric acid is not really that acidic', 'It is 31.6 mmol/L of hydrogen ion, a millionfold above blood.'],
        ['That acid plays no part in ulceration', 'It is the agent of injury once the barrier fails.'],
        ['That mucus neutralises the whole lumen', 'The lumen stays at pH 1.5; only the surface layer is neutral.'],
      ], 'Separate the agent of injury from the condition that permits it. This is mechanism, not advice for any individual.', 'Gastric secretion'),
    ],
  },
  {
    id: 'hphy-u8-8-2',
    title: 'Absorption, Metabolic Rate and Energy Balance',
    core: r`**Surface is the design problem, and the answer is folding.** **Absorption** happens across the small intestinal epithelium, and the area available is multiplied three times over: circular folds by about 3, villi by about 10, and microvilli by about 20, taking a few tenths of a square metre of cylinder to tens of square metres of absorptive surface. Each nutrient then has its own route: glucose and galactose on a sodium-coupled transporter that uses the sodium gradient as its energy source, amino acids on several similar carriers, and fat as micelles that deliver monoglycerides and fatty acids to the membrane by diffusion, to be re-esterified and exported in chylomicrons through the lymphatics rather than the portal vein. Sodium-coupled glucose uptake is the reason oral rehydration solutions contain both salt and sugar: the glucose drags the sodium, and the sodium drags the water.

**Metabolic rate is measured as oxygen, and energy balance is an identity.** About 20.2 kJ of heat is released per litre of oxygen consumed on a mixed diet, so a **basal metabolic rate** can be read off a gas measurement: 250 mL/min of oxygen is $0.25\times20.2 = 5.05$ kJ/min, or 7272 kJ/day. The **respiratory quotient** — carbon dioxide produced over oxygen consumed — says what is being burned: 1.0 for carbohydrate, about 0.7 for fat, and 0.8 for the usual mixture, so 200 mL/min of carbon dioxide against 250 of oxygen gives 0.8 and identifies a mixed substrate without a blood test.

**Energy balance leaves no room for argument about the arithmetic.** Intake minus expenditure is storage, and the conversions are known: 17 kJ/g for carbohydrate and protein, 37 kJ/g for fat. So 80 g of carbohydrate is 1360 kJ, and a surplus of 1.5 MJ/day for 60 days is $9\times10^{7}$ J stored as fat at 37 kJ/g — about 2432 g, or 2.4 kg. What is genuinely difficult is not the arithmetic but the measurement: expenditure is the sum of basal rate, physical activity and the **thermic effect** of food, which is about 10 % of intake and so 1000 kJ of a 10 MJ day, and both intake and activity are hard to measure to better than 10 % in free-living people. The identity is exact; the inputs are not.

**Three components, with different variability.** Basal rate scales with lean mass and is remarkably consistent for a given body composition. Activity is the term that varies most between people and within a day. The thermic effect is small but real, larger for protein than for fat. Because basal rate tracks lean mass, losing weight lowers expenditure, so a fixed deficit produces a decelerating loss rather than a linear one — a consequence of the same arithmetic, not an exception to it. This is mechanism, not advice for any individual.

**Why the portal vein and the lymphatic route differ.** Water-soluble nutrients go to the liver first through the portal vein, so the liver sees and processes them before the rest of the body does — the first-pass effect. Fat bypasses that, entering the systemic circulation through the thoracic duct, so a fatty meal reaches peripheral tissues without hepatic pre-processing. The anatomical difference is the reason the two classes of nutrient have such different postprandial time courses.`,
    terms: [
      ['Absorption', 'Transfer of nutrients across the intestinal epithelium, over a surface multiplied by folds, villi and microvilli.'],
      ['Basal metabolic rate', 'Energy expenditure at rest, measurable as oxygen consumption at about 20.2 kJ per litre.'],
      ['Respiratory quotient', 'Carbon dioxide produced per oxygen consumed, 1.0 for carbohydrate and about 0.7 for fat.'],
      ['Energy balance', 'Intake minus expenditure equals storage, with 17 kJ/g for carbohydrate and protein and 37 kJ/g for fat.'],
      ['Thermic effect', 'The energy spent digesting and processing food, about 10 % of intake.'],
    ],
    math: [
      [r`\text{BMR}=\dot{V}O_2\times20.2`, 'Metabolic rate in kJ from oxygen consumption in litres.'],
      [r`\Delta\text{store}=\text{intake}-\text{expenditure}`, 'Energy balance as an identity.'],
    ],
    example: {
      title: 'A metabolic rate from a gas measurement',
      q: 'Oxygen consumption is 250 mL/min. What is the daily metabolic rate at 20.2 kJ per litre?',
      a: r`$0.25\times20.2 = 5.05$ kJ/min, and $5.05\times1440 = 7272$ kJ/day.`,
    },
    pitfall: ['“Energy balance is only a theory because people lose weight at different rates.”', 'The identity is exact; the terms are hard to measure. Self-reported intake is commonly 20 % low, activity expenditure varies severalfold between people, and basal rate falls as lean mass falls. Different outcomes from a nominally equal deficit reflect unmeasured terms, not a failure of the accounting.'],
    extension: ['Why oral rehydration solutions must contain sugar as well as salt', 'The intestinal glucose transporter carries sodium with every glucose molecule, so glucose in the lumen drives sodium absorption even when the epithelium is secreting fluid. Sodium absorption then draws water osmotically. Salt alone is absorbed poorly in a secreting gut, and sugar alone leaves the sodium behind and can worsen the osmotic load. The combination works because the transporter couples them, which is why the ratio matters and why this is one of the cheapest interventions in medicine. This is mechanism, not advice for any individual.'],
    checks: [
      { p: 'Oxygen consumption is 250 mL/min at 20.2 kJ per litre. What is the daily metabolic rate, in kJ/day?', hint: 'Convert to litres per minute, then to a day.', num: 7272, tol: 20, why: '0.25 × 20.2 × 1440 = 7272 kJ/day.' },
      { p: 'Carbon dioxide production is 200 mL/min and oxygen consumption 250 mL/min. What is the respiratory quotient?', hint: 'One over the other.', num: 0.8, tol: 0.01, why: '200/250 = 0.80, a mixed substrate.' },
    ],
    qs: [
      nq('application', 'A surplus of 1.5 MJ/day is stored as fat at 37 kJ/g for 60 days. How many grams are stored?', 2432.4, 10, r`$1.5\times10^{6}\times60/37\,000 = 2432$ g.`, 'Energy balance'),
      nq('application', 'A meal contains 80 g of carbohydrate at 17 kJ/g. How many kJ is that?', 1360, 5, r`$80\times17 = 1360$ kJ.`, 'Energy balance'),
      nq('application', 'The thermic effect of food is about 10 % of intake. For a 10 MJ daily intake, how many kJ does it account for?', 1000, 10, r`$0.10\times10\,000 = 1000$ kJ.`, 'Thermic effect'),
      mc('concept', 'What does a respiratory quotient of 0.7 indicate?', [
        ['Mainly fat is being oxidised', 'Correct — fat’s oxidation produces less carbon dioxide per oxygen consumed.'],
        ['Mainly carbohydrate is being oxidised', 'That gives a quotient of 1.0.'],
        ['The subject is hyperventilating', 'Hyperventilation changes carbon dioxide excretion transiently, not steady-state substrate use.'],
        ['Protein is the only substrate', 'Protein sits near 0.8, between the two.'],
      ], 'The quotient is a stoichiometric fingerprint of the fuel.', 'Respiratory quotient'),
      mc('transfer', 'Why does fat absorbed from a meal reach peripheral tissues without passing through the liver first?', [
        ['Chylomicrons enter the lymphatics and reach the circulation through the thoracic duct, bypassing the portal vein', 'Correct — the route, not the molecule, is what differs.'],
        ['Fat is too large to enter any blood vessel', 'It enters lymphatic capillaries, which are vessels.'],
        ['The liver cannot process fat', 'It processes a great deal of fat, just not on this first pass.'],
        ['Fat is absorbed in the colon', 'Fat absorption is in the small intestine.'],
      ], 'Follow the vessel the nutrient enters.', 'Absorption'),
      mc('interpretation', 'Two people run the same nominal daily deficit and lose weight at different rates. What is the most likely explanation?', [
        ['One or more of the terms — intake, activity, or basal rate as lean mass changes — is not what it was assumed to be', 'Correct — the identity holds and the measurement does not.'],
        ['Energy balance does not apply to everyone', 'It is an accounting identity and applies to everything.'],
        ['One of them has a faster metabolism independent of body composition', 'Basal rate tracks lean mass closely; large unexplained differences are rare.'],
        ['The thermic effect of food can exceed intake', 'It is about 10 % of intake, never more than it.'],
      ], 'When an identity gives different answers, suspect its inputs. This is mechanism, not advice for any individual.', 'Basal metabolic rate'),
    ],
  },
];
