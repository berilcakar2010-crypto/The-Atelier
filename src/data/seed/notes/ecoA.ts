import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Ecology Units 1–3: organisms and environment, population ecology, and species interactions. */
export const ecoA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'eco-u1-1-1',
    title: 'Climate, Biomes and the Distribution of Life',
    core: r`**A biome is a climate with vegetation attached.** A **biome** is a large region defined by its dominant vegetation form rather than by its species: tropical rainforest, savanna, desert, temperate grassland, boreal forest, tundra. The same biome appears on different continents with unrelated species in it, which is the first clue that climate is doing the organising. Plot mean annual temperature against mean annual precipitation and the biomes occupy distinct regions of the graph with only modest overlap — a two-variable prediction that works globally.

**Air cools as it rises, at a rate you can use.** The **lapse rate** is the temperature change with elevation. Rising air expands and cools: about 10 °C per kilometre when dry, and about 5 °C per kilometre when saturated, because condensing water releases latent heat. The environmental lapse rate in still air averages 6.5 °C per kilometre, so a site 2 km above a sea-level station is about 13 °C colder. Climbing a tropical mountain crosses in a few kilometres the vegetation zones that a journey to the pole crosses in several thousand.

**A rain shadow is that arithmetic run twice.** Air forced over a mountain rises, cools at the moist rate and drops its water on the windward side: 3 km of ascent cools it 15 °C. Having lost that water, it descends the leeward side dry, warming at 10 °C per kilometre — 30 °C over the same 3 km. The air arrives 15 °C warmer and far drier than it started, and the result is a desert immediately downwind of a wet forest. The Atacama, the Great Basin and the Patagonian steppe are all this calculation.

**Latitude organises the whole pattern.** Solar energy arrives concentrated at the equator and spread over a larger area towards the poles, which drives the atmospheric circulation: air rises at the equator, dries, and descends near 30° north and south, where most of the world's great deserts sit. That circulation, the ocean currents it drives and the seasonal migration of the whole system explain the wet tropics, the dry subtropics and the wet temperate belts in one scheme.

**The prediction is about vegetation form, not about who lives there.** Climate tells you that a region will hold drought-deciduous shrubs of a certain stature; it does not tell you which lineage will supply them, and the answer differs between continents for historical reasons. That is why **biogeography** — the study of where taxa are and how they got there — remains a separate question from the climate envelope, and why introduced species so often thrive: the climate was suitable all along, and only the ocean was in the way.`,
    terms: [
      ['Biome', 'A large region defined by dominant vegetation form, predicted largely by temperature and precipitation.'],
      ['Lapse rate', 'The rate at which air temperature falls with elevation, about 6.5 °C per km in still air.'],
      ['Rain shadow', 'The dry, warm region downwind of a mountain range, produced by moist ascent and dry descent.'],
      ['Precipitation', 'Water delivered to a site per year, the second axis of the climate–biome graph.'],
      ['Biogeography', 'The study of where taxa occur and how history put them there, separate from the climate envelope.'],
    ],
    math: [
      [r`\Delta T = -\Gamma\,\Delta z`, 'Temperature change with elevation at lapse rate Γ.'],
      [r`\Delta T_{\text{leeward}} = (\Gamma_{\text{dry}}-\Gamma_{\text{moist}})\,\Delta z`, 'The warming a rain shadow produces across a range.'],
    ],
    example: {
      title: 'Building a desert in two steps',
      q: 'Air crosses a 3 km range, rising at the moist rate of 5 °C/km and descending at the dry rate of 10 °C/km. How much warmer does it arrive?',
      a: r`It cools $3\times5 = 15$ °C going up and warms $3\times10 = 30$ °C coming down, so it arrives 15 °C warmer — and it left its water on the windward slope.`,
    },
    pitfall: ['“Deserts are where it is hottest.”', 'Deserts are where it is driest, and the two are only loosely related. The great subtropical deserts sit near 30° because descending air there is dry, and the largest desert on Earth by area is Antarctica, which receives almost no precipitation at all. Temperature sets what kind of desert; precipitation sets whether it is one.'],
    extension: ['Why the moist lapse rate is smaller than the dry one', 'Rising air cools because it expands against falling pressure, and the dry rate of about 10 °C/km follows from that expansion alone. Once the air is saturated, further cooling condenses water, and condensation releases the latent heat that evaporation took, offsetting roughly half the cooling. So saturated air cools more slowly, which is exactly why ascent wrings out the water and descent — always dry, always at the full 10 °C/km — produces the asymmetry a rain shadow lives on.'],
    checks: [
      { p: 'Air rises 3 km over a range at the moist lapse rate of 5 °C per km. By how many °C does it cool?', hint: 'Rate times height.', num: 15, tol: 0.2, why: '3 × 5 = 15 °C of cooling on the windward side.' },
      { p: 'The same air descends 3 km on the leeward side at the dry rate of 10 °C per km. By how many °C does it warm?', hint: 'Dry descent is twice as fast.', num: 30, tol: 0.2, why: '3 × 10 = 30 °C of warming, which is why the leeward side is hot as well as dry.' },
    ],
    qs: [
      nq('application', 'A tropical site receives 200 mm of rain in each month of the year. What is its annual precipitation, in mm?', 2400, 5, r`$200\times12 = 2400$ mm, firmly in the rainforest region of the climate graph.`, 'Precipitation'),
      nq('application', 'A station sits 2.0 km above a sea-level station. Using an environmental lapse rate of 6.5 °C per km, how much colder is it, in °C?', 13, 0.2, r`$2.0\times6.5 = 13$ °C colder.`, 'Lapse rate'),
      nq('application', 'Air at 20 °C rises 3 km at the moist lapse rate of 5 °C per km. What temperature, in °C, does it reach at the summit?', 5, 0.2, r`$20 - 3\times5 = 5$ °C.`, 'Rain shadow'),
      mc('concept', 'Why does the same biome appear on continents with completely different species?', [
        ['Because a biome is defined by vegetation form, which climate selects for independently of ancestry', 'Correct — convergent form under convergent climate.'],
        ['Because the species are more closely related than they look', 'They are often in different families or orders.'],
        ['Because the continents were recently joined', 'The pattern holds for continents separated for a hundred million years.'],
        ['Because the climate graph is drawn too coarsely', 'Finer resolution sharpens the pattern rather than removing it.'],
      ], 'Ask what the definition of a biome actually refers to.', 'Biome'),
      mc('transfer', 'A forest sits on the windward slope of a range and a desert immediately downwind. What explains the pair?', [
        ['Moist ascent drops the water and dry descent warms the air, so the leeward side is both drier and hotter', 'Correct — this is the rain shadow in both of its effects.'],
        ['The desert receives less sunlight', 'It typically receives more, because the clouds are on the other side.'],
        ['The mountain blocks the wind entirely', 'Air crosses the range; what it loses on the way is water.'],
        ['The soils differ for geological reasons', 'Soils follow the climate here rather than causing it.'],
      ], 'Two lapse rates are involved, not one.', 'Rain shadow'),
      mc('interpretation', 'An introduced plant spreads rapidly through a region where no relative of it has ever grown. What does that suggest?', [
        ['That the climate suited it all along and dispersal, not tolerance, was the barrier', 'Correct — this is why biogeography and the climate envelope are separate questions.'],
        ['That the climate has recently changed to suit it', 'Possible but unnecessary: the envelope may always have fitted.'],
        ['That it has evolved rapidly since arriving', 'Rapid spread does not require any evolution.'],
        ['That the native species are poorly adapted', 'Natives can be well adapted and still be joined by a newcomer.'],
      ], 'Separate where a species can live from where it has managed to get.', 'Biogeography'),
    ],
  },
  {
    id: 'eco-u1-1-2',
    title: 'Tolerance, Niche and Physiological Limits',
    core: r`**A range is a physiological statement.** Every organism performs across a span of conditions and fails outside it. Plot performance against temperature, salinity or pH and the result is a **tolerance curve**: a rising limb, an optimum, and a steep fall beyond it. The span over which performance is positive is the species' potential range along that axis, and the sharp upper edge of a thermal curve — steeper than the lower edge in almost every ectotherm measured — is why a warming of a degree or two can matter far more than it sounds.

**Many axes at once make a niche.** The **fundamental niche** is the whole set of conditions and resources in which a species can maintain a population, with no competitors or predators present. The **realized niche** is the part of it the species actually occupies once other species are there, and it is almost always smaller. The classic demonstration removes a competitor and watches the remaining species expand into the vacated zone within a season — which shows that an observed distribution measures interactions as well as physiology.

**Rates respond to temperature by a multiplier, not a slope.** The **Q₁₀** is the factor by which a biological rate changes per 10 °C. A rate of 4 units at 20 °C with a Q₁₀ of 2.5 is 10 units at 30 °C. Running it backwards, a rate rising from 3 to 7.5 over the same 10 °C has a Q₁₀ of 2.5, and over an arbitrary interval the rate changes by

$$\frac{R_2}{R_1} = Q_{10}^{(T_2-T_1)/10}$$

so a Q₁₀ of 3 across 5 °C multiplies a rate by $\sqrt{3} = 1.73$. Most metabolic rates have a Q₁₀ between 2 and 3, which is why a 10 °C difference roughly doubles or triples everything an ectotherm does — development, consumption, respiration — and why temperature records are the first thing an ecologist asks for.

**One factor usually runs out first.** **Liebig's law of the minimum** says growth is governed by the scarcest resource relative to need, not by the total supply. Adding more of anything else does nothing until the **limiting factor** is relieved, which is why fertiliser trials give a step response rather than a smooth one, and why identifying the limiting factor is the whole of the practical question.

**The curve is not a constant.** Tolerance shifts with acclimation over days, with life stage, and over generations by selection, so a single measured curve is a snapshot of one population at one time. That matters for prediction: a species whose adults tolerate 35 °C may still be excluded by a larval stage that fails at 30 °C, and the range is set by the most sensitive stage rather than by the one easiest to measure.`,
    terms: [
      ['Fundamental niche', 'The full set of conditions in which a species could persist, with no other species present.'],
      ['Realized niche', 'The part of the fundamental niche actually occupied once competitors and predators are present.'],
      ['Tolerance curve', 'Performance plotted against an environmental variable, with an optimum and asymmetric limits.'],
      ['Q₁₀', 'The factor by which a biological rate changes per 10 °C, usually between 2 and 3.'],
      ['Limiting factor', 'The resource scarcest relative to need, which governs growth until it is relieved.'],
    ],
    math: [
      [r`\frac{R_2}{R_1}=Q_{10}^{(T_2-T_1)/10}`, 'Rate change across any temperature interval.'],
      [r`Q_{10}=\left(\frac{R_2}{R_1}\right)^{10/(T_2-T_1)}`, 'Estimating Q₁₀ from two measured rates.'],
    ],
    example: {
      title: 'Ten degrees, two and a half times',
      q: 'A larva develops at 4 units per day at 20 °C. With a Q₁₀ of 2.5, what is its rate at 30 °C?',
      a: r`$4\times2.5 = 10$ units per day. Development takes two and a half times fewer days, which changes how many generations the season allows.`,
    },
    pitfall: ['“The observed range shows what the species can tolerate.”', 'It shows the realized niche, which interactions have already trimmed. Removing a competitor routinely lets a species expand within a single season into conditions it was never seen in, so a distribution map is an upper bound on nothing and a lower bound on tolerance. Only a controlled experiment separates the two.'],
    extension: ['Why thermal tolerance curves are asymmetric, and why that matters now', 'Below the optimum, performance falls because rates slow in the ordinary Q₁₀ way, which is gradual. Above it, performance falls because proteins begin to denature and membranes lose their order, which is not gradual at all. The result is a curve with a long left limb and a cliff on the right, so most ectotherms live rather close to their upper limit and rather far from their lower one. A uniform warming therefore does not shift performance symmetrically: species already near the cliff lose far more than species in the cold part of their range gain.'],
    checks: [
      { p: 'A rate is 4 units at 20 °C and the Q₁₀ is 2.5. What is the rate at 30 °C, in the same units?', hint: 'One full ten-degree step.', num: 10, tol: 0.1, why: '4 × 2.5 = 10 units; a Q₁₀ multiplies rather than adds.' },
      { p: 'A rate rises from 3 to 7.5 units between 15 °C and 25 °C. What is the Q₁₀?', hint: 'The ratio across exactly ten degrees.', num: 2.5, tol: 0.02, why: '7.5/3 = 2.5 over a 10 °C interval, so Q₁₀ = 2.5.' },
    ],
    qs: [
      nq('application', 'A process has a Q₁₀ of 2. By what factor does its rate change between 10 °C and 30 °C?', 4, 0.05, r`Two ten-degree steps: $2^2 = 4$.`, 'Q₁₀'),
      nq('application', 'A species tolerates a 20 °C span of temperature alone. A competitor excludes it from 8 °C of that span. How many °C wide is its realized niche along this axis?', 12, 0.2, r`$20 - 8 = 12$ °C.`, 'Realized niche'),
      nq('application', 'A rate has a Q₁₀ of 3. By what factor does it change over a 5 °C rise?', 1.732, 0.005, r`$3^{0.5} = 1.732$.`, 'Tolerance curve'),
      mc('concept', 'What does a Q₁₀ of 2.5 mean?', [
        ['The rate is multiplied by 2.5 for every 10 °C rise', 'Correct — it is a multiplier, so the effect compounds across intervals.'],
        ['The rate rises by 2.5 units per 10 °C', 'That would be a slope, not a Q₁₀.'],
        ['The optimum temperature is 25 °C', 'Q₁₀ says nothing about where the optimum is.'],
        ['The species tolerates a 2.5 °C range', 'Tolerance width is a different quantity entirely.'],
      ], 'Ask whether the quantity adds or multiplies.', 'Q₁₀'),
      mc('transfer', 'A plant grows no better when nitrogen is doubled, but grows strongly when phosphorus is added. What does that show?', [
        ['Phosphorus was the limiting factor, so adding anything else changed nothing', 'Correct — Liebig’s law gives a step response, not a smooth one.'],
        ['Nitrogen is not needed by this plant', 'It is needed; it simply was not scarce.'],
        ['The plant is nitrogen-intolerant', 'No evidence of harm is reported.'],
        ['Both nutrients were limiting equally', 'Then adding nitrogen alone would have helped somewhat.'],
      ], 'Only one resource can be scarcest at a time.', 'Limiting factor'),
      mc('interpretation', 'A species has never been recorded above 25 °C in the field, yet survives 32 °C in the laboratory. How should that be read?', [
        ['The field range is the realized niche, trimmed by competition or predation, while the laboratory measures tolerance', 'Correct — and it is the usual relationship between the two.'],
        ['The laboratory result must be an artefact', 'Controlled conditions are the better measure of tolerance.'],
        ['The species has evolved in the laboratory', 'Survival in one experiment requires no evolution.'],
        ['Field thermometers are unreliable', 'The gap is far too consistent to be measurement error.'],
      ], 'Two different niches are being measured.', 'Fundamental niche'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'eco-u2-2-1',
    title: 'Life Tables, Survivorship and Demography',
    core: r`**A population is a schedule of births and deaths by age.** A **life table** follows a **cohort** — all the individuals born in one interval — and records, for each age $x$, the fraction still alive ($l_x$) and the average number of offspring produced ($m_x$). Everything else in population ecology is arithmetic on those two columns. If 1000 are born and 150 are alive at age 3, then $l_3 = 0.15$, and that single number already encodes every death in the first three years.

**Survivorship has three shapes, and they are strategies.** A **survivorship curve** plots $l_x$ on a log scale against age. Type I bends down late: most individuals survive to old age, as in large mammals with heavy parental investment. Type III falls off a cliff at the start: almost everything dies young, as in a fish releasing a million eggs. Type II is a straight line, a constant per-age mortality, as in many birds and lizards. The shape is the visible end of a life-history trade-off between offspring number and offspring investment.

**Two sums decide the population's fate.** The **net reproductive rate** is the expected lifetime offspring of a newborn:

$$R_0 = \sum_x l_x m_x$$

With $l = 1, 0.5, 0.2$ and $m = 0, 2, 3$ at ages 0, 1 and 2, $R_0 = 0.5\times2 + 0.2\times3 = 1.6$ — each generation is 1.6 times the last, and after three generations the population is $1.6^3 = 4.1$ times its size. The **generation time** is the mean age of reproduction weighted by those same contributions, $T = \sum_x x\,l_x m_x / R_0$, which here is $(1\times1 + 2\times1.2)/1.6 = 1.375$ years.

**Those two give the growth rate.** An approximate intrinsic rate of increase follows as

$$r \approx \frac{\ln R_0}{T}$$

giving $\ln(1.6)/1.375 = 0.342$ per year here. The approximation is good when growth is modest and exact in the limit; what it makes obvious is that $R_0$ alone cannot tell you how fast a population grows. Two species with the same lifetime output but generation times of one year and twenty years grow at wildly different rates, which is the whole reason elephants and mice need different management.

**$R_0 = 1$ is the line that matters.** Below it the cohort fails to replace itself, however many offspring individual survivors produce; above it the population grows. For a species being harvested or conserved, the practical question is always which side of 1 the current schedule sits on and which column — survival or fecundity — can be moved most cheaply.`,
    terms: [
      ['Life table', 'A table of survival and fecundity by age for a cohort, from which every demographic quantity follows.'],
      ['Cohort', 'All the individuals born within the same time interval, followed together.'],
      ['Survivorship curve', 'Log survival plotted against age, falling into three characteristic shapes.'],
      ['Net reproductive rate', 'R₀, the expected lifetime offspring of a newborn, with 1 as the replacement line.'],
      ['Generation time', 'The mean age of reproduction, weighted by each age’s contribution to R₀.'],
    ],
    math: [
      [r`R_0=\sum_x l_xm_x`, 'Net reproductive rate from the survival and fecundity columns.'],
      [r`T=\frac{\sum_x x\,l_xm_x}{R_0},\qquad r\approx\frac{\ln R_0}{T}`, 'Generation time, and the growth rate it implies.'],
    ],
    example: {
      title: 'Three rows of a table',
      q: 'With l = 1, 0.5, 0.2 and m = 0, 2, 3 at ages 0, 1 and 2, find R₀, T and r.',
      a: r`$R_0 = 1.0 + 0.6 = 1.6$; $T = (1\times1.0 + 2\times0.6)/1.6 = 1.375$ years; $r \approx \ln(1.6)/1.375 = 0.342$ per year.`,
    },
    pitfall: ['“A high R₀ means a fast-growing population.”', 'R₀ is per generation, not per year. A species with R₀ = 4 and a twenty-year generation time grows at ln4/20 = 0.069 per year, while one with R₀ = 1.6 and a 1.4-year generation time grows at 0.34 — five times faster with a quarter of the lifetime output. Any comparison of growth rates has to put both species on the same clock.'],
    extension: ['Why the r ≈ lnR₀/T approximation is only an approximation', 'The exact growth rate solves the Euler–Lotka equation, Σ e^(−rx) l_x m_x = 1, which weights early reproduction more heavily than the generation-time average does. Using lnR₀/T assumes all reproduction happens at the mean age T, so it understates r when reproduction is front-loaded and overstates it when it is late. For modest growth and a tight spread of reproductive ages the two agree to a few per cent, and for a population doubling every generation with a long reproductive span they can differ noticeably.'],
    checks: [
      { p: 'A life table has l = 1, 0.5, 0.2 and m = 0, 2, 3 at ages 0, 1 and 2. What is R₀?', hint: 'Sum the products of the two columns.', num: 1.6, tol: 0.02, why: '0.5 × 2 + 0.2 × 3 = 1.0 + 0.6 = 1.6 offspring per newborn.' },
      { p: 'For that same table, what is the generation time, in years?', hint: 'Weight each age by its contribution to R₀.', num: 1.375, tol: 0.01, why: '(1 × 1.0 + 2 × 0.6)/1.6 = 2.2/1.6 = 1.375 years.' },
    ],
    qs: [
      nq('application', 'That population has R₀ = 1.6 and a generation time of 1.375 years. What is its approximate intrinsic rate of increase, per year?', 0.3418, 0.002, r`$\ln(1.6)/1.375 = 0.4700/1.375 = 0.342$ per year.`, 'Generation time'),
      nq('application', 'Of 1000 individuals born, 150 are alive at age 3. What is l₃?', 0.15, 0.002, r`$150/1000 = 0.15$.`, 'Life table'),
      nq('application', 'A population has R₀ = 1.6. By what factor does it grow over three generations?', 4.096, 0.01, r`$1.6^3 = 4.096$.`, 'Net reproductive rate'),
      mc('concept', 'What does a Type III survivorship curve describe?', [
        ['Very heavy mortality early in life, with the survivors living on', 'Correct — the curve falls steeply at the start and flattens.'],
        ['Constant mortality at every age', 'That is Type II, a straight line on a log scale.'],
        ['Most individuals surviving to old age', 'That is Type I.'],
        ['A population with no mortality until the maximum age', 'No real population shows that.'],
      ], 'Picture where the curve falls fastest.', 'Survivorship curve'),
      mc('transfer', 'A conservation programme can either raise juvenile survival or raise adult fecundity. What decides which helps more?', [
        ['Which change adds more to Σ l_x m_x, and whether it acts early enough to shorten the generation time', 'Correct — the life table answers it directly.'],
        ['Fecundity always matters more', 'For long-lived species adult survival usually dominates.'],
        ['Survival always matters more', 'For short-lived species fecundity often dominates.'],
        ['Neither: only total population size matters', 'The schedule, not the total, decides growth.'],
      ], 'The quantity to improve is a sum of products.', 'Life table'),
      mc('interpretation', 'Two species both have R₀ = 4, but generation times of 2 and 20 years. What follows?', [
        ['They grow at 0.69 and 0.069 per year, a tenfold difference, so lifetime output alone says nothing about rate', 'Correct — the clock matters as much as the total.'],
        ['They grow at the same rate', 'Only per generation, which is not a rate in time.'],
        ['The longer-lived species will overtake the other', 'At a tenth the rate, it will not.'],
        ['The shorter generation time implies a lower R₀', 'R₀ is given as equal here.'],
      ], 'Put both on a per-year basis.', 'Net reproductive rate'),
    ],
  },
  {
    id: 'eco-u2-2-2',
    title: 'Exponential and Logistic Growth',
    core: r`**Unlimited growth is exponential, and that is the null model.** With a constant per-capita birth and death rate, a population grows as $dN/dt = rN$, so $N_t = N_0e^{rt}$ and the **doubling time** is $\ln 2/r$. At $r = 0.05$ per year a population doubles in 13.9 years and takes $\ln(10)/0.05 = 46.1$ years to grow tenfold. Exponential growth is not a special case to be explained away: it is what any population does while resources are not limiting, and every invasion, bloom and recovery starts there.

**Density dependence bends it over.** As numbers rise, per-capita birth rates fall and death rates rise — less food each, more disease transmission, more interference. Writing the per-capita rate as declining linearly to zero at a **carrying capacity** $K$ gives **logistic growth**:

$$\frac{dN}{dt} = rN\left(1-\frac{N}{K}\right)$$

The population still grows fastest at an intermediate size, not a large one: the maximum rate is at $N = K/2$ and equals $rK/4$, which for $r = 0.1$ and $K = 1000$ is 25 individuals per year. At $N = 800$ the same population adds only $0.1\times800\times0.2 = 16$ per year. A population at 80 % of capacity is adding less than one at half capacity, which is the single most useful fact in harvest management.

**Maximum sustainable yield is that peak, and it is a knife edge.** If the fastest growth is at $K/2$, then holding a harvested population there extracts the most each year. The difficulty is that the peak is flat on one side and a cliff on the other: overestimate $K$, harvest slightly too hard, and the population slides down a curve where every further loss reduces the growth available to recover. Several collapsed fisheries are this geometry plus an optimistic estimate of $K$.

**The logistic is a caricature, deliberately.** It assumes an instant response to density, a fixed $K$, no age structure and no lag. Add a time lag and the same equation produces overshoot and oscillation; make $K$ vary between years and the population tracks it imperfectly; add age structure and a harvest that removes breeders behaves nothing like one that removes juveniles. The model earns its place by being the simplest thing that is not exponential, not by being right.

**Density independence still exists.** Weather, fire and flood kill a proportion of a population regardless of its size, and in short-lived species living in variable environments these can dominate everything density dependence does. A population can therefore be regulated in the long run and look entirely unregulated over a decade, which is why arguments about regulation need long series rather than a single trajectory.`,
    terms: [
      ['Intrinsic rate of increase', 'r, the per-capita growth rate when nothing is limiting.'],
      ['Carrying capacity', 'K, the population size at which per-capita growth falls to zero.'],
      ['Logistic growth', 'Growth under a per-capita rate that declines linearly with density.'],
      ['Doubling time', 'ln2/r, the time an exponentially growing population takes to double.'],
      ['Density dependence', 'The fall in per-capita growth as numbers rise, through food, disease or interference.'],
    ],
    math: [
      [r`N_t=N_0e^{rt},\qquad t_2=\frac{\ln 2}{r}`, 'Exponential growth and its doubling time.'],
      [r`\frac{dN}{dt}=rN\left(1-\frac{N}{K}\right)`, 'Logistic growth, peaking at N = K/2 with rate rK/4.'],
    ],
    example: {
      title: 'Where a population grows fastest',
      q: 'With r = 0.1 per year and K = 1000, compare the growth rate at N = 500 and at N = 800.',
      a: r`At 500: $0.1\times500\times0.5 = 25$ per year. At 800: $0.1\times800\times0.2 = 16$ per year. The larger population adds fewer individuals, which is why a harvest aims for the middle.`,
    },
    pitfall: ['“A population near carrying capacity is growing fastest, because it is largest.”', 'It is growing slowest. The logistic peaks at K/2 and falls to zero at K, so a population at 90 % of capacity adds only 0.09rK per year against 0.25rK at half capacity. The confusion between size and growth rate is behind both over-harvesting and the surprise when a recovering population speeds up as it is reduced.'],
    extension: ['What a time lag does to the logistic', 'If the per-capita rate responds to the density one lag τ ago rather than to the present density, the population no longer settles smoothly on K. For small rτ it approaches K with damped oscillations; above rτ ≈ π/2 the oscillations persist, and larger values give wild cycles that can crash the population to near zero despite a perfectly ordinary carrying capacity. That is one reason real populations overshoot: the resource depletion that should have slowed them had not yet been felt.'],
    checks: [
      { p: 'A population grows exponentially at r = 0.05 per year. What is its doubling time, in years?', hint: 'A logarithm of two over the rate.', num: 13.863, tol: 0.03, why: 'ln2/0.05 = 0.6931/0.05 = 13.86 years.' },
      { p: 'A logistic population has r = 0.1 per year and K = 1000. How many individuals per year does it add at N = 500?', hint: 'Use rN(1 − N/K).', num: 25, tol: 0.2, why: '0.1 × 500 × 0.5 = 25 per year, the maximum this population can achieve.' },
    ],
    qs: [
      nq('application', 'A population of 100 grows exponentially at r = 0.05 per year for 20 years. How many individuals are there at the end?', 271.83, 0.5, r`$100e^{0.05\times20} = 100e = 271.8$.`, 'Intrinsic rate of increase'),
      nq('application', 'How many years does a population growing at r = 0.05 per year take to increase tenfold?', 46.05, 0.1, r`$\ln(10)/0.05 = 2.3026/0.05 = 46.05$ years.`, 'Doubling time'),
      nq('application', 'With r = 0.1 per year and K = 1000, how many individuals per year does the population add at N = 800?', 16, 0.2, r`$0.1\times800\times(1-0.8) = 16$ per year.`, 'Logistic growth'),
      mc('concept', 'Why does logistic growth peak at half the carrying capacity?', [
        ['Growth is the product of numbers present and room remaining, and that product is largest in the middle', 'Correct — it is the maximum of N(1 − N/K).'],
        ['Because resources are exactly half used there', 'That describes the state, not why the rate peaks.'],
        ['Because r is largest there', 'r is a constant; it is the realised rate that varies.'],
        ['Because mortality is lowest there', 'Mortality rises monotonically with density in this model.'],
      ], 'Maximise a product of two terms that trade off.', 'Logistic growth'),
      mc('transfer', 'A fishery is held at 80 % of carrying capacity and the catch keeps falling. What does the logistic predict?', [
        ['Moving the stock towards K/2 would raise the sustainable catch, since growth is faster there', 'Correct — the surplus available to harvest peaks in the middle.'],
        ['The stock should be allowed to reach K for maximum yield', 'At K the surplus is zero.'],
        ['The catch cannot be improved', 'The model says exactly how it could be.'],
        ['Carrying capacity must have fallen', 'It may have, but the geometry alone explains the observation.'],
      ], 'Ask where the surplus production is largest.', 'Carrying capacity'),
      mc('interpretation', 'A population shows no sign of slowing as it grows, then collapses after a hard winter. What does that suggest?', [
        ['Density-independent mortality can dominate over a short series, without ruling out regulation in the long run', 'Correct — which is why these arguments need long records.'],
        ['The population was never regulated', 'One collapse cannot establish that.'],
        ['Carrying capacity was reached exactly at the collapse', 'The winter, not the density, is the stated cause.'],
        ['The logistic model is refuted', 'It was never claimed to include weather.'],
      ], 'Separate what kills a proportion from what depends on crowding.', 'Density dependence'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'eco-u3-3-1',
    title: 'Competition and the Lotka–Volterra Model',
    core: r`**Competition is a logistic model with a second species in the brackets.** When two species use the same limiting resource, each depresses the other's growth. The **Lotka–Volterra** competition equations write that as

$$\frac{dN_1}{dt} = r_1N_1\frac{K_1 - N_1 - \alpha_{12}N_2}{K_1}$$

where the **competition coefficient** $\alpha_{12}$ converts individuals of species 2 into equivalents of species 1. With $\alpha_{12} = 0.8$, each individual of species 2 has 80 % of the competitive effect of one of species 1, so 500 of species 2 occupy the same space as 400 of species 1.

**An isocline is where a species stops changing.** Setting $dN_1/dt = 0$ gives $N_1 = K_1 - \alpha_{12}N_2$: a straight line in the plane of the two abundances. With $K_1 = 1000$ and $\alpha_{12} = 0.8$, species 1 holds steady at 600 when 500 of species 2 are present. Draw both isoclines and the whole behaviour of the system is visible at a glance — which species increases in each region, and where the lines cross.

**Coexistence is a condition, not a hope.** The two species coexist stably when each inhibits itself more than it inhibits the other, which in these terms is $\alpha_{12}\alpha_{21} < 1$. With $\alpha_{12} = 0.8$ and $\alpha_{21} = 0.9$ the product is 0.72, and coexistence is stable. Reverse it — each species harming the other more than itself — and the outcome depends on initial conditions, with one species excluding the other. **Competitive exclusion** is the general result that two species limited by exactly the same single resource in a constant environment cannot coexist indefinitely.

**Which is why so much of ecology is about how species differ.** Real communities contain many similar species, so the interesting question is what makes their competition less than total: different parts of a resource gradient, different times, different predators, environments that vary enough that neither species' advantage lasts. Resource partitioning and character displacement — the divergence of competing species where they overlap — are the observable consequences, and both are measured as a reduction in $\alpha$.

**The coefficients are the hard part.** $r$ and $K$ can be estimated from single-species growth; $\alpha$ cannot be observed at all without a removal or addition experiment, which for most systems is expensive and for some is impossible. A model fitted to abundances alone can be made to fit almost anything, so the published competition coefficients that are worth trusting nearly all come from experiments rather than from surveys.`,
    terms: [
      ['Interspecific competition', 'Mutual depression of growth between two species using the same limiting resource.'],
      ['Competition coefficient', 'α, the per-individual effect of one species on another in units of the second species.'],
      ['Isocline', 'The line on which a species’ growth is zero, N₁ = K₁ − α₁₂N₂.'],
      ['Competitive exclusion', 'The result that two species limited identically by one resource cannot coexist indefinitely.'],
      ['Coexistence', 'The stable outcome when each species inhibits itself more than the other, α₁₂α₂₁ < 1.'],
    ],
    math: [
      [r`N_1=K_1-\alpha_{12}N_2`, 'The zero-growth isocline for species 1.'],
      [r`\alpha_{12}\alpha_{21}<1`, 'The condition for stable coexistence.'],
    ],
    example: {
      title: 'Reading an isocline',
      q: 'K₁ = 1000 and α₁₂ = 0.8. At what abundance does species 1 stop growing when 500 of species 2 are present?',
      a: r`$N_1 = 1000 - 0.8\times500 = 600$. The 500 competitors have consumed 400 units of species 1's capacity.`,
    },
    pitfall: ['“Competitive exclusion means similar species cannot coexist.”', 'It means species limited by exactly the same single resource in a constant, well-mixed environment cannot. Every one of those qualifiers is routinely violated: resources have dimensions, environments fluctuate, predators intervene, and space is patchy. The principle is useful because it tells you what to look for when similar species do coexist, not because it forbids the observation.'],
    extension: ['Why α₁₂α₂₁ < 1 is the coexistence condition', 'In these equations a species limits itself with a coefficient of 1 and limits the other with α. Coexistence requires each species to be able to invade when rare, which means its growth must still be positive when the other sits at its own carrying capacity. Writing that out for both species gives α₁₂ < K₁/K₂ and α₂₁ < K₂/K₁, and multiplying the two conditions gives α₁₂α₂₁ < 1. The product form is memorable, but the two separate inequalities are what actually decide the outcome, and they involve the carrying capacities as well.'],
    checks: [
      { p: 'Species 1 has K₁ = 1000 and α₁₂ = 0.8. At what abundance of species 1 is its growth zero when N₂ = 500?', hint: 'Subtract the competitors’ equivalent.', num: 600, tol: 2, why: '1000 − 0.8 × 500 = 600 individuals.' },
      { p: 'Two species have α₁₂ = 0.8 and α₂₁ = 0.9. What is the product of their competition coefficients?', hint: 'Multiply them.', num: 0.72, tol: 0.005, why: '0.8 × 0.9 = 0.72, which is below 1, so coexistence is stable.' },
    ],
    qs: [
      nq('application', 'Species 2 has K₂ = 600 and α₂₁ = 0.5. At what abundance of species 2 is its growth zero when N₁ = 400?', 400, 2, r`$600 - 0.5\times400 = 400$ individuals.`, 'Isocline'),
      nq('application', 'With r₁ = 0.2, K₁ = 1000, α₁₂ = 0.8, N₁ = 400 and N₂ = 200, how many individuals per unit time does species 1 add?', 35.2, 0.2, r`$0.2\times400\times(1000-400-160)/1000 = 0.2\times400\times0.44 = 35.2$.`, 'Interspecific competition'),
      nq('application', 'Each individual of species 2 has 0.8 of the competitive effect of one of species 1. How many individuals of species 2 match the effect of 400 of species 1?', 500, 2, r`$400/0.8 = 500$ individuals.`, 'Competition coefficient'),
      mc('concept', 'What does a competition coefficient α₁₂ of 0.8 mean?', [
        ['Each individual of species 2 depresses species 1 as much as 0.8 of an individual of species 1 would', 'Correct — it is a conversion between the two species’ units.'],
        ['Species 1 loses 80 % of its population', 'It is a per-individual effect, not a total loss.'],
        ['80 % of the resource is shared', 'Resource overlap and α are related but not the same number.'],
        ['Species 2 is 80 % as abundant', 'Abundance is a separate variable in the model.'],
      ], 'Ask what units the coefficient converts.', 'Competition coefficient'),
      mc('transfer', 'Removing species 2 lets species 1 expand into conditions it never used. What has been measured?', [
        ['A competition coefficient, by the only reliable route: an experiment', 'Correct — α cannot be read off abundances alone.'],
        ['The fundamental niche of species 2', 'Species 2 was the one removed.'],
        ['The carrying capacity of species 1', 'That is measured without a competitor present at all.'],
        ['Nothing, since the experiment is artificial', 'Removal experiments are the standard and often the only method.'],
      ], 'Ask which parameter requires an intervention to estimate.', 'Interspecific competition'),
      mc('interpretation', 'Two similar species coexist in a fluctuating environment. What does competitive exclusion say about this?', [
        ['Nothing is contradicted: the principle assumes a constant environment and a single shared limiting resource', 'Correct — the qualifiers are where the biology lives.'],
        ['One species must be about to exclude the other', 'Fluctuation can prevent either advantage from lasting.'],
        ['They must use entirely different resources', 'Partial overlap is enough for coexistence under these conditions.'],
        ['The principle is refuted', 'It was stated with assumptions that this case does not meet.'],
      ], 'Read the assumptions before reading the conclusion.', 'Competitive exclusion'),
    ],
  },
  {
    id: 'eco-u3-3-2',
    title: 'Predation, Herbivory and Functional Responses',
    core: r`**A predator cannot eat arbitrarily fast.** The **functional response** is the number of prey a single predator takes per unit time as a function of prey density. A Type I response rises linearly and is rare; a **Type II response**, the common one, rises and saturates, because every capture costs **handling time** during which no searching happens. Holling's disc equation gives it:

$$f(N)=\frac{aN}{1+ahN}$$

with $a$ the attack rate and $h$ the handling time. For $a = 0.1$ and $h = 0.5$, a prey density of 20 gives $2/(1+1) = 1$ prey per unit time, which is exactly half of the maximum $1/h = 2$. The half-saturation density is $1/(ah) = 20$, a number worth remembering: it is where the predator stops responding much to more prey.

**Saturation is what makes predators poor regulators at high prey density.** Since the per-prey mortality imposed by a Type II predator is $f(N)/N$, and that falls as $N$ rises, a prey population that escapes to high density escapes its predator's control altogether. A Type III response — sigmoid, because predators switch to whatever is common or learn to find it — imposes rising mortality at low density and can stabilise prey at low numbers, which is the difference between a predator that regulates and one that merely harvests.

**Coupled populations cycle.** The Lotka–Volterra predator–prey equations, $dN/dt = rN - aNP$ and $dP/dt = caNP - mP$, have an equilibrium at $N^* = m/(ca)$ and $P^* = r/a$. With $r = 0.5$, $a = 0.1$, $c = 0.01$ and $m = 0.2$, that is 200 prey and 5 predators. Note what the equilibrium depends on: prey abundance is set entirely by the *predator's* parameters, and predator abundance entirely by the *prey's*. Improve the prey's birth rate and you get more predators, not more prey — one of the least intuitive and most robust results in ecology.

**Herbivory is predation with the prey usually surviving.** A grazed plant loses tissue rather than its life, and the consequences range from death through no effect to overcompensation, where grazed plants outproduce ungrazed ones. That is why plant defences are a mixture of physical barriers, toxins and tolerance, and why the arms race leaves a quantitative signature: induced defences that appear within hours of damage, measured as a change in growth rate or in herbivore performance.

**Cycles in nature have several explanations, and the model is only one.** Hare and lynx cycle together, but so do hares without lynx, and the current account mixes predation, food quality and stress. The Lotka–Volterra cycle is also structurally fragile: its oscillations are neutrally stable, so any added realism either damps them or makes them explode. Reading a field cycle as confirmation of the model is reading more than the data carry.`,
    terms: [
      ['Functional response', 'Prey eaten per predator per unit time as a function of prey density.'],
      ['Handling time', 'The time a capture costs, during which no searching happens, which sets the maximum rate 1/h.'],
      ['Type II response', 'A saturating functional response, under which per-prey mortality falls as prey become common.'],
      ['Predator–prey cycle', 'The coupled oscillation of consumer and resource, with equilibria set by the other’s parameters.'],
      ['Herbivory', 'Consumption of plant tissue, usually non-lethal, driving defence and tolerance.'],
    ],
    math: [
      [r`f(N)=\frac{aN}{1+ahN}`, 'Holling’s disc equation, saturating at 1/h.'],
      [r`N^*=\frac{m}{ca},\qquad P^*=\frac{r}{a}`, 'Predator–prey equilibria, each set by the other species’ parameters.'],
    ],
    example: {
      title: 'Half the maximum, at the half-saturation density',
      q: 'With a = 0.1 and h = 0.5, how many prey per unit time does a predator take at a prey density of 20?',
      a: r`$f = 0.1\times20/(1+0.1\times0.5\times20) = 2/2 = 1$ per unit time — exactly half the maximum of $1/h = 2$, because 20 is the half-saturation density $1/(ah)$.`,
    },
    pitfall: ['“More prey always means more predation pressure.”', 'More prey means more prey eaten, but less eaten per prey. Under a Type II response the proportion taken falls as density rises, so predators impose the heaviest relative mortality on scarce populations and the lightest on abundant ones. That is destabilising, and it is why Type II predators cannot by themselves hold a prey population down.'],
    extension: ['Why improving prey birth rate gives more predators and not more prey', 'At equilibrium the prey density is whatever makes the predator population stationary, which is fixed by the predator’s mortality m, conversion efficiency c and attack rate a. Raising the prey’s intrinsic rate r does not appear in N* at all; it appears in P* = r/a. So fertilising the bottom of a two-level chain raises the top level and leaves the middle unchanged — the classic result behind trophic cascades and behind the observation that enriching a system can pass right through it.'],
    checks: [
      { p: 'A predator has an attack rate of 0.1 and a handling time of 0.5. How many prey per unit time does it take at a prey density of 20?', hint: 'Use aN/(1 + ahN).', num: 1, tol: 0.02, why: '2/(1 + 1) = 1 prey per unit time.' },
      { p: 'What is the maximum number of prey per unit time that same predator can take?', hint: 'Handling time alone sets the ceiling.', num: 2, tol: 0.02, why: '1/h = 1/0.5 = 2 prey per unit time, however many prey are available.' },
    ],
    qs: [
      nq('application', 'With an attack rate of 0.1 and a handling time of 0.5, at what prey density is the predator taking half its maximum rate?', 20, 0.3, r`$1/(ah) = 1/0.05 = 20$ prey.`, 'Type II response'),
      nq('application', 'In the Lotka–Volterra predator–prey model with m = 0.2, c = 0.01 and a = 0.1, what is the equilibrium prey abundance?', 200, 1, r`$N^* = m/(ca) = 0.2/0.001 = 200$ prey.`, 'Predator–prey cycle'),
      nq('application', 'In that same model with r = 0.5 and a = 0.1, what is the equilibrium predator abundance?', 5, 0.1, r`$P^* = r/a = 0.5/0.1 = 5$ predators.`, 'Functional response'),
      mc('concept', 'Why does a Type II functional response saturate?', [
        ['Each capture costs handling time, so at high density the predator spends all its time handling rather than searching', 'Correct — the ceiling is 1/h.'],
        ['Predators become full', 'Satiation contributes, but the disc equation’s ceiling comes from handling time.'],
        ['Prey learn to escape', 'Learning is not in this model.'],
        ['The attack rate falls with density', 'The attack rate is a constant here.'],
      ], 'Ask what the predator is doing when it is not searching.', 'Handling time'),
      mc('transfer', 'A prey population escapes to high density and its predator no longer controls it. Which response explains that?', [
        ['Type II, since per-prey mortality falls as density rises', 'Correct — saturation means the predator cannot keep up.'],
        ['Type III, which imposes rising mortality at low density', 'Type III is the stabilising one.'],
        ['Type I, which rises without limit', 'A linear response would keep pace.'],
        ['None: functional responses do not affect regulation', 'The shape of the response is exactly what decides it.'],
      ], 'Ask what happens to the proportion eaten, not the number.', 'Type II response'),
      mc('interpretation', 'A lake is fertilised, and the fish-eating birds increase while the fish do not. What does the two-level model say?', [
        ['Prey equilibrium depends on the predator’s parameters, so enrichment passes through to the predator', 'Correct — N* = m/(ca) contains no r.'],
        ['The fish must have been harvested', 'No harvest is needed to explain the pattern.'],
        ['The fertiliser did not work', 'It evidently raised production somewhere.'],
        ['The birds must be eating something else', 'The result follows from the model as stated.'],
      ], 'Look at which parameters appear in each equilibrium.', 'Predator–prey cycle'),
    ],
  },
];
