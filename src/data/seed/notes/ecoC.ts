import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Ecology Units 6–7: biogeochemical cycles, and conservation and global change. */
export const ecoC: NoteSpec[] = [
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'eco-u6-6-1',
    title: 'Carbon, Residence Time and the Global Budget',
    core: r`**A cycle is pools and fluxes, and nothing else.** A **carbon pool** is an amount, measured in petagrams of carbon (1 Pg = 10¹⁵ g = a billion tonnes); a **flux** is a rate between pools, in Pg C per year. The atmosphere holds about 870 Pg C, the ocean about 38 000, soils and vegetation a few thousand between them. Photosynthesis and respiration move roughly 120 Pg C each way every year, and ocean exchange about 90.

**Residence time is the pool divided by the flux leaving it.** For the atmosphere, with about 210 Pg C a year leaving to land and ocean combined, the residence time of a carbon atom is $870/210 = 4.1$ years. For the ocean, $38\,000/90 = 422$ years. That single ratio is the most useful number in any cycle: it says how quickly a pool responds to a change in its inputs, and it explains why the ocean takes centuries to equilibrate with an atmosphere that mixes in months.

**A short residence time is not a short-lived problem.** An individual CO₂ molecule leaves the atmosphere in about four years, but it is replaced by one coming back, so the *excess* carbon dioxide — the perturbation, not the molecule — decays far more slowly, over centuries to millennia, because it can only leave by being absorbed into a pool that is itself filling up. Confusing the turnover of molecules with the lifetime of a perturbation is the single commonest misreading of a cycle diagram.

**The budget converts emissions into concentration.** One part per million of atmospheric CO₂ corresponds to about 2.13 Pg C, so 420 ppm is about 894 Pg C in the air. Emitting 10 Pg C a year while about half is taken up by land and ocean **sinks** adds 5 Pg C, which is $5/2.13 = 2.3$ ppm a year — a figure you can check against the measured record. The sinks are doing roughly half the work, and nothing guarantees they will keep doing it.

**The same arithmetic works at any scale.** A forest holding 100 tonnes of carbon per hectare and accumulating 2 t ha⁻¹ y⁻¹ has a residence time of 50 years for its carbon, which is why a young forest is a sink and an old one close to a steady state. Planting is an effective mitigation only while the accumulation lasts, and the timescale on which it lasts is exactly this ratio.`,
    terms: [
      ['Carbon pool', 'An amount of carbon in a reservoir, measured in petagrams of carbon.'],
      ['Flux', 'A rate of carbon transfer between pools, in petagrams per year.'],
      ['Residence time', 'Pool divided by outgoing flux: how quickly a reservoir responds to a change.'],
      ['Sink', 'A pool taking up more carbon than it releases, currently absorbing about half of emissions.'],
      ['Atmospheric CO₂', 'The atmospheric pool, where 1 ppm corresponds to about 2.13 Pg of carbon.'],
    ],
    math: [
      [r`\tau=\frac{\text{pool}}{\text{flux}}`, 'Residence time of a reservoir.'],
      [r`\Delta\text{ppm}=\frac{\text{Pg C added}}{2.13}`, 'Converting an atmospheric carbon addition into a concentration change.'],
    ],
    example: {
      title: 'Two residence times',
      q: 'The atmosphere holds 870 Pg C with 210 leaving per year; the ocean holds 38 000 with 90 leaving. Compare their residence times.',
      a: r`Atmosphere: $870/210 = 4.1$ years. Ocean: $38\,000/90 = 422$ years. A hundredfold difference, which is why the two pools cannot stay in step.`,
    },
    pitfall: ['“Carbon dioxide only lasts four years in the atmosphere, so emissions are a short-term problem.”', 'Four years is how long an individual molecule stays before being swapped for another returning from a reservoir. The extra carbon added by emissions leaves only as fast as the sinks can absorb it on net, which takes centuries to millennia for most of it. Turnover time and perturbation lifetime are different quantities, and only the second one is about policy.'],
    extension: ['Why the ocean cannot simply absorb it all', 'The ocean holds about forty times as much carbon as the atmosphere, so it looks like an easy destination. Two things slow it. First, mixing: only the surface layer exchanges with the atmosphere on a decadal timescale, and moving carbon into the deep ocean takes centuries. Second, chemistry: dissolved CO₂ reacts with carbonate, and as that carbonate is consumed the water takes up less per unit of partial pressure — the Revelle factor. So the ocean’s effective short-term capacity is a small fraction of its total, and it falls as uptake proceeds.'],
    checks: [
      { p: 'The atmosphere holds 870 Pg C and loses about 210 Pg C per year to land and ocean. What is the residence time, in years?', hint: 'Pool over flux.', num: 4.143, tol: 0.02, why: '870/210 = 4.14 years for a carbon atom in the air.' },
      { p: 'The ocean holds 38 000 Pg C and exchanges about 90 Pg C per year. What is its residence time, in years?', hint: 'The same ratio.', num: 422.22, tol: 1, why: '38 000/90 = 422 years, a hundred times the atmosphere’s.' },
    ],
    qs: [
      nq('application', 'One ppm of atmospheric CO₂ corresponds to 2.13 Pg C. How many Pg C does a concentration of 420 ppm represent?', 894.6, 2, r`$420\times2.13 = 894.6$ Pg C.`, 'Atmospheric CO₂'),
      nq('application', 'Emissions are 10 Pg C per year and sinks absorb half. By how many ppm does CO₂ rise each year?', 2.347, 0.01, r`$5/2.13 = 2.35$ ppm per year.`, 'Sink'),
      nq('application', 'A forest holds 100 tonnes of carbon per hectare and accumulates 2 t ha⁻¹ y⁻¹. What is the residence time of its carbon, in years?', 50, 0.5, r`$100/2 = 50$ years.`, 'Residence time'),
      mc('concept', 'What does a residence time of four years for atmospheric carbon tell you?', [
        ['How fast individual molecules are exchanged, not how long an added excess persists', 'Correct — turnover and perturbation lifetime are different.'],
        ['That emitted carbon dioxide is gone in four years', 'It is swapped, not removed.'],
        ['That the atmosphere holds four years of emissions', 'The pool is far larger than that.'],
        ['That sinks absorb everything within four years', 'Sinks absorb about half of emissions, on net.'],
      ], 'Ask what is being counted: molecules, or the excess.', 'Residence time'),
      mc('transfer', 'A young plantation is a strong carbon sink and a mature forest much weaker. What explains it?', [
        ['The sink is the accumulation rate, which falls as the pool approaches its steady state', 'Correct — residence time says how long the accumulation lasts.'],
        ['Mature trees photosynthesise less', 'They may photosynthesise more; respiration and mortality also rise.'],
        ['Young forests hold more carbon', 'They hold less; they are gaining faster.'],
        ['Mature forests release carbon', 'Near steady state they release about what they take.'],
      ], 'Separate the stock from the rate of change.', 'Carbon pool'),
      mc('interpretation', 'The measured rise in CO₂ is about half what total emissions would imply. What follows?', [
        ['Land and ocean sinks are absorbing roughly half, and the rise depends on their continuing to do so', 'Correct — this is the airborne fraction.'],
        ['The emission estimates are twice too large', 'They are checked independently against fuel use.'],
        ['The measurement is in error', 'The record is one of the best-replicated in science.'],
        ['The atmosphere has reached equilibrium', 'It is rising, so it has not.'],
      ], 'Ask where the missing carbon has gone.', 'Flux'),
    ],
  },
  {
    id: 'eco-u6-6-2',
    title: 'Nitrogen, Phosphorus and Eutrophication',
    core: r`**Nitrogen is everywhere and almost all of it is unusable.** The atmosphere is 78 % N₂, held by a triple bond that costs a great deal to break. **Nitrogen fixation** — by bacteria, by lightning and, since 1913, by the Haber–Bosch process — converts it to ammonia; nitrification turns that into nitrate; and **denitrification** returns nitrate to N₂, closing the cycle. Industrial fixation now rivals the entire natural terrestrial flux, which is the largest single human alteration of any element cycle.

**Phosphorus has no gas phase, and that changes everything.** It weathers out of rock, moves through organisms and water, and ends up in sediments; there is no atmospheric reservoir to draw on and no biological way to fix more. So phosphorus is often the **limiting nutrient** in fresh water, cannot be replenished on a human timescale once exported to the deep ocean, and comes from a finite set of mines.

**The Redfield ratio turns that into a test.** Marine plankton have a remarkably consistent composition of C : N : P of about 106 : 16 : 1 by atoms. Compare the ratio in which nutrients are supplied with 16 : 1 and you have a prediction: a supply at 10 N per P leaves nitrogen scarce relative to need, so nitrogen limits; a supply at 25 N per P, such as 50 µmol N with 2 µmol P, leaves phosphorus limiting. And 1 µmol of phosphorus supports about 106 µmol of carbon fixed, so 10 µmol supports 1060.

**Eutrophication is the limiting nutrient being relieved.** Add the scarce nutrient — usually phosphorus to a lake, nitrogen to a coastal sea — and production rises, algae bloom, and the bloom sinks. Decomposing it consumes oxygen, and the result is a dead zone: hypoxic water in which fish and invertebrates cannot survive. A lake receiving 500 kg of phosphorus a year into 10⁷ m³ of water is receiving 50 mg per cubic metre, which is far above the handful of µg L⁻¹ that separates a clear lake from a green one.

**Which nutrient to control is an empirical question with expensive answers.** Whole-lake experiments established that phosphorus control works in fresh water, and coastal systems often respond to nitrogen instead. Controlling the wrong one costs a great deal and achieves nothing, and controlling the right one can reverse eutrophication within years — one of the few environmental problems with a demonstrated, reversible fix.`,
    terms: [
      ['Nitrogen fixation', 'Conversion of atmospheric N₂ into usable ammonia, biologically or industrially.'],
      ['Denitrification', 'Return of nitrate to atmospheric N₂, which closes the nitrogen cycle.'],
      ['Limiting nutrient', 'The nutrient scarcest relative to the Redfield requirement, which governs production.'],
      ['Redfield ratio', 'The C : N : P composition of plankton, about 106 : 16 : 1 by atoms.'],
      ['Eutrophication', 'Nutrient enrichment causing blooms, decomposition and oxygen depletion.'],
    ],
    math: [
      [r`\mathrm{C}:\mathrm{N}:\mathrm{P}=106:16:1`, 'The Redfield ratio, by atoms.'],
      [r`\frac{N}{P}>16\Rightarrow\text{P limits},\qquad \frac{N}{P}<16\Rightarrow\text{N limits}`, 'Reading the limiting nutrient off the supply ratio.'],
    ],
    example: {
      title: 'Which nutrient runs out first',
      q: 'A water body receives 50 µmol of nitrogen and 2 µmol of phosphorus. Which nutrient limits production?',
      a: r`The supply ratio is $50/2 = 25$ atoms of N per P, above the Redfield requirement of 16, so phosphorus runs out first and limits production.`,
    },
    pitfall: ['“Adding fertiliser to a lake just grows more plants, which is good.”', 'It grows more algae, which sink and decompose, and decomposition consumes the oxygen that everything else needs. Production and ecosystem health are not the same axis: the most productive water bodies on Earth include dead zones in which nothing much can live. Eutrophication is a problem of what happens to the production, not of the production itself.'],
    extension: ['Why the Redfield ratio is so constant, and where it is not', 'The 106 : 16 : 1 composition reflects the mixture of proteins, which are nitrogen-rich, and nucleic acids, which are phosphorus-rich, that a fast-growing cell needs. Rapid growth means more ribosomes and therefore more RNA, so fast-growing plankton are phosphorus-rich and have lower N : P, while nutrient-starved cells accumulate storage carbon and rise above 106 : 16. The ratio is therefore an average over an assemblage rather than a stoichiometric law, and deviations from it are themselves a measurement of growth conditions.'],
    checks: [
      { p: 'The Redfield ratio is C : N : P = 106 : 16 : 1 by atoms. How many atoms of nitrogen does plankton need per atom of phosphorus?', hint: 'Read the middle term.', num: 16, tol: 0.2, why: '16 atoms of nitrogen per atom of phosphorus.' },
      { p: 'How many atoms of carbon does it need per atom of phosphorus?', hint: 'Read the first term.', num: 106, tol: 0.5, why: '106 atoms of carbon per atom of phosphorus.' },
    ],
    qs: [
      nq('application', 'A water body is supplied with 50 µmol of nitrogen and 2 µmol of phosphorus. What is the N : P supply ratio, by atoms?', 25, 0.2, r`$50/2 = 25$, above 16, so phosphorus is limiting.`, 'Limiting nutrient'),
      nq('application', 'How many µmol of carbon can 10 µmol of phosphorus support at the Redfield ratio?', 1060, 5, r`$10\times106 = 1060$ µmol of carbon.`, 'Redfield ratio'),
      nq('application', 'A lake of 10⁷ m³ receives 500 kg of phosphorus a year. What is that loading, in mg per m³ of lake water per year?', 50, 0.5, r`$5\times10^8$ mg over $10^7$ m³ is 50 mg m⁻³.`, 'Eutrophication'),
      mc('concept', 'Why is phosphorus so often the limiting nutrient in fresh water?', [
        ['It has no gas phase, so there is no atmospheric reservoir and no biological way to fix more', 'Correct — the contrast with nitrogen is the whole explanation.'],
        ['Organisms need more of it than of nitrogen', 'They need sixteen times less.'],
        ['It is toxic at low concentrations', 'It is not; it is scarce.'],
        ['It is destroyed by decomposition', 'It is released by decomposition.'],
      ], 'Compare the two elements’ reservoirs.', 'Limiting nutrient'),
      mc('transfer', 'A coastal sea responds to nitrogen control and a lake to phosphorus control. What does that show?', [
        ['The limiting nutrient differs between systems, so which one to control is an empirical question', 'Correct — and controlling the wrong one achieves nothing.'],
        ['One of the two studies must be wrong', 'Both results are well established.'],
        ['Nitrogen and phosphorus are interchangeable', 'They are not substitutable at all.'],
        ['Coastal seas are more polluted', 'Which nutrient limits is independent of how enriched a system is.'],
      ], 'Ask what the Redfield comparison depends on.', 'Limiting nutrient'),
      mc('interpretation', 'A fertilised lake becomes highly productive and then loses its fish. What is the mechanism?', [
        ['The bloom sinks and its decomposition consumes the oxygen the fish need', 'Correct — eutrophication kills through decomposition, not through the algae themselves.'],
        ['The algae are toxic to fish by definition', 'Some blooms are toxic, but hypoxia is the general mechanism.'],
        ['The fertiliser poisons the fish directly', 'Nitrate and phosphate at these levels are not the direct cause.'],
        ['Production and fish biomass are unrelated', 'They are related; the route runs through oxygen.'],
      ], 'Follow the bloom after it dies.', 'Eutrophication'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'eco-u7-7-1',
    title: 'Extinction Risk, Small Populations and Reserves',
    core: r`**Small populations fail for reasons large ones do not have.** Below a few hundred individuals, three processes act that are negligible above it: demographic stochasticity, where chance births and deaths dominate the average; environmental stochasticity, where a bad year removes a large fraction; and genetic deterioration, where drift removes variation and inbreeding exposes deleterious recessives. A **minimum viable population** is the size at which a stated persistence probability over a stated time is met — and the stated numbers are part of the definition, not decoration.

**The genetic arithmetic is simple and uncomfortable.** Inbreeding accumulates at $1/(2N_e)$ per generation, so an effective size of 50 adds 1 % per generation. Heterozygosity decays by the same factor: over 50 generations at $N_e = 100$, a population keeps $(1-1/200)^{50} = 0.778$ of it and has lost 22.2 %. The old 50/500 rule of thumb — 50 to avoid immediate inbreeding depression, 500 to retain evolutionary potential — was always a rough guide, and current estimates are higher, but the order of magnitude has survived.

**Decline is exponential, so the time left is a logarithm.** A population of 1000 falling 5 % a year reaches 50 in $\ln(20)/0.05 = 59.9$ years. The lesson is how little the starting size buys: ten times as many individuals adds only $\ln(10)/0.05 = 46$ years. Stopping the decline matters incomparably more than the current abundance, which is why trend, not count, is the criterion that drives threat listings.

**An extinction vortex is these processes feeding each other.** Small size raises inbreeding, which lowers survival and fecundity, which lowers size further. **Population viability analysis** puts the rates into a stochastic model and reports a persistence probability: a 2 % annual extinction hazard leaves $0.98^{50} = 36.4$ % persistence over 50 years. The output's precision is always false — the input rates are estimated from short records — and its value is comparative, ranking management options rather than predicting a date.

**Reserve design is the species–area curve plus edges.** Reserve area predicts species by $S = cA^z$: with $c = 10$ and $z = 0.25$, a 100 km² reserve holds about 32 species. Whether one large reserve or several small ones is better depends on whether the species need area or the region needs representation, and the perimeter matters as well — a fragmented reserve of the same total area has far more edge, where microclimate, predators and invasive species penetrate. Connectivity between fragments partly compensates, which is why corridors are argued about with this arithmetic rather than with slogans.`,
    terms: [
      ['Minimum viable population', 'The size meeting a stated persistence probability over a stated time.'],
      ['Inbreeding depression', 'Reduced survival and fecundity as inbreeding exposes deleterious recessives.'],
      ['Extinction vortex', 'The feedback in which small size worsens the processes that reduce size further.'],
      ['Population viability analysis', 'A stochastic model producing a persistence probability, valuable comparatively rather than absolutely.'],
      ['Reserve design', 'Choosing reserve area, number and connectivity, guided by the species–area curve and edge effects.'],
    ],
    math: [
      [r`\Delta F=\frac{1}{2N_e},\qquad H_t=H_0\left(1-\frac{1}{2N_e}\right)^t`, 'Inbreeding and heterozygosity loss per generation.'],
      [r`t=\frac{\ln(N_0/N_t)}{d}`, 'Time for an exponentially declining population to reach a threshold.'],
    ],
    example: {
      title: 'How long a decline leaves',
      q: 'A population of 1000 declines at 5 % a year. How long until it reaches 50?',
      a: r`$t = \ln(1000/50)/0.05 = \ln(20)/0.05 = 59.9$ years. Starting from 10 000 instead would buy only another 46 years.`,
    },
    pitfall: ['“A population viability analysis gives the probability of extinction.”', 'It gives the probability implied by the rates fed into it, which are estimated from records far shorter than the projection. Change a survival estimate by a few per cent and the answer moves substantially. Its legitimate use is comparative — this intervention beats that one — and treating its output as a forecast reads far more into the data than the data contain.'],
    extension: ['Why edge matters as much as area', 'A reserve’s interior conditions differ from its edge in light, humidity, temperature, wind, predation and invasion, and those differences penetrate tens to hundreds of metres. For a circular reserve the edge-affected area falls as the reserve grows, because perimeter scales as the square root of area, so a 1 km² reserve with a 100 m edge zone is nearly all edge while a 100 km² one is mostly interior. Dividing the same total area into many fragments therefore removes interior habitat even though no area has been lost, and species restricted to interior conditions can be eliminated from a region whose total protected area never changed.'],
    checks: [
      { p: 'A population has an effective size of 50. By what percentage does inbreeding increase each generation?', hint: 'One over twice the effective size.', num: 1, tol: 0.02, why: '1/(2 × 50) = 0.01, so 1 % per generation.' },
      { p: 'A population of 1000 declines at 5 % per year. How many years until it reaches 50?', hint: 'A logarithm of the ratio over the rate.', num: 59.91, tol: 0.2, why: 'ln(20)/0.05 = 2.996/0.05 = 59.9 years.' },
    ],
    qs: [
      nq('application', 'A species–area curve has c = 10 and z = 0.25. How many species does a 100 km² reserve hold?', 31.62, 0.1, r`$10\times100^{0.25} = 10\times3.162 = 31.6$ species.`, 'Reserve design'),
      nq('application', 'At an effective size of 100, what percentage of heterozygosity is lost over 50 generations?', 22.18, 0.1, r`$1-(1-1/200)^{50} = 1-0.7782 = 0.2218$, so 22.2 %.`, 'Inbreeding depression'),
      nq('application', 'A viability analysis gives a 2 % annual probability of extinction. What is the percentage probability of persisting 50 years?', 36.42, 0.1, r`$0.98^{50} = 0.3642$, so 36.4 %.`, 'Population viability analysis'),
      mc('concept', 'What makes a minimum viable population a well-defined number?', [
        ['Stating the persistence probability and the time horizon it is required to meet', 'Correct — without both, the number means nothing.'],
        ['Counting the breeding adults', 'That is a census, not a viability criterion.'],
        ['Using the 50/500 rule', 'A rule of thumb is not a definition.'],
        ['Measuring the carrying capacity', 'Capacity is about resources, not persistence.'],
      ], 'Ask what has to be specified before the number is meaningful.', 'Minimum viable population'),
      mc('transfer', 'Two populations number 200 and 2000, and both decline at 5 % a year. What matters more for their futures?', [
        ['Stopping the decline, since a tenfold size difference buys only about 46 years', 'Correct — trend dominates count under exponential decline.'],
        ['The current size, which is tenfold different', 'It is, and it buys surprisingly little time.'],
        ['Neither, since both will persist', 'Both reach critical sizes within a human lifetime.'],
        ['Their genetic diversity alone', 'It matters, but the decline sets the timescale.'],
      ], 'Put the size difference into the logarithm.', 'Extinction vortex'),
      mc('interpretation', 'A region’s protected area is unchanged but is now split into many small fragments. What has been lost?', [
        ['Interior habitat, since perimeter scales as the square root of area and edge effects penetrate inward', 'Correct — area can be conserved while interior is not.'],
        ['Nothing, since total area is the same', 'Edge-to-interior ratio has changed drastically.'],
        ['Only the largest species', 'Interior specialists of any size are affected.'],
        ['Connectivity alone', 'Connectivity falls too, but the interior loss is the direct effect.'],
      ], 'Compare how perimeter and area scale.', 'Reserve design'),
    ],
  },
  {
    id: 'eco-u7-7-2',
    title: 'Climate Change, Carbon Budgets and Mitigation',
    core: r`**A budget turns a temperature target into a quantity.** Warming is close to proportional to cumulative carbon emitted, which is what makes a **carbon budget** meaningful: a remaining budget of 400 Pg C at current emissions of about 10 Pg C a year is 40 years of emissions at the present rate. The proportionality is the useful part — it means the total matters and the path matters much less, so delay is not neutral but spends the same stock faster.

**Climate sensitivity converts concentration into temperature.** **Climate sensitivity** is the eventual warming for a doubling of CO₂, best estimated near 3 °C. Since the effect is logarithmic in concentration, the warming for any ratio is $3\log_2(\text{ratio})$: going from 280 to 420 ppm, a factor of 1.5, implies $3\times0.585 = 1.76$ °C at equilibrium. The logarithm is why each further increment matters slightly less per ppm, and why that is no comfort — the increments are getting larger.

**Radiative forcing is the quantity underneath both.** **Radiative forcing** is the change in the Earth's energy balance in watts per square metre caused by a change in composition. It is additive across greenhouse gases, aerosols and land-surface changes, which is what lets contributions be compared on one axis and is why a short-lived but potent gas can be given a carbon-equivalent at all.

**Ranges move, and the arithmetic says how far.** If temperature falls 6.5 °C per kilometre of elevation, 3 °C of warming shifts a thermal zone $3/6.5 = 0.46$ km, or about 460 m, upslope. If temperature falls about 1 °C per 150 km poleward, the same warming implies a 450 km shift in latitude. Both are observed. Both also have limits: a mountain runs out, and a species that cannot disperse at the required rate is left behind. The **range shift** needed is a calculation; whether it can be achieved is a biological question about dispersal.

**Mitigation arithmetic is unforgiving in the same simple way.** Halving emissions over ten years requires a reduction of $\ln 2/10 = 6.93$ % a year, every year, compounding. Each year of delay raises the rate the remaining years must achieve. None of this says what should be done, which is a question about values and costs; it says what any given target implies, and that is the part arithmetic can settle.`,
    terms: [
      ['Radiative forcing', 'The change in the Earth’s energy balance, in W m⁻², caused by a change in composition.'],
      ['Carbon budget', 'The cumulative carbon that may be emitted for a given warming, since warming tracks the total.'],
      ['Climate sensitivity', 'The eventual warming for a doubling of CO₂, best estimated near 3 °C.'],
      ['Range shift', 'The movement in elevation or latitude needed to stay within a thermal zone as climate warms.'],
      ['Mitigation', 'Reducing emissions or increasing sinks, with the required annual rate set by the target and the time.'],
    ],
    math: [
      [r`\Delta T=S\log_2\!\left(\frac{C}{C_0}\right)`, 'Warming from a concentration ratio at sensitivity S.'],
      [r`\text{rate}=\frac{\ln 2}{t}`, 'The annual fractional reduction that halves emissions in time t.'],
    ],
    example: {
      title: 'From 280 to 420 ppm',
      q: 'With a climate sensitivity of 3 °C per doubling, what equilibrium warming does a rise from 280 to 420 ppm imply?',
      a: r`The ratio is 1.5, so $\Delta T = 3\log_2 1.5 = 3\times0.585 = 1.76$ °C at equilibrium — more than has yet appeared, because the ocean is still warming.`,
    },
    pitfall: ['“The warming so far tells you the climate sensitivity.”', 'It does not, because the system has not reached equilibrium: the ocean absorbs heat for decades after a forcing is applied, and aerosols have masked part of the forcing. Observed warming is therefore less than the equilibrium response to the composition already present, which is why sensitivity is estimated from several independent lines — the historical record, paleoclimate and process models — rather than read off a thermometer.'],
    extension: ['Why warming tracks cumulative emissions almost linearly', 'Two effects nearly cancel. The radiative effect of CO₂ is logarithmic, so each additional tonne warms slightly less. But the fraction of emitted carbon remaining in the atmosphere rises as the ocean and land sinks saturate, so each additional tonne leaves slightly more behind. The product of a declining effect per unit and a rising remaining fraction is close to constant, which is why the transient response to cumulative emissions is approximately a fixed number of degrees per trillion tonnes — and why a budget framed as a total, rather than as a rate, is the right way to state a target.'],
    checks: [
      { p: 'A remaining carbon budget is 400 Pg C and emissions are 10 Pg C per year. How many years of emissions at that rate does the budget allow?', hint: 'Budget over rate.', num: 40, tol: 0.2, why: '400/10 = 40 years at the present rate.' },
      { p: 'With a climate sensitivity of 3 °C per doubling, what equilibrium warming, in °C, does a rise from 280 to 420 ppm imply?', hint: 'Warming is logarithmic in concentration.', num: 1.755, tol: 0.01, why: '3 × log₂(1.5) = 3 × 0.585 = 1.76 °C.' },
    ],
    qs: [
      nq('application', 'Temperature falls 6.5 °C per km of elevation. How many metres upslope must a thermal zone move for 3 °C of warming?', 461.5, 1, r`$3/6.5 = 0.4615$ km, so about 462 m.`, 'Range shift'),
      nq('application', 'Temperature falls about 1 °C per 150 km poleward. How many km of latitudinal shift does 3 °C of warming imply?', 450, 2, r`$3\times150 = 450$ km.`, 'Climate sensitivity'),
      nq('application', 'Emissions must halve over ten years. What constant annual percentage reduction does that require?', 6.93, 0.03, r`$\ln 2/10 = 0.0693$, so 6.93 % a year, compounding.`, 'Mitigation'),
      mc('concept', 'Why is a carbon budget expressed as a cumulative total rather than an annual rate?', [
        ['Warming tracks cumulative emissions nearly linearly, so the total determines the outcome', 'Correct — the path matters much less than the sum.'],
        ['Because annual rates cannot be measured', 'They are measured precisely.'],
        ['Because emissions are constant', 'They are not, which is why a total is the robust statement.'],
        ['Because the budget is a legal rather than physical quantity', 'The linearity is a physical result.'],
      ], 'Ask what quantity the warming is proportional to.', 'Carbon budget'),
      mc('transfer', 'A montane species is already near the summit of its range. What does the lapse-rate calculation imply for it?', [
        ['Its thermal zone must move about 460 m upslope per 3 °C, and above the summit there is nowhere to go', 'Correct — the arithmetic has a hard boundary.'],
        ['It can shift latitudinally instead at no cost', 'A 450 km move requires dispersal it may not have.'],
        ['The lapse rate protects mountain species', 'It compresses their zones rather than protecting them.'],
        ['Nothing, since mountains are cool', 'Being cool now does not prevent the zone from moving up.'],
      ], 'Divide the warming by the lapse rate and look at the map.', 'Range shift'),
      mc('interpretation', 'Observed warming is less than the equilibrium response to current CO₂. What explains the gap?', [
        ['The ocean is still absorbing heat and aerosols mask part of the forcing, so the response is not yet complete', 'Correct — equilibrium and transient responses differ.'],
        ['Climate sensitivity must be lower than estimated', 'The lag explains the gap without changing sensitivity.'],
        ['The measurements disagree with each other', 'They agree closely across independent records.'],
        ['CO₂ has a smaller effect than calculated', 'Its radiative effect is measured directly.'],
      ], 'Ask whether the system has had time to respond.', 'Radiative forcing'),
    ],
  },
];
