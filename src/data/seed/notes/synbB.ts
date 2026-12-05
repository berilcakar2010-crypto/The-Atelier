import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Synthetic Biology Units 3–4: metabolic engineering, and biosafety and
 * ethics.
 */
export const synbB: NoteSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'synb-u3-3-1',
    title: 'Pathway Flux and Stoichiometric Balance',
    core: r`**Before kinetics, arithmetic.** A pathway cannot make more product than its atoms allow, and that ceiling follows from stoichiometry alone. Glucose to ethanol, $\mathrm{C_6H_{12}O_6 \rightarrow 2\,C_2H_6O + 2\,CO_2}$, gives a **stoichiometric yield** of 2 mol per mol. Converted to mass — which is what a process is costed in — the **mass yield** is $2\times46.07/180.16 = 51.1\,\%$, and the other 48.9 % leaves as carbon dioxide. No strain improvement can beat that number; the only way past it is a different pathway with a different stoichiometry.

**What a whole network looks like.** **Flux balance analysis** writes the whole metabolism as a matrix $S$ of stoichiometric coefficients and asks for the flux vectors $v$ with $Sv=0$ — every internal metabolite produced as fast as it is consumed. With 95 metabolites and 120 reactions, the **null space** has at most $120-95=25$ dimensions, so the steady state is not unique and something more is needed to pick one. The usual choice is to maximise biomass, on the argument that evolution has, and that assumption is the weakest part of the method and the reason its predictions should be read as bounds rather than forecasts.

**Where the carbon actually goes.** **Carbon efficiency** compounds. Six enzymatic steps each retaining 95 % of their carbon — to side products, to spontaneous degradation, to the cell's own needs — retain $0.95^{6}=73.5\,\%$ overall. That multiplication is why long heterologous pathways disappoint, and why most successful metabolic engineering shortens a route rather than tuning one.

**Flux is not set by one enzyme.** The intuition that a pathway has a single rate-limiting step is almost always wrong. In a chain of reversible steps the flux obeys a resistance law: each step contributes $1/(e_i k_i)$ to a total resistance, and its **flux control coefficient** is its share of that total. The coefficients sum to one, which is the summation theorem, and in a typical pathway the largest of them is well below one — so overexpressing any single enzyme buys only its share of the improvement. That result, rather than any particular pathway, is the reason metabolic engineering became a quantitative discipline.`,
    terms: [
      ['Stoichiometric yield', 'Moles of product per mole of substrate, fixed by the balanced equation.'],
      ['Mass yield', 'Grams of product per gram of substrate, the form a process is costed in.'],
      ['Flux balance analysis', 'Solving Sv = 0 for steady-state fluxes, then optimising an objective over the solutions.'],
      ['Null space', 'The set of flux vectors satisfying the balance; its dimension is at most reactions minus metabolites.'],
      ['Flux control coefficient', 'The fractional change in flux per fractional change in one enzyme; the coefficients sum to one.'],
    ],
    math: [
      [r`Y_{\text{mass}}=\frac{\nu_P M_P}{\nu_S M_S}`, 'Mass yield from the stoichiometric coefficients and molar masses.'],
      [r`\sum_i C_i^{J}=1,\qquad C_i^{J}=\frac{1/(e_ik_i)}{\sum_j 1/(e_jk_j)}`, 'Summation theorem, and control as a share of resistance in a linear chain.'],
    ],
    example: {
      title: 'The ceiling on ethanol',
      q: 'What mass of ethanol can a gram of glucose give at best?',
      a: r`$2\times46.07/180.16 = 0.511$ g, or 51.1 %. The rest is lost as CO₂, by stoichiometry.`,
    },
    pitfall: ['“Find the rate-limiting step and overexpress it.”', 'Control is distributed. If the largest flux control coefficient is 0.3, doubling that enzyme raises the flux by roughly 30 %, not by 100 %, and the control then shifts elsewhere. Pathways are improved a step at a time, or by redesign.'],
    extension: ['Why flux balance analysis needs an objective at all', 'The balance equations are underdetermined by as many dimensions as there are reactions beyond metabolites, so the data fix a polytope of possible flux states rather than a point. Choosing biomass as the objective is a hypothesis about the organism, not a consequence of the chemistry, and it is why the method predicts gene essentiality well and production rates much less well.'],
    checks: [
      { p: 'Glucose, C₆H₁₂O₆, is fermented to ethanol, C₂H₆O, plus CO₂. How many moles of ethanol per mole of glucose?', hint: 'Balance the carbon.', num: 2, tol: 0.01, why: 'Six carbons give two two-carbon ethanols and two CO₂.' },
      { p: 'Ethanol is 46.07 g/mol and glucose 180.16 g/mol. What is the theoretical mass yield, as a percentage? Two decimals.', hint: 'Two ethanols per glucose, by mass.', num: 51.14, tol: 0.05, why: '2 × 46.07/180.16 = 51.14 %.' },
    ],
    qs: [
      nq('application', 'A strain reaches 85 % of the theoretical ethanol yield. What mass yield does it achieve, in g per g? Four decimals.', 0.4347, 0.0005, r`$0.85\times0.5114 = 0.4347$ g/g.`, 'Mass yield'),
      nq('application', 'A pathway of six enzymatic steps each retains 95 % of its carbon. What percentage survives the whole pathway? Two decimals.', 73.51, 0.05, r`$0.95^{6}=0.7351$, so 73.51 %.`, 'Stoichiometric yield'),
      nq('application', 'A stoichiometric model has 95 metabolites and 120 reactions. At most how many dimensions does its null space have?', 25, 0.5, r`$120-95=25$, so the steady state is far from unique.`, 'Null space'),
      mc('concept', 'Why can no strain improvement beat the theoretical mass yield?', [
        ['It follows from the balanced equation, so it is a property of the chemistry rather than of the organism', 'Correct — only a different pathway changes it.'],
        ['Enzymes cannot be made fast enough', 'Speed sets productivity, not the yield ceiling.'],
        ['Cells always divert some carbon to biomass', 'They do, which is why real yields are lower — but the ceiling itself is stoichiometric.'],
        ['The substrate is never fully consumed', 'Yield is measured per gram consumed.'],
      ], 'A yield ceiling is arithmetic, not biology.', 'Stoichiometric yield'),
      mc('transfer', 'A six-step heterologous pathway gives a far lower titre than the sum of its enzyme activities suggests. What is the most likely reason?', [
        ['Losses compound: a modest leak at each of six steps multiplies into a large overall loss', 'Correct — 95 % six times over is 73.5 %.'],
        ['One enzyme must be completely inactive', 'That would show as no product at all.'],
        ['The substrate is not taken up', 'Then nothing would be made.'],
        ['Flux balance analysis does not apply to heterologous pathways', 'It applies perfectly well; the issue is losses, not the method.'],
      ], 'Multiplication, not a single failure, is what kills long pathways.', 'Flux balance analysis'),
      mc('interpretation', 'The flux control coefficients of a pathway sum to one, and the largest is 0.3. What should a designer conclude?', [
        ['No single overexpression will give more than a modest gain; several steps must be raised together', 'Correct, and after each change the control redistributes.'],
        ['The enzyme with 0.3 is rate-limiting and doubling it will double the flux', 'A coefficient of 0.3 means roughly a 30 % gain for a doubling.'],
        ['The pathway is already optimal', 'Distributed control says nothing about optimality.'],
        ['The coefficients must have been measured wrongly, since they should sum to the number of steps', 'The summation theorem says they sum to one.'],
      ], 'Summing to one is exactly what makes single-gene fixes disappointing.', 'Flux control coefficient'),
    ],
  },
  {
    id: 'synb-u3-3-2',
    title: 'Yield, Titre and Productivity',
    core: r`**Three numbers, and they are not interchangeable.** A fermentation is judged on yield, **titre** and **productivity**. Yield is grams of product per gram of substrate and sets the raw-material cost. Titre is grams per litre at harvest and sets how much broth must be processed for a given amount of product. Productivity is grams per litre per hour and sets how much equipment is tied up. A 50 000 L vessel reaching 80 g/L in 48 hours has a productivity of $80/48 = 1.67$ g/L/h and yields $50\,000\times80 = 4\times10^{6}$ g, or 4 tonnes, per batch.

**Where the money is.** **Substrate cost** per kilogram of product is the substrate price divided by the yield: glucose at 30 US cents a kilogram with a yield of 0.45 g/g costs 67 cents of sugar per kilogram of product. Push the yield to 0.50 g/g and that falls by $1-0.45/0.50 = 10\,\%$. For a bulk chemical, where sugar is most of the cost, yield is the number that decides whether the process exists at all. For a high-value molecule the sugar is negligible and titre dominates, because almost all the cost is in separating the product from the broth.

**Why productivity is a scheduling problem.** A **batch cycle** is not just the fermentation: a 48-hour run plus 12 hours of harvest, cleaning and sterilisation is a 60-hour cycle, so 8000 operating hours a year give 133 batches from one vessel. Halving the turnaround is worth as much as speeding the fermentation by the same number of hours, and it is usually cheaper.

**The three pull against each other.** Growing fast makes biomass instead of product and lowers the yield; starving the cells raises the yield and ruins the productivity; pushing the titre up poisons the cells with their own product. This is why **scale-up** so often disappoints: a strain selected in a shake flask for titre may have been selected against the oxygen transfer, mixing time and shear that a 50 000 L vessel imposes, and the number that falls is rarely the one that was optimised.`,
    terms: [
      ['Titre', 'Grams of product per litre of broth at harvest.'],
      ['Productivity', 'Grams of product per litre per hour, which sets how long equipment is occupied.'],
      ['Substrate cost', 'The raw-material cost per kilogram of product, equal to substrate price divided by yield.'],
      ['Batch cycle', 'The fermentation plus the turnaround, which together set how many runs a vessel gives.'],
      ['Scale-up', 'Moving a process to a larger vessel, where mixing, oxygen transfer and shear change.'],
    ],
    math: [
      [r`P=\frac{\text{titre}}{t_{\text{ferm}}},\qquad m_{\text{batch}}=V\times\text{titre}`, 'Productivity and the mass made in one batch.'],
      [r`\text{cost}_{\text{substrate}}=\frac{\text{price}}{Y_{P/S}}`, 'Substrate cost per unit of product.'],
    ],
    example: {
      title: 'What one batch is worth',
      q: 'A 50 000 L vessel reaches 80 g/L in 48 h. What is the productivity and how much product is made?',
      a: r`$80/48=1.67$ g/L/h; $50\,000\times80\ \text{g}=4$ tonnes per batch.`,
    },
    pitfall: ['“A higher titre always means a better process.”', 'Not if it took three times as long, or consumed twice the sugar. The three figures must be read together, and which of them dominates depends entirely on whether the product is a bulk chemical or a high-value molecule.'],
    extension: ['Why fed-batch exists at all', 'Feeding substrate slowly keeps its concentration low, which suppresses overflow metabolism and raises the yield, while still allowing a high final titre because the feed continues for many hours. It is a scheduling answer to a metabolic problem: the same organism, the same pathway, a different way of presenting the carbon.'],
    checks: [
      { p: 'A fermentation reaches 80 g/L in 48 h. What is its productivity, in g/L/h? Four decimals.', hint: 'Titre over time.', num: 1.6667, tol: 0.005, why: '80/48 = 1.6667 g/L/h.' },
      { p: 'A 50 000 L vessel reaches 80 g/L. How much product is that, in tonnes?', hint: 'Volume times titre, in grams.', num: 4, tol: 0.01, why: '50 000 × 80 g = 4 × 10⁶ g = 4 t.' },
    ],
    qs: [
      nq('application', 'Glucose costs 30 US cents per kg and the yield is 0.45 g per g. What is the substrate cost per kg of product, in dollars? Four decimals.', 0.6667, 0.001, r`$0.30/0.45 = 0.6667$ dollars per kg of product.`, 'Substrate cost'),
      nq('application', 'The yield rises from 0.45 to 0.50 g per g. By what percentage does the substrate cost per kg fall?', 10, 0.05, r`$1-0.45/0.50 = 0.10$, a 10 % fall.`, 'Substrate cost'),
      nq('application', 'A 48 h fermentation plus 12 h turnaround, in a vessel operated 8000 h a year. How many batches? One decimal.', 133.3, 0.1, r`$8000/60 = 133.3$ batches.`, 'Batch cycle'),
      mc('concept', 'Why does yield matter most for a bulk chemical and titre most for a high-value one?', [
        ['Sugar dominates the cost of a bulk chemical, while separation from dilute broth dominates for a high-value one', 'Correct — the cost structures are different.'],
        ['Bulk chemicals are made at lower titres by nature', 'Titres vary with the molecule, not with its value.'],
        ['High-value molecules have no stoichiometric ceiling', 'Every pathway has one.'],
        ['Productivity is irrelevant in both cases', 'It sets the capital charge in both.'],
      ], 'Which number matters is set by where the cost is.', 'Titre'),
      mc('transfer', 'A process team can either shorten the fermentation by 6 hours or the turnaround by 6 hours. Which helps productivity more?', [
        ['They give the same number of extra batches, and the turnaround is usually the cheaper six hours to find', 'Correct — the cycle is the sum, so either hour counts the same.'],
        ['Shortening the fermentation, because it raises the titre', 'A shorter fermentation usually lowers the titre.'],
        ['Shortening the turnaround, because it raises the yield', 'Turnaround does not affect yield.'],
        ['Neither, since productivity depends only on the strain', 'Productivity per vessel depends on the whole cycle.'],
      ], 'The cycle is fermentation plus turnaround, and an hour is an hour.', 'Batch cycle'),
      mc('interpretation', 'A strain that beat every rival in shake flasks underperforms at 50 000 L. What is the most likely reason?', [
        ['The large vessel imposes oxygen transfer, mixing and shear conditions the flask screen never tested', 'Correct — the screen selected for the wrong environment.'],
        ['The strain has certainly lost its plasmid', 'Possible, but instability would usually show in the flask too.'],
        ['Stoichiometric yields change with scale', 'They do not; stoichiometry is scale-free.'],
        ['Large vessels are always less productive', 'Many processes scale perfectly well.'],
      ], 'A screen measures what it imposes, and a flask imposes very little.', 'Scale-up'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'synb-u4-4-1',
    title: 'Containment, Kill Switches and Escape Rates',
    core: r`**Containment is a number.** **Biocontainment** means that an engineered organism cannot persist outside the place it was meant for, and the specification for it is an **escape frequency**: the probability per cell per generation that a descendant survives the containment. A frequency of $10^{-8}$ sounds decisive until you multiply by a population: a litre of dense culture holds around $10^{12}$ cells, so one generation produces about $10^{4}$ escapers. Whether that matters depends on what an escaper can then do, but the arithmetic has to be done first.

**The three mechanisms, and why they are combined.** **Auxotrophy** removes a biosynthetic gene so the cell needs a supplement; it fails whenever the nutrient is available in the environment, which for most natural metabolites it is. Synthetic auxotrophy, requiring a non-natural amino acid, closes that gap. A **kill switch** places a toxin under a promoter that fires when a condition is lost — temperature, an inducer, a signal from a partner cell. Each mechanism fails by mutation at its own rate, and because the mutations are independent, **layered containment** multiplies: two mechanisms at $10^{-8}$ give $10^{-16}$, which is below the number of cells anyone will ever grow.

**What a kill switch can actually deliver.** A switch that kills 99.99 % of cells per hour leaves $10^{-24}$ after six hours — on paper. In practice the figure is set not by the killing rate but by the rate at which the switch itself breaks: a cell that has lost the toxin gene grows normally and takes over. Containment is therefore an evolutionary problem as much as a biochemical one, and the designs that hold up are those where losing the containment also costs the cell something.

**Reading the small numbers properly.** With $10^{6}$ cells and an escape frequency of $10^{-8}$, the expected number of escapers is 0.01 and the probability of at least one is $1-e^{-0.01}=0.995\,\%$ — about one experiment in a hundred. To expect fewer than one escaper among $10^{12}$ cells, the frequency must be below $10^{-12}$. Those two calculations, done early, are what turn a containment claim into a design requirement.`,
    terms: [
      ['Biocontainment', 'Design that prevents an engineered organism persisting outside its intended setting.'],
      ['Escape frequency', 'The probability per cell per generation of surviving the containment.'],
      ['Auxotrophy', 'Dependence on a supplied nutrient; synthetic auxotrophy uses a non-natural one.'],
      ['Kill switch', 'A toxin released when a required condition is lost.'],
      ['Layered containment', 'Independent mechanisms whose failure probabilities multiply.'],
    ],
    math: [
      [r`\langle N_{\text{escape}}\rangle = N\,f,\qquad P(\ge 1)=1-e^{-Nf}`, 'Expected escapers and the chance of at least one.'],
      [r`f_{\text{total}}=\prod_i f_i`, 'Combined frequency for independent containment mechanisms.'],
    ],
    example: {
      title: 'What 10⁻⁸ buys',
      q: 'A culture of 10¹² cells with an escape frequency of 10⁻⁸. How many escapers per generation?',
      a: r`$10^{12}\times10^{-8}=10^{4}$. A frequency that sounds safe is not safe at that population.`,
    },
    pitfall: ['“The kill switch kills 99.99 % per hour, so nothing survives.”', 'The survivors that matter are not the ones the toxin missed but the ones whose switch has broken. Containment is limited by the mutation rate of the containment device, not by the efficiency of the killing, and a broken switch confers a growth advantage.'],
    extension: ['Why synthetic auxotrophy was a real advance', 'A cell dependent on a natural metabolite can be fed by its environment or by a neighbour; a cell whose essential proteins require a non-natural amino acid cannot, because nothing in the environment makes it. Recoding the genome so that several essential proteins depend on it also means several independent mutations would be needed to escape, which multiplies the frequencies within one mechanism.'],
    checks: [
      { p: 'A culture of 10¹² cells has an escape frequency of 10⁻⁸ per cell per generation. How many escapers are expected in one generation?', hint: 'Multiply.', num: 10000, tol: 10, why: '10¹² × 10⁻⁸ = 10⁴.' },
      { p: 'Two independent containment mechanisms each fail at 10⁻⁸. The combined frequency is 10 to the minus what? Give the exponent as a positive number.', hint: 'Independent failures multiply.', num: 16, tol: 0.05, why: '10⁻⁸ × 10⁻⁸ = 10⁻¹⁶.' },
    ],
    qs: [
      nq('application', 'To expect fewer than one escaper among 10¹² cells, the escape frequency must be below 10 to the minus what? Give the exponent as a positive number.', 12, 0.05, r`$N f<1$ with $N=10^{12}$ needs $f<10^{-12}$.`, 'Escape frequency'),
      nq('application', 'A kill switch kills 99.99 % of cells per hour. After six hours the surviving fraction is 10 to the minus what? Give the exponent as a positive number.', 24, 0.05, r`$(10^{-4})^{6}=10^{-24}$, on paper.`, 'Kill switch'),
      nq('application', 'An experiment uses 10⁶ cells with an escape frequency of 10⁻⁸. What is the probability of at least one escaper, as a percentage? Three decimals.', 0.995, 0.005, r`$1-e^{-0.01}=0.00995$, so 0.995 %.`, 'Biocontainment'),
      mc('concept', 'Why does layering two containment mechanisms help so much more than improving one?', [
        ['Independent failure probabilities multiply, so two mechanisms at 10⁻⁸ give 10⁻¹⁶', 'Correct, provided the failures really are independent.'],
        ['Two mechanisms kill twice as fast', 'Speed is not the quantity being improved.'],
        ['One mechanism always fails completely', 'Each fails at its own low rate.'],
        ['It does not help; the better mechanism dominates', 'That is true for failures in series, not for independent requirements.'],
      ], 'Multiplication is the whole argument for layering.', 'Layered containment'),
      mc('transfer', 'An auxotrophic strain is contained in the laboratory but survives when released into soil. What has happened?', [
        ['The soil supplies the metabolite the strain cannot make', 'Correct — natural auxotrophy fails wherever the nutrient exists.'],
        ['The strain has reverted at an unusually high rate', 'Reversion is possible but cross-feeding is the commoner explanation.'],
        ['The kill switch was not induced', 'An auxotroph has no kill switch by definition.'],
        ['Soil cells grow too slowly to be contained', 'Growth rate does not defeat a nutrient requirement.'],
      ], 'An auxotroph is only contained where its nutrient is absent.', 'Auxotrophy'),
      mc('interpretation', 'A containment design is reported at 10⁻¹¹ per cell per generation, measured over 10⁹ cells. What is the honest reading?', [
        ['No escapers were seen, which bounds the frequency below about 10⁻⁹; the reported figure goes beyond what the experiment can show', 'Correct — you cannot measure a frequency far below one over the number of cells tested.'],
        ['The measurement is sound, since the design predicts 10⁻¹¹', 'A prediction is not a measurement.'],
        ['The frequency must be exactly 10⁻¹¹', 'Zero observations give an upper bound, not a value.'],
        ['The experiment should have used fewer cells', 'More cells would give a tighter bound, not fewer.'],
      ], 'A frequency below one over the population tested is a bound, not a result.', 'Escape frequency'),
    ],
  },
  {
    id: 'synb-u4-4-2',
    title: 'Governance, Dual Use and Responsible Design',
    core: r`**The problem is structural, not personal.** **Dual use** means that the same knowledge, the same reagent and the same technique serve a benign purpose and a harmful one, and no amount of good intent in the designer changes that. A synthesis platform that makes a vaccine antigen cheap makes a toxin cheap too. Governance therefore works on the places where the two paths can be told apart — the order, the facility, the publication — rather than on the science itself.

**Screening is a classification problem, and the arithmetic is unforgiving.** **Sequence screening** compares every synthesis order against a watch list. Suppose a screen has 99 % sensitivity and a false-positive rate of 0.1 %, applied to 2 000 000 orders of which 500 are genuine hits. It catches 495 and misses 5. It also raises $2\,000\,000\times0.001 = 2000$ false alarms. Of the 2495 flags, only $495/2495 = 19.8\,\%$ are real — a **precision** so low that every flag must be reviewed by a person, and reviewers tire. Raise sensitivity to 99.9 % and cut the false-positive rate tenfold and precision rises to 71.4 %: the false-positive rate, not the sensitivity, is what makes a screen usable. This is the base-rate problem in its ordinary form, and it is the reason screening rules are argued about in terms of thresholds rather than principles.

**Review is a procedure with numbers in it too.** An **institutional review** board decides what may be built, and its rules are arithmetic: a seven-member board requiring a two-thirds majority needs five votes, since four of seven is below two-thirds. Who sits on it, what counts as a quorum and what may be approved without a full meeting are the details that determine whether review is real or a formality.

**Responsible design is a design activity.** The useful version is not a statement of values appended to a paper. It is choices made while building: a containment specification written alongside the performance specification, a part chosen because it has no use in a pathogen, a result withheld or published with a method omitted, a screening step built into the ordering system rather than bolted on. **Responsible design** is cheapest at the point where the design is still fluid, which is exactly the point at which its cost is least visible.`,
    terms: [
      ['Dual use', 'The same knowledge or technique serving both a benign and a harmful purpose.'],
      ['Sequence screening', 'Checking synthesis orders against a watch list before they are made.'],
      ['Precision', 'The share of flagged items that are genuine, which collapses when the base rate is low.'],
      ['Institutional review', 'A board that decides what may be built, under stated rules and majorities.'],
      ['Responsible design', 'Building containment, screening and restraint into the design rather than adding them afterwards.'],
    ],
    math: [
      [r`\text{precision}=\frac{\text{TP}}{\text{TP}+\text{FP}}=\frac{s\,P}{s\,P+f\,(N-P)}`, 'Precision from sensitivity s, false-positive rate f and base rate P/N.'],
      [r`v_{\min}=\left\lceil \tfrac{2}{3}m\right\rceil`, 'Votes needed for a two-thirds majority on a board of m.'],
    ],
    example: {
      title: 'Why a good screen still drowns its reviewers',
      q: '99 % sensitivity, 0.1 % false positives, 500 real hits among 2 000 000 orders. What share of flags are real?',
      a: r`$495$ true and $2000$ false, so $495/2495 = 19.8\,\%$. Four flags in five are noise.`,
    },
    pitfall: ['“The screen is 99 % accurate, so a flag almost certainly means a real hit.”', 'With a base rate of 1 in 4000, a flag is real about one time in five. Precision depends on the base rate, and a sensitivity figure quoted on its own tells you nothing about what a flag means.'],
    extension: ['Why the false-positive rate matters more than the sensitivity', 'Sensitivity can only ever gain you the few hits you were missing — here, five. The false-positive rate multiplies the entire population of negatives, which is four thousand times larger. Cutting it tenfold removes 1800 false alarms, while a tenfold improvement in the miss rate recovers four and a half true ones. Both are worth doing; only one changes the reviewer’s day.'],
    checks: [
      { p: 'A screen with 99 % sensitivity is applied to 500 genuine hits. How many are missed?', hint: 'One per cent of them.', num: 5, tol: 0.05, why: '500 × 0.01 = 5 missed.' },
      { p: 'The same screen has a false-positive rate of 0.1 %, applied to 2 000 000 orders. How many false positives?', hint: 'A thousandth of the orders.', num: 2000, tol: 1, why: '2 000 000 × 0.001 = 2000.' },
    ],
    qs: [
      nq('application', 'Of the 2495 flags raised — 495 true and 2000 false — what percentage are genuine? Two decimals.', 19.84, 0.02, r`$495/2495 = 0.1984$, so 19.84 %.`, 'Precision'),
      nq('application', 'Sensitivity rises to 99.9 % and the false-positive rate falls to 0.01 %. What percentage of flags are then genuine? Two decimals.', 71.41, 0.02, r`$499.5$ true and $200$ false give $499.5/699.5 = 71.41\,\%$.`, 'Sequence screening'),
      nq('application', 'A review board of seven requires a two-thirds majority. What is the smallest number of votes in favour?', 5, 0.05, r`$\lceil 14/3\rceil = 5$; four of seven is below two-thirds.`, 'Institutional review'),
      mc('concept', 'What makes a technology dual use?', [
        ['The same knowledge and tools serve a benign and a harmful purpose, so the two cannot be separated at the level of the science', 'Correct — which is why governance acts on orders, facilities and publications instead.'],
        ['It can be used by two different organisations', 'Dual use is about purposes, not users.'],
        ['It has both a research and a commercial market', 'That is dual market, not dual use.'],
        ['It is dangerous if misused by an untrained person', 'Safety and dual use are different concerns.'],
      ], 'Inseparability at the level of the technique is the defining feature.', 'Dual use'),
      mc('transfer', 'A screening programme is overwhelmed by false alarms. Should it raise sensitivity or cut the false-positive rate?', [
        ['Cut the false-positive rate, because it multiplies the vastly larger population of negatives', 'Correct — sensitivity can only recover the handful of misses.'],
        ['Raise sensitivity, because missing a real hit is worse', 'It is worse, but it is not what is causing the overload.'],
        ['Both have the same effect on the number of flags', 'They differ by the ratio of negatives to positives, here about 4000 to 1.'],
        ['Neither; the base rate must be changed', 'The base rate is a property of the world, not a setting.'],
      ], 'Multiply each rate by the population it acts on, and the answer is immediate.', 'Precision'),
      mc('interpretation', 'What distinguishes responsible design from a statement of ethical intent?', [
        ['It appears as choices in the design — a containment specification, a part chosen for its lack of misuse, a screening step in the ordering system', 'Correct, and those choices are cheapest while the design is still fluid.'],
        ['It requires approval from a national body', 'Approval is governance; design choices are upstream of it.'],
        ['It means publishing nothing that could be misused', 'Withholding is one tool among several, and a blunt one.'],
        ['There is no real difference', 'A statement changes nothing about what gets built.'],
      ], 'Responsibility that costs nothing at the design stage was not exercised there.', 'Responsible design'),
    ],
  },
];
