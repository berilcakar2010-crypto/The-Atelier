import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Ejection fraction, as a percentage, for an end-diastolic volume of 130 mL and end-systolic volume `esv`. */
export const ejectionFraction = (esv: number) => ((130 - esv) / 130) * 100;
/** Fold rise in vascular resistance when a vessel's radius falls to fraction `f` of its original value. */
export const resistanceFold = (f: number) => 1 / f ** 4;
/** Alveolar ventilation, in mL/min, for a 500 mL tidal volume at 12 breaths/min with dead space `vd`. */
export const alveolarVent = (vd: number) => (500 - vd) * 12;
/** Haemoglobin saturation, as a percentage, at partial pressure p mmHg with P50 = 26 mmHg and n = 2.7. */
export const hillSat = (p: number) => (p ** 2.7 / (p ** 2.7 + 26 ** 2.7)) * 100;
/** Creatinine clearance, in mL/min, for urine creatinine `u` mg/dL at 1.5 mL/min against a plasma of 1.0 mg/dL. */
export const creatClearance = (u: number) => (u * 1.5) / 1.0;
/** Blood pH from the Henderson–Hasselbalch equation at 24 mmol/L bicarbonate and `co2` mmHg. */
export const buffPh = (co2: number) => 6.1 + Math.log10(24 / (0.03 * co2));
/** Hydrogen ion concentration, in mmol/L, of a secretion at the given pH. */
export const acidConc = (ph: number) => 10 ** -ph * 1000;
/** Daily metabolic rate, in kJ/day, from an oxygen consumption of `vo2` mL/min at 20.2 kJ/L. */
export const metabolicRate = (vo2: number) => (vo2 / 1000) * 20.2 * 1440;

