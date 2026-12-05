import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Human Physiology Units 5–6: the cardiovascular system, and respiration.
 */
export const hphyC: NoteSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'hphy-u5-5-1',
    title: 'The Cardiac Cycle, Stroke Volume and Cardiac Output',
    core: r`**One cycle, four phases, two valves.** The **cardiac cycle** is a sequence of pressure changes with valves opening and closing passively whenever the pressure across them reverses. During filling, the mitral valve is open and the ventricle fills to its **end-diastolic volume**, about 130 mL. The ventricle then contracts with both valves shut — isovolumic contraction — until its pressure exceeds aortic pressure, the aortic valve opens, and ejection leaves an end-systolic volume of about 50 mL. Finally isovolumic relaxation drops ventricular pressure below atrial pressure and the mitral valve opens again. Nothing in that sequence requires active valve control: the valves simply follow the pressure gradient.

**The three numbers everyone quotes come out of two.** **Stroke volume** is the difference, $130 - 50 = 80$ mL. **Ejection fraction** is the stroke volume as a proportion of what was there to eject, $80/130 = 62$ %. **Cardiac output** is stroke volume times heart rate, $80\times70 = 5600$ mL/min, about 5.6 L/min — roughly the whole blood volume every minute. Dividing by body surface area gives the cardiac index, $5.6/1.8 = 3.1$ L/min/m², which is how outputs are compared between people of different size.

**Why the heart matches its output to its input.** Stretch a cardiac muscle fibre and it produces more force on the following beat: the Frank–Starling mechanism, which is the ascending limb of the same length–tension relation as skeletal muscle, with the additional feature that stretch increases the myofilaments' sensitivity to calcium. The consequence is that a ventricle given more blood ejects more, beat by beat, with no nervous signal involved. That is what keeps the two ventricles' outputs equal over time, since any mismatch changes the filling of the other side and corrects itself.

**Three independent handles on output.** Preload is the filling — raise it and stroke volume rises along the Frank–Starling relation. Contractility is the force at a given length — sympathetic stimulation raises it, shifting the whole relation upward. Afterload is the pressure the ventricle must exceed to eject — raise it and stroke volume falls at a given preload and contractility. A clinical change in output always has to be assigned to one of the three, and they can move in opposite directions at the same time.

**Rate buys output until it steals filling.** Output is the product of stroke volume and rate, but filling happens in diastole, and diastole is what shortens when rate rises. At 70 beats per minute the cycle lasts 857 ms, of which systole takes roughly 200 ms, leaving 657 ms to fill. At 180 beats per minute the cycle is 333 ms and systole still takes about 200 ms, leaving only 133 ms. That is why output rises with rate up to a point and then falls, and why a very fast rhythm can reduce output despite the extra beats. This is mechanism, not advice for any individual.`,
    terms: [
      ['Cardiac cycle', 'The sequence of filling, isovolumic contraction, ejection and isovolumic relaxation, with valves following pressure gradients.'],
      ['End-diastolic volume', 'The ventricular volume at the end of filling, around 130 mL, which sets preload.'],
      ['Stroke volume', 'The volume ejected in one beat, end-diastolic minus end-systolic volume.'],
      ['Ejection fraction', 'Stroke volume as a fraction of end-diastolic volume, about 62 % in a healthy ventricle.'],
      ['Cardiac output', 'Stroke volume times heart rate, about 5.6 L/min at rest.'],
    ],
    math: [
      [r`SV=EDV-ESV,\quad EF=\frac{SV}{EDV}`, 'Stroke volume and ejection fraction from the two ventricular volumes.'],
      [r`CO=SV\times HR`, 'Cardiac output from stroke volume and heart rate.'],
    ],
    example: {
      title: 'From two volumes to an output',
      q: 'End-diastolic volume is 130 mL, end-systolic volume 50 mL and heart rate 70 per minute. Find stroke volume, ejection fraction and cardiac output.',
      a: r`$SV = 80$ mL, $EF = 80/130 = 62$ %, and $CO = 80\times70 = 5600$ mL/min $= 5.6$ L/min.`,
    },
    pitfall: ['“A normal ejection fraction means a normal cardiac output.”', 'The fraction is a ratio. A small, poorly filling ventricle can eject 62 % of very little and deliver a low output, and a dilated one can eject 40 % of a large volume and deliver a normal output. Fraction and output answer different questions, and both need the volumes behind them.'],
    extension: ['Why the Frank–Starling mechanism makes the two ventricles self-balancing', 'Suppose the right ventricle briefly ejects more than the left. The extra blood arrives in the pulmonary circulation and then in the left atrium, raising left ventricular filling; by the Frank–Starling relation the left ventricle ejects more on the next beats until the two outputs match again. No signalling is needed, and the correction is automatic — the clearest case in the body of a mechanical feedback loop with no sensor.'],
    checks: [
      { p: 'End-diastolic volume is 130 mL and end-systolic volume 50 mL. What is the stroke volume in mL?', hint: 'The difference between the two.', num: 80, tol: 1, why: '130 − 50 = 80 mL.' },
      { p: 'With that stroke volume and a heart rate of 70 per minute, what is the cardiac output in mL/min?', hint: 'Multiply by the rate.', num: 5600, tol: 20, why: '80 × 70 = 5600 mL/min.' },
    ],
    qs: [
      nq('application', 'With an end-diastolic volume of 130 mL and a stroke volume of 80 mL, what is the ejection fraction as a percentage?', 61.54, 0.3, r`$80/130 = 61.5$ %.`, 'Ejection fraction'),
      nq('application', 'Cardiac output is 5.6 L/min and body surface area is 1.8 m². What is the cardiac index, in L/min/m²?', 3.111, 0.02, r`$5.6/1.8 = 3.11$ L/min/m².`, 'Cardiac output'),
      nq('application', 'At a heart rate of 180 per minute, systole still takes 200 ms. How many milliseconds are left for diastole?', 133.3, 0.5, r`The cycle is $60\,000/180 = 333.3$ ms, so diastole is $333.3-200 = 133.3$ ms.`, 'Cardiac cycle'),
      mc('concept', 'Why do the heart valves need no active control?', [
        ['They open and close passively whenever the pressure across them reverses', 'Correct — the cycle of pressures does all the switching.'],
        ['They are opened by the conduction system', 'The conduction system times the muscle, not the valves.'],
        ['They are held open by papillary muscles', 'Those prevent prolapse of a closed valve rather than opening it.'],
        ['They are controlled by the autonomic nervous system', 'Autonomic nerves act on rate and contractility.'],
      ], 'A one-way valve in a pressure cycle needs no instructions.', 'Cardiac cycle'),
      mc('transfer', 'Afterload rises sharply while preload and contractility are unchanged. What happens to stroke volume, and why?', [
        ['It falls, because the ventricle must reach a higher pressure before it can eject', 'Correct — more of the contraction is spent isovolumically.'],
        ['It rises, because the ventricle contracts harder', 'Contractility is unchanged by definition here.'],
        ['It is unchanged, since stroke volume depends only on filling', 'Afterload is one of its three determinants.'],
        ['It rises, because ejection becomes faster', 'Ejection becomes slower and shorter, not faster.'],
      ], 'Separate preload, contractility and afterload before predicting.', 'Stroke volume'),
      mc('interpretation', 'Output rises as heart rate goes from 70 to 140 per minute, then falls as it goes to 200. What explains the reversal?', [
        ['Diastole shortens until filling is inadequate, so stroke volume falls faster than rate rises', 'Correct — the extra beats no longer compensate for the smaller ones.'],
        ['The heart muscle fatigues within seconds', 'Cardiac muscle does not fatigue like this.'],
        ['Ejection fraction falls because contractility falls at high rates', 'Contractility generally rises with rate.'],
        ['The valves cannot close fast enough', 'Valve closure keeps up at these rates.'],
      ], 'Output is a product, and one of its factors is being squeezed. This is mechanism, not advice for any individual.', 'End-diastolic volume'),
    ],
  },
  {
    id: 'hphy-u5-5-2',
    title: 'Pressure, Flow and Resistance in the Circulation',
    core: r`**One relation, used everywhere.** Flow through any part of the circulation is the pressure difference across it divided by its resistance, $Q = \Delta P / R$. Applied to the whole systemic circuit, $\Delta P$ is **mean arterial pressure** minus right atrial pressure, $Q$ is cardiac output, and $R$ is the systemic **vascular resistance**. With a mean arterial pressure of 93 mmHg, a right atrial pressure of 5 mmHg and an output of 5.6 L/min, resistance is $(93.3-5)/5.6 = 15.8$ mmHg·min/L. Every statement about blood pressure is a statement about two of these three quantities.

**Mean arterial pressure is not the average of the two numbers.** Because diastole occupies roughly twice as much of the cycle as systole, the useful approximation is diastolic pressure plus a third of the **pulse pressure**:

$$\text{MAP} \approx P_{\text{dia}} + \tfrac13(P_{\text{sys}}-P_{\text{dia}})$$

For 120/80 that is $80 + 40/3 = 93$ mmHg, not 100. The pulse pressure itself — 40 mmHg here — is a different quantity with a different meaning: it reflects the stroke volume ejected into the **compliance** of the aorta, so it widens when stroke volume rises or when the aorta stiffens with age.

**Resistance is dominated by the smallest vessels, and by the fourth power of radius.** Poiseuille's law gives $R \propto \eta L / r^4$ for steady laminar flow through a rigid tube. The fourth power is the whole story of vascular control: a 20 % narrowing of the radius raises resistance by $1/0.8^4 = 2.44$, so a muscular arteriole can change its flow severalfold with a small change in diameter. It also explains where the resistance is: capillaries are narrower than arterioles, but there are so many in parallel that their combined resistance is modest, while the arterioles are both narrow and comparatively few. Arterioles are therefore the resistance vessels and the site of almost all regulation. Blood is non-Newtonian and the vessels are not rigid, so Poiseuille's law is a scaling argument here rather than an exact calculation.

**Capacitance is where the blood is.** About two thirds of the blood volume sits in the systemic veins, whose compliance is far higher than that of arteries: adding 40 mL to a venous bed that raises pressure by 50 mmHg per 40 mL would be an artery, whereas veins accept the same volume for a few mmHg. The practical consequence is that venous tone, not arterial tone, controls how much blood is available to fill the heart, so sympathetic venoconstriction raises cardiac output by raising preload.

**Hypertension as the same equation.** A sustained rise in mean arterial pressure must come from a rise in cardiac output, a rise in resistance, or both. In most long-standing hypertension output is normal and resistance is raised, which is why treatment aimed at resistance or at the volume that sets output works and treatment aimed at the symptom does not. This is mechanism, not advice for any individual.`,
    terms: [
      ['Mean arterial pressure', 'The time-averaged arterial pressure, approximated by diastolic pressure plus a third of the pulse pressure.'],
      ['Vascular resistance', 'The pressure difference divided by the flow through a circuit, concentrated in the arterioles.'],
      ['Poiseuille’s law', 'Resistance in proportion to viscosity and length and to the inverse fourth power of radius.'],
      ['Compliance', 'Volume change per unit pressure change, high in veins and low in arteries.'],
      ['Pulse pressure', 'Systolic minus diastolic pressure, set by stroke volume and arterial compliance.'],
    ],
    math: [
      [r`Q=\frac{\Delta P}{R}`, 'Flow from pressure difference and resistance.'],
      [r`R\propto\frac{\eta L}{r^4}`, 'Poiseuille scaling of resistance with radius.'],
    ],
    example: {
      title: 'Mean pressure and resistance from a blood pressure reading',
      q: 'Blood pressure is 120/80, right atrial pressure 5 mmHg and cardiac output 5.6 L/min. Find mean arterial pressure and systemic vascular resistance.',
      a: r`$\text{MAP} = 80 + 40/3 = 93.3$ mmHg, so $R = (93.3-5)/5.6 = 15.8$ mmHg·min/L.`,
    },
    pitfall: ['“Mean arterial pressure is the average of systolic and diastolic.”', 'That would be 100 mmHg for 120/80, which overstates it by about 7 mmHg, because the heart spends about two thirds of each cycle in diastole. Use diastolic plus a third of the pulse pressure, and remember that even this is an approximation that fails at high heart rates where diastole is short.'],
    extension: ['Why the fourth power is the single most consequential exponent in physiology', 'Flow at a fixed pressure scales as the fourth power of radius, so halving a vessel’s radius cuts its flow sixteenfold. This gives smooth muscle enormous leverage: a few per cent of diameter change redistributes blood between organs without the heart doing anything differently. The same exponent is why a modest narrowing in a vessel matters out of proportion to its appearance, and why viscosity — which enters only to the first power — is comparatively unimportant.'],
    checks: [
      { p: 'Blood pressure is 120/80 mmHg. What is the mean arterial pressure in mmHg, using diastolic plus a third of the pulse pressure?', hint: 'Pulse pressure is 40 mmHg.', num: 93.33, tol: 0.3, why: '80 + 40/3 = 93.33 mmHg.' },
      { p: 'With that mean arterial pressure, a right atrial pressure of 5 mmHg and a cardiac output of 5.6 L/min, what is the systemic vascular resistance in mmHg·min/L?', hint: 'Pressure difference over flow.', num: 15.77, tol: 0.1, why: '(93.33 − 5)/5.6 = 15.77 mmHg·min/L.' },
    ],
    qs: [
      nq('application', 'What is the pulse pressure, in mmHg, for a blood pressure of 120/80?', 40, 0.5, r`$120-80 = 40$ mmHg.`, 'Pulse pressure'),
      nq('application', 'An arteriole’s radius falls to 80 % of its original value. By what factor does its resistance rise?', 2.4414, 0.005, r`$1/0.8^4 = 2.4414$.`, 'Poiseuille’s law'),
      nq('application', 'Adding 40 mL to a vascular bed raises its pressure by 50 mmHg. What is its compliance, in mL/mmHg?', 0.8, 0.01, r`$40/50 = 0.8$ mL/mmHg.`, 'Compliance'),
      mc('concept', 'Why are the arterioles rather than the capillaries the main site of vascular resistance?', [
        ['Capillaries are narrower but so numerous in parallel that their combined resistance is modest, while arterioles are narrow and comparatively few', 'Correct — resistance in parallel falls with the number of paths.'],
        ['Capillaries are wider than arterioles', 'They are narrower.'],
        ['Capillaries have smooth muscle that keeps them dilated', 'Capillaries have no smooth muscle.'],
        ['Blood viscosity is lower in capillaries', 'Viscosity enters only to the first power and does not reverse the comparison.'],
      ], 'Count the parallel paths before judging resistance from a diameter.', 'Vascular resistance'),
      mc('transfer', 'An older person has a blood pressure of 160/80 while stroke volume is normal. What does the wide pulse pressure point to?', [
        ['A stiffer aorta, so the same stroke volume raises systolic pressure more', 'Correct — pulse pressure is stroke volume divided by compliance.'],
        ['A raised cardiac output', 'Stroke volume is stated to be normal.'],
        ['A raised systemic vascular resistance alone', 'That would raise diastolic pressure along with systolic.'],
        ['A fall in blood volume', 'A low volume narrows rather than widens the pulse pressure.'],
      ], 'Pulse pressure and mean pressure have different determinants. This is mechanism, not advice for any individual.', 'Compliance'),
      mc('interpretation', 'In long-standing hypertension, cardiac output is usually normal and systemic vascular resistance raised. What follows from the flow equation?', [
        ['The raised pressure is sustained by the resistance term, so interventions that lower resistance or the volume setting output are the ones that act on the cause', 'Correct — the equation says which term is doing the work.'],
        ['The heart must be pumping harder than normal', 'A normal output is a normal amount of pumping against a higher pressure.'],
        ['Pressure must have risen because of a higher blood volume', 'Volume acts through output, which is normal here.'],
        ['Resistance cannot be raised if output is normal', 'That is exactly the combination described.'],
      ], 'Attribute a pressure change to a term in the equation. This is mechanism, not advice for any individual.', 'Mean arterial pressure'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'hphy-u6-6-1',
    title: 'Ventilation, Dead Space and Alveolar Gas',
    core: r`**Only part of each breath reaches the gas exchanger.** A **tidal volume** of 500 mL at 12 breaths per minute is a minute ventilation of 6 L/min, but about 150 mL of each breath stays in the conducting airways, where there is no gas exchange — the anatomical **dead space**. What matters is **alveolar ventilation**, the part that reaches the alveoli:

$$\dot{V}_A = (V_T - V_D)\times f = (500-150)\times12 = 4200\ \text{mL/min}$$

The dead space fraction, $150/500 = 30$ %, is fixed by anatomy rather than by effort, which means the same minute ventilation can deliver very different alveolar ventilation. Breathe 250 mL at 24 per minute — still 6 L/min — and alveolar ventilation collapses to $(250-150)\times24 = 2400$ mL/min, barely over half. Rapid shallow breathing is inefficient for exactly this reason, and it is why minute ventilation on its own tells you very little.

**Alveolar carbon dioxide is set by ventilation, not by diffusion.** At a fixed metabolic production, alveolar and therefore arterial carbon dioxide are inversely proportional to alveolar ventilation. Halve the alveolar ventilation and arterial carbon dioxide doubles: from 40 to 80 mmHg. That single inverse proportionality is the most reliable quantitative relation in respiratory physiology, and it means arterial carbon dioxide is a direct measurement of whether alveolar ventilation matches metabolism — nothing else is needed.

**The alveolar gas equation gives the oxygen the alveoli can offer.** Inspired air at sea level has a partial pressure of oxygen of 150 mmHg once it has been humidified. Carbon dioxide arriving in the alveolus displaces oxygen in proportion to the **respiratory exchange ratio** $R$, usually 0.8:

$$P_AO_2 = P_IO_2 - \frac{P_aCO_2}{R} = 150 - \frac{40}{0.8} = 100\ \text{mmHg}$$

Measure an arterial oxygen well below this and the difference — the alveolar-arterial gradient — has to be explained by something between alveolus and artery: a shunt, a diffusion barrier, or a mismatch of ventilation and perfusion. The equation's value is that it separates "not enough air arriving" from "the air that arrives is not getting into the blood", which are different problems with different causes. This is mechanism, not advice for any individual.

**Ventilation and perfusion must match, and they do not match perfectly.** Both are greater at the base of the upright lung than at the apex, but perfusion varies more, so the apex is relatively over-ventilated and the base relatively over-perfused. The resulting spread of local ratios is why even a healthy alveolar-arterial gradient is 5–10 mmHg rather than zero, and why that gradient widens with age.`,
    terms: [
      ['Tidal volume', 'The volume of one breath, about 500 mL at rest.'],
      ['Dead space', 'The part of each breath that reaches only conducting airways and takes no part in gas exchange, about 150 mL.'],
      ['Alveolar ventilation', 'Tidal volume minus dead space, times breathing frequency: the ventilation that actually reaches gas exchange.'],
      ['Alveolar gas equation', 'Alveolar oxygen as inspired oxygen minus arterial carbon dioxide divided by the respiratory exchange ratio.'],
      ['Respiratory exchange ratio', 'Carbon dioxide produced per oxygen consumed, about 0.8 on a mixed diet.'],
    ],
    math: [
      [r`\dot{V}_A=(V_T-V_D)f`, 'Alveolar ventilation from tidal volume, dead space and frequency.'],
      [r`P_AO_2=P_IO_2-\frac{P_aCO_2}{R}`, 'Alveolar gas equation at sea level.'],
    ],
    example: {
      title: 'Two ways to breathe six litres a minute',
      q: 'Compare 500 mL at 12 breaths per minute with 250 mL at 24, both with a 150 mL dead space.',
      a: r`The first gives $(500-150)\times12 = 4200$ mL/min of alveolar ventilation; the second gives $(250-150)\times24 = 2400$ mL/min. Identical minute ventilation, and the second is far less effective.`,
    },
    pitfall: ['“Breathing faster always means ventilating better.”', 'Dead space is subtracted from every breath, so frequency multiplies the penalty. Beyond a point, faster and shallower breathing lowers alveolar ventilation even as minute ventilation rises — which is why alveolar ventilation, and arterial carbon dioxide as its measure, are the quantities worth quoting.'],
    extension: ['Why arterial carbon dioxide is the best single number in respiratory physiology', 'Carbon dioxide is so diffusible that alveolar and arterial values are nearly equal even when oxygen transfer is impaired. Its alveolar value is set by the ratio of production to alveolar ventilation and by nothing else. So a single arterial carbon dioxide tells you whether alveolar ventilation matches metabolism, independently of diffusion, shunt or inspired oxygen — none of which a single oxygen measurement can disentangle.'],
    checks: [
      { p: 'Tidal volume is 500 mL, dead space 150 mL and frequency 12 per minute. What is the alveolar ventilation in mL/min?', hint: 'Subtract dead space before multiplying.', num: 4200, tol: 20, why: '(500 − 150) × 12 = 4200 mL/min.' },
      { p: 'Now the same 6 L/min of minute ventilation is taken as 250 mL at 24 per minute. What is the alveolar ventilation in mL/min?', hint: 'Dead space is still 150 mL per breath.', num: 2400, tol: 20, why: '(250 − 150) × 24 = 2400 mL/min.' },
    ],
    qs: [
      nq('application', 'Inspired oxygen is 150 mmHg, arterial carbon dioxide 40 mmHg and the respiratory exchange ratio 0.8. What is the alveolar oxygen partial pressure, in mmHg?', 100, 0.5, r`$150-40/0.8 = 100$ mmHg.`, 'Alveolar gas equation'),
      nq('application', 'Alveolar ventilation falls from 4200 to 2100 mL/min at constant carbon dioxide production, starting from an arterial carbon dioxide of 40 mmHg. What is the new value, in mmHg?', 80, 0.5, r`Carbon dioxide is inversely proportional to alveolar ventilation, so halving it doubles the value to 80 mmHg.`, 'Alveolar ventilation'),
      nq('application', 'With a tidal volume of 500 mL and a dead space of 150 mL, what is the dead space fraction as a percentage?', 30, 0.3, r`$150/500 = 30$ %.`, 'Dead space'),
      mc('concept', 'What does the alveolar gas equation let you separate?', [
        ['Too little air arriving at the alveoli from air arriving but not reaching the blood', 'Correct — it gives the oxygen the alveoli can offer, so the remaining gap is a transfer problem.'],
        ['Obstructive from restrictive patterns of breathing', 'Those are distinguished by flows and volumes, not by this equation.'],
        ['Anatomical from physiological dead space', 'That comparison needs a measurement of exhaled carbon dioxide.'],
        ['Oxygen consumption from carbon dioxide production', 'Their ratio is an input to the equation, not its output.'],
      ], 'The equation gives what the alveolus offers, so the rest is the gap to the artery.', 'Alveolar gas equation'),
      mc('transfer', 'Arterial carbon dioxide is 60 mmHg while arterial oxygen is also low. Which does the carbon dioxide value settle?', [
        ['That alveolar ventilation is inadequate for the metabolic rate, whatever else may also be wrong', 'Correct — carbon dioxide is set by that ratio alone.'],
        ['That diffusion across the alveolar membrane has failed', 'Carbon dioxide diffuses too readily to report a diffusion problem.'],
        ['That inspired oxygen must be low', 'Inspired oxygen does not set arterial carbon dioxide.'],
        ['That there is a large shunt', 'A shunt affects oxygen far more than carbon dioxide.'],
      ], 'Carbon dioxide answers one question cleanly. This is mechanism, not advice for any individual.', 'Respiratory exchange ratio'),
      mc('interpretation', 'Even a healthy young adult has an alveolar-arterial oxygen gradient of 5–10 mmHg. Why is it not zero?', [
        ['Ventilation and perfusion are not matched uniformly through the lung, and perfusion varies more with height than ventilation does', 'Correct — the spread of local ratios costs a few mmHg.'],
        ['The alveolar membrane is a significant barrier to oxygen', 'At rest it is not; equilibration is complete well before the end of the capillary.'],
        ['The alveolar gas equation is simply inaccurate', 'It is accurate enough that the residual gradient is informative.'],
        ['Carbon dioxide displaces too much oxygen', 'That displacement is already in the equation.'],
      ], 'A perfectly matched lung would have no gradient; real lungs are not matched.', 'Tidal volume'),
    ],
  },
  {
    id: 'hphy-u6-6-2',
    title: 'Oxygen and Carbon Dioxide Transport',
    core: r`**Dissolved oxygen is nearly irrelevant; bound oxygen is everything.** Oxygen's solubility in plasma is 0.003 mL per dL per mmHg, so arterial blood at 100 mmHg carries only 0.3 mL/dL in solution. Each gram of **haemoglobin** binds up to 1.34 mL, so 15 g/dL fully saturated carries 20.1 mL/dL. **Oxygen content** is the sum:

$$CaO_2 = 1.34\times[\text{Hb}]\times S_aO_2 + 0.003\times P_aO_2$$

which for 15 g/dL at 98 % saturation and 100 mmHg is $19.70 + 0.30 = 20.0$ mL/dL. Multiply by a cardiac output of 5 L/min — 50 dL/min — and delivery is about 1000 mL/min, of which roughly 250 mL/min is consumed at rest. That is the whole oxygen economy in two lines, and it immediately explains why anaemia matters: at 7.5 g/dL the same saturation and the same partial pressure give only 10.1 mL/dL, half the content, with a perfectly normal oxygen measurement in the blood gas.

**The binding curve's shape is the point.** Saturation against partial pressure is sigmoid, well described by a Hill relation with **P50** near 26 mmHg and an exponent near 2.7:

$$S = \frac{P^{n}}{P^{n}+P_{50}^{n}}$$

The flat upper part means arterial saturation stays high even if alveolar oxygen falls substantially — a safety margin on loading. The steep middle means a tissue can extract a great deal of oxygen for a modest fall in partial pressure, which keeps the gradient for diffusion into cells large. At a venous 40 mmHg the relation gives 76.2 % saturation, which is a content of 15.43 mL/dL — so each decilitre has given up 4.57 mL, and a 5 L/min output carries 228 mL/min of oxygen to the tissues. The textbook figure of 250 mL/min implies a venous point slightly further down the curve, near 74 % saturation, which is a reminder that these numbers are a consistent set rather than independent constants.

**The curve moves, and it moves helpfully.** The **Bohr effect** shifts the curve rightward — unloading oxygen more readily — when pH falls, carbon dioxide rises, temperature rises, or 2,3-bisphosphoglycerate rises. Every one of those marks a tissue working hard, so the shift delivers more oxygen exactly where it is needed, without any signal being sent. In the lung the same mechanism runs backwards: losing carbon dioxide raises pH locally and helps oxygen load.

**Carbon dioxide travels three ways, and mostly as bicarbonate.** About 70 % is carried as bicarbonate, formed inside the red cell by carbonic anhydrase and exchanged for chloride across the membrane; about 23 % is bound to haemoglobin as carbamino compounds; only about 7 % is dissolved. **Carbon dioxide transport** is therefore inseparable from acid–base handling: the bicarbonate the lung generates on the way out is the same bicarbonate the kidney regulates, which is why Unit 7's arithmetic uses the identical equilibrium. Because deoxygenated haemoglobin binds carbon dioxide and protons more readily — the Haldane effect — the unloading of oxygen in a tissue itself increases the blood's capacity to carry carbon dioxide away.`,
    terms: [
      ['Haemoglobin', 'The red cell protein that binds up to 1.34 mL of oxygen per gram and carries almost all of it.'],
      ['Oxygen content', 'Total oxygen per decilitre of blood: bound plus the small dissolved fraction.'],
      ['P50', 'The oxygen partial pressure at which haemoglobin is half saturated, near 26 mmHg.'],
      ['Bohr effect', 'The rightward shift of the oxygen binding curve with falling pH, rising carbon dioxide or rising temperature, which aids unloading.'],
      ['Carbon dioxide transport', 'Carriage of carbon dioxide mostly as bicarbonate, with smaller carbamino and dissolved fractions.'],
    ],
    math: [
      [r`CaO_2=1.34[\text{Hb}]S_aO_2+0.003P_aO_2`, 'Oxygen content of blood in mL per dL.'],
      [r`S=\frac{P^{2.7}}{P^{2.7}+P_{50}^{2.7}}`, 'Hill description of the oxygen binding curve.'],
    ],
    example: {
      title: 'Where the oxygen actually is',
      q: 'Haemoglobin is 15 g/dL, arterial saturation 98 % and arterial oxygen 100 mmHg. What is the oxygen content, and how much of it is dissolved?',
      a: r`$1.34\times15\times0.98 = 19.70$ mL/dL bound, plus $0.003\times100 = 0.30$ mL/dL dissolved, giving 20.0 mL/dL. Dissolved oxygen is 1.5 % of the total.`,
    },
    pitfall: ['“A normal arterial oxygen partial pressure means normal oxygen delivery.”', 'Partial pressure sets saturation, and saturation is a fraction of a capacity. Halve the haemoglobin and the content halves while the partial pressure and the saturation stay perfectly normal. Delivery is content times flow, and neither of those is a partial pressure.'],
    extension: ['Why a sigmoid curve is better than a straight line for this job', 'A linear carrier would load in proportion to alveolar partial pressure, so any fall in alveolar oxygen would cut loading proportionally, and unloading would require a large fall in tissue partial pressure. The sigmoid gives both a flat loading region, which tolerates variation in the lung, and a steep unloading region, which gives up oxygen for a small fall in pressure and so maintains the diffusion gradient into the cell. Cooperativity between the four subunits is what produces the shape.'],
    checks: [
      { p: 'Haemoglobin is 15 g/dL, saturation 98 % and arterial oxygen 100 mmHg. What is the oxygen content in mL/dL?', hint: '1.34 per gram bound, plus 0.003 per mmHg dissolved.', num: 20.0, tol: 0.1, why: '1.34 × 15 × 0.98 + 0.003 × 100 = 20.0 mL/dL.' },
      { p: 'With that content and a cardiac output of 5 L/min, what is the oxygen delivery in mL/min?', hint: 'Five litres is fifty decilitres.', num: 1000, tol: 10, why: '20.0 mL/dL × 50 dL/min = 1000 mL/min.' },
    ],
    qs: [
      nq('application', 'Haemoglobin falls to 7.5 g/dL while saturation stays at 98 % and arterial oxygen at 100 mmHg. What is the oxygen content, in mL/dL?', 10.149, 0.05, r`$1.34\times7.5\times0.98 + 0.3 = 9.849+0.3 = 10.149$ mL/dL.`, 'Oxygen content'),
      nq('application', 'Using the Hill relation with P50 = 26 mmHg and an exponent of 2.7, what is the saturation as a percentage at a partial pressure of 40 mmHg?', 76.16, 0.3, r`$40^{2.7}/(40^{2.7}+26^{2.7}) = 0.7616$, so 76.16 %.`, 'P50'),
      nq('application', 'Arterial content is 20.0 mL/dL and venous content 15.0 mL/dL at a cardiac output of 5 L/min. What is the oxygen consumption, in mL/min?', 250, 5, r`$5.0$ mL/dL $\times\ 50$ dL/min $= 250$ mL/min.`, 'Haemoglobin'),
      mc('concept', 'What advantage does the flat upper part of the oxygen binding curve give?', [
        ['Arterial saturation stays high even if alveolar oxygen falls substantially', 'Correct — it is a tolerance margin on loading.'],
        ['It lets tissues extract oxygen without a fall in partial pressure', 'That is the function of the steep middle region.'],
        ['It raises the total oxygen capacity of the blood', 'Capacity is set by haemoglobin concentration.'],
        ['It makes the dissolved fraction significant', 'The dissolved fraction stays near 1.5 % of the total.'],
      ], 'Ask what each region of the curve protects against.', 'P50'),
      mc('transfer', 'In an exercising muscle, pH falls and temperature rises. What happens to oxygen unloading, and why is it useful?', [
        ['The curve shifts rightward, so more oxygen is released at the same partial pressure, exactly where the demand is', 'Correct — the Bohr effect is a local signal with no messenger.'],
        ['The curve shifts leftward, holding oxygen more tightly', 'That is the direction of a rise in pH.'],
        ['Unloading is unaffected, since content is fixed', 'Content is fixed; what changes is how readily it is given up.'],
        ['Haemoglobin concentration rises locally', 'Concentration does not change over the transit of a capillary.'],
      ], 'The conditions that mark hard work are the ones that shift the curve.', 'Bohr effect'),
      mc('interpretation', 'About 70 % of carbon dioxide travels as bicarbonate. What does that imply about respiration and acid–base balance?', [
        ['They are the same system, since the bicarbonate the lung handles is the buffer the kidney regulates', 'Correct — which is why one equilibrium serves both.'],
        ['Carbon dioxide transport is independent of pH', 'It is inseparable from pH, through the same equilibrium.'],
        ['The lung regulates bicarbonate concentration directly', 'The lung sets carbon dioxide; the kidney sets bicarbonate.'],
        ['Carbonic anhydrase is unnecessary for transport', 'Without it the hydration reaction is far too slow for a capillary transit.'],
      ], 'Follow the molecule: the carrier of carbon dioxide is the body’s main buffer.', 'Carbon dioxide transport'),
    ],
  },
];