export const HPHY_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'hphy-u5-5-1',
    title: 'Eject the Volume',
    intro: 'Three cardiac numbers everyone quotes come out of two volumes and a rate.',
    rounds: [
      dial({
        prompt: r`End-diastolic volume is 130 mL. Slide the end-systolic volume until the ejection fraction reaches **61.5 %**.`,
        label: 'end-systolic volume', unit: 'mL', range: [20, 120], step: 0.1, start: 100,
        value: ejectionFraction, target: 61.54, tol: 0.2,
        readout: (x) => `ejection fraction ${ejectionFraction(x).toFixed(1)} %`,
        reveal: (x) => `You chose ${x.toFixed(1)} mL. The answer is 50.0 mL.`,
        why: '80/130 = 61.5 %. Note what the fraction does not tell you: a small ventricle ejecting 62 % of very little delivers a low output, so the fraction and the output are different questions and both need the volumes behind them.',
      }),
      sort('Sort these changes by whether they raise or lower stroke volume, with the other two determinants held constant.', ['Raises stroke volume', 'Lowers stroke volume'], [
        ['A rise in venous return, raising preload', 0],
        ['Sympathetic stimulation raising contractility', 0],
        ['Venoconstriction shifting blood towards the heart', 0],
        ['A rise in aortic pressure against which the ventricle must eject', 1],
        ['A fall in filling time at a very high heart rate', 1],
        ['A fall in blood volume after haemorrhage', 1],
      ], 'Preload, contractility and afterload are independent, and a clinical change in output has to be assigned to one of them. This is mechanism, not advice for any individual.'),
    ],
  },
  {
    id: 'hphy-u5-5-2',
    title: 'Narrow the Vessel',
    intro: 'Resistance goes as the inverse fourth power of radius, which is the most consequential exponent in physiology.',
    rounds: [
      dial({
        prompt: r`Slide an arteriole's radius, as a fraction of its original value, until its resistance has risen **2.441-fold**.`,
        label: 'radius', unit: '× original', range: [0.5, 1.5], step: 0.001, start: 1,
        value: resistanceFold, target: 2.4414, tol: 0.02,
        readout: (x) => `resistance ${resistanceFold(x).toFixed(3)}× original`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.800.`,
        why: '1/0.8⁴ = 2.441. A 20 % narrowing more than doubles resistance, which is how a small amount of smooth muscle redistributes blood between organs without the heart doing anything differently.',
      }),
      match('Match each cardiovascular quantity to what sets it.', [
        ['Mean arterial pressure', 'Cardiac output multiplied by systemic vascular resistance, plus right atrial pressure'],
        ['Pulse pressure', 'Stroke volume divided by arterial compliance, so it widens as the aorta stiffens'],
        ['Systemic vascular resistance', 'Mostly arteriolar radius, to the inverse fourth power'],
        ['How much blood is available to fill the heart', 'Venous tone, since about two thirds of the blood volume sits in the compliant veins'],
        ['Flow through any one organ', 'The pressure across it divided by its own resistance, which it controls locally'],
      ], 'Each quantity has its own determinant, which is why a single blood pressure reading is three different measurements badly summarised.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'hphy-u6-6-1',
    title: 'Subtract the Dead Space',
    intro: 'Minute ventilation is nearly uninformative. Alveolar ventilation is the quantity that matters.',
    rounds: [
      dial({
        prompt: r`Tidal volume is 500 mL at 12 breaths per minute. Slide the dead space until alveolar ventilation falls to **4200 mL/min**.`,
        label: 'dead space', unit: 'mL', range: [0, 400], step: 1, start: 0,
        value: alveolarVent, target: 4200, tol: 10,
        readout: (x) => `${alveolarVent(x).toFixed(0)} mL/min of alveolar ventilation`,
        reveal: (x) => `You chose ${x.toFixed(0)} mL. The answer is 150 mL.`,
        why: '(500 − 150) × 12 = 4200 mL/min. The same 6 L/min taken as 250 mL at 24 per minute gives only 2400, because the dead space is subtracted from every breath and frequency multiplies the penalty.',
      }),
      order('Put these steps in the order that gets oxygen from the atmosphere to the pulmonary capillary.', [
        'Inspired air is humidified in the airways, lowering its oxygen partial pressure to about 150 mmHg',
        'Part of each breath fills the conducting airways, where no exchange occurs',
        'The remainder reaches the alveoli as alveolar ventilation',
        'Carbon dioxide arriving from the blood displaces alveolar oxygen in proportion to the exchange ratio',
        'Oxygen diffuses across the alveolar membrane down its partial pressure gradient',
        'Capillary blood equilibrates with alveolar gas, leaving a small alveolar-arterial gradient',
      ], 'The alveolar gas equation sits at step four, which is why it separates “not enough air arriving” from “the air that arrives is not getting into the blood”.'),
    ],
  },
  {
    id: 'hphy-u6-6-2',
    title: 'Saturate the Haemoglobin',
    intro: 'The binding curve is sigmoid for two reasons, and each half of the shape does a different job.',
    rounds: [
      dial({
        prompt: r`Haemoglobin has a P50 of 26 mmHg and a Hill exponent of 2.7. Slide the oxygen partial pressure until saturation reaches **90.0 %**.`,
        label: 'oxygen partial pressure', unit: 'mmHg', range: [10, 120], step: 0.01, start: 25,
        value: hillSat, target: 90, tol: 0.15,
        readout: (x) => `${hillSat(x).toFixed(1)} % saturated`,
        reveal: (x) => `You chose ${x.toFixed(2)} mmHg. The answer is 58.67 mmHg.`,
        why: 'Saturation reaches 90 % at 26 × 9^(1/2.7) = 58.67 mmHg. Above that the curve is nearly flat, which is the safety margin on loading; the steep part below it is what lets a tissue extract oxygen for a small fall in pressure.',
      }),
      sort('Sort these by whether they shift the oxygen binding curve rightward, favouring unloading, or leftward.', ['Shifts rightward', 'Shifts leftward'], [
        ['A fall in pH in an exercising muscle', 0],
        ['A rise in carbon dioxide', 0],
        ['A rise in temperature', 0],
        ['A rise in 2,3-bisphosphoglycerate', 0],
        ['A rise in pH as carbon dioxide is lost in the lung', 1],
        ['A fall in temperature', 1],
      ], 'Every condition that marks a tissue working hard shifts the curve towards unloading, so the delivery is matched to demand with no messenger sent.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'hphy-u7-7-1',
    title: 'Clear the Plasma',
    intro: 'A clearance is three numbers multiplied and divided, and comparing it with the filtration rate reveals the tubule.',
    rounds: [
      dial({
        prompt: r`Urine flows at 1.5 mL/min against a plasma creatinine of 1.0 mg/dL. Slide the urine creatinine until the clearance reaches **90 mL/min**.`,
        label: 'urine creatinine', unit: 'mg/dL', range: [10, 200], step: 0.1, start: 150,
        value: creatClearance, target: 90, tol: 0.3,
        readout: (x) => `clearance ${creatClearance(x).toFixed(1)} mL/min`,
        reveal: (x) => `You chose ${x.toFixed(1)} mg/dL. The answer is 60.0 mg/dL.`,
        why: '60 × 1.5/1.0 = 90 mL/min. Because creatinine is filtered and hardly transported, this estimates the filtration rate — and any other substance’s clearance read against it says at once whether the tubule reabsorbed or secreted it.',
      }),
      match('Match each substance to what its clearance measures or shows.', [
        ['Inulin', 'The glomerular filtration rate, since it is filtered and then left entirely alone'],
        ['Para-aminohippurate', 'Renal plasma flow, since it is cleared almost completely in one pass'],
        ['Glucose below its transport maximum', 'Complete reabsorption, so a clearance of essentially zero'],
        ['A substance with a clearance above the filtration rate', 'Net tubular secretion, since filtration alone cannot clear that much plasma'],
        ['The ratio of inulin to para-aminohippurate clearance', 'The filtration fraction, about 21 %'],
      ], 'Comparing clearances describes the whole of glomerular and tubular function without any knowledge of individual transporters.'),
    ],
  },
  {
    id: 'hphy-u7-7-2',
    title: 'Balance the Books',
    intro: 'One equation, two organs: the kidney sets the numerator and the lung the denominator.',
    rounds: [
      dial({
        prompt: r`Bicarbonate is 24 mmol/L. Slide the arterial carbon dioxide until the pH falls to **7.225**.`,
        label: 'arterial carbon dioxide', unit: 'mmHg', range: [20, 100], step: 0.1, start: 40,
        value: buffPh, target: 7.224939, tol: 0.004,
        readout: (x) => `pH ${buffPh(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} mmHg. The answer is 60.0 mmHg.`,
        why: '6.1 + log10(24/1.8) = 7.225. The kidney would then raise bicarbonate to push the ratio back towards 20 — restoring the ratio but never quite the pH, exactly as a feedback loop with finite gain must.',
      }),
      sort('Sort these disturbances by whether the lung or the kidney is the organ at fault.', ['The lung', 'The kidney or a metabolic cause'], [
        ['A rise in arterial carbon dioxide to 60 mmHg with a normal bicarbonate', 0],
        ['A fall in arterial carbon dioxide to 25 mmHg from hyperventilation', 0],
        ['A fall in bicarbonate to 12 mmol/L with a raised anion gap', 1],
        ['A fall in bicarbonate from intestinal loss, with a normal anion gap', 1],
        ['A rise in bicarbonate from prolonged vomiting', 1],
        ['A failure to excrete acid, lowering bicarbonate over days', 1],
      ], 'The numerator is the kidney’s and the denominator the lung’s, so reading which one moved first names the organ. The anion gap then distinguishes an added acid from a lost base. None of this is advice for any individual.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'hphy-u8-8-1',
    title: 'Acidify the Stomach',
    intro: 'A pH is a logarithm, and the stomach moves protons against a millionfold gradient.',
    rounds: [
      dial({
        prompt: r`Slide the pH of gastric juice until its hydrogen ion concentration reaches **31.62 mmol/L**.`,
        label: 'gastric pH', range: [1, 3], step: 0.001, start: 2.5,
        value: acidConc, target: 31.622777, tol: 0.15,
        readout: (x) => `${acidConc(x).toFixed(2)} mmol/L of hydrogen ion`,
        reveal: (x) => `You chose pH ${x.toFixed(3)}. The answer is pH 1.500.`,
        why: '10^(−1.5) mol/L is 31.6 mmol/L, against 4 × 10⁻⁵ mmol/L in blood — 5.9 pH units, so nearly a millionfold. Every proton of it is made by carbonic anhydrase, with a bicarbonate exported to the blood for each one.',
      }),
      order('Put these steps in the order a meal passes through them.', [
        'Chewing and salivary amylase begin starch digestion at near-neutral pH',
        'Gastric acid at pH 1.5 denatures protein and activates pepsin',
        'Duodenal contents release secretin and cholecystokinin, which slow gastric emptying',
        'Pancreatic bicarbonate neutralises the acid, raising the pH to 7 or 8',
        'Pancreatic enzymes and bile salts digest and emulsify at that pH',
        'Segmentation keeps chyme in contact with the absorptive surface for hours',
      ], 'The order of the organs is an order of pH environments: pepsin is destroyed above pH 6 and pancreatic lipase is useless below pH 7, so the sequence cannot be rearranged.'),
    ],
  },
  {
    id: 'hphy-u8-8-2',
    title: 'Measure the Metabolism',
    intro: 'A metabolic rate is an oxygen measurement, and energy balance is an identity with hard-to-measure terms.',
    rounds: [
      dial({
        prompt: r`Each litre of oxygen consumed releases 20.2 kJ. Slide the oxygen consumption until the daily metabolic rate reaches **7272 kJ/day**.`,
        label: 'oxygen consumption', unit: 'mL/min', range: [100, 500], step: 0.1, start: 400,
        value: metabolicRate, target: 7272, tol: 15,
        readout: (x) => `${metabolicRate(x).toFixed(0)} kJ/day`,
        reveal: (x) => `You chose ${x.toFixed(1)} mL/min. The answer is 250.0 mL/min.`,
        why: '0.25 × 20.2 × 1440 = 7272 kJ/day. The carbon dioxide produced alongside it gives the respiratory quotient and so names the fuel: 1.0 for carbohydrate, 0.7 for fat, 0.8 for the usual mixture.',
      }),
      match('Match each quantity to its value or meaning in energy metabolism.', [
        ['Energy released per litre of oxygen consumed', 'About 20.2 kJ on a mixed diet, which turns a gas measurement into a metabolic rate'],
        ['A respiratory quotient of 1.0', 'Carbohydrate is the fuel being oxidised'],
        ['A respiratory quotient of about 0.7', 'Fat is the fuel being oxidised'],
        ['The thermic effect of food', 'About 10 % of intake, spent digesting and processing it'],
        ['Energy stored per gram of fat', 'About 37 kJ, against 17 kJ per gram of carbohydrate or protein'],
      ], 'The identity intake minus expenditure equals storage is exact; what is hard is measuring intake and activity to better than 10 % in free-living people. This is mechanism, not advice for any individual.'),
    ],
  },
];
