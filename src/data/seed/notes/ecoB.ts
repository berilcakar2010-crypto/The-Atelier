import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Ecology Units 4–5: community ecology, and ecosystems and energy flow. */
export const ecoB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'eco-u4-4-1',
    title: 'Diversity, Evenness and Species–Area Curves',
    core: r`**Counting species is not measuring diversity.** **Species richness** is the number of species present, and it treats a community of four species in equal numbers as identical to one where a single species holds 97 % of the individuals. Diversity indices repair that by weighting species by abundance. **Simpson's index** is the probability that two individuals drawn at random are different species:

$$D = 1-\sum_i p_i^2$$

Four equally abundant species give $1 - 4(0.25)^2 = 0.75$. Make one species dominant at 0.7 with three at 0.1 and $D$ falls to 0.48, although the richness has not changed at all.

**Shannon's index weights differently, and sometimes disagrees.** $H = -\sum p_i\ln p_i$ gives $\ln 4 = 1.386$ for four equal species. Simpson is dominated by the common species, Shannon gives more weight to the rare ones, and two communities can be ranked in opposite orders by the two indices — which is a genuine result about the communities rather than a failure of either index. **Evenness** separates the two components explicitly as $H/\ln S$, which is 1 when all species are equally abundant.

**Area predicts species by a power law.** The **species–area relationship** holds remarkably widely:

$$S = cA^z$$

with $z$ usually between 0.15 and 0.35 and often near 0.25. A tenfold larger area therefore holds $10^{0.25} = 1.78$ times as many species, not ten times. The same curve run backwards is the standard first estimate of extinction from habitat loss: destroying 90 % of a habitat leaves $0.1^{0.25} = 0.562$, so about 56 % of the species — a loss of 44 %, far more than the "10 % of species for 10 % of habitat" intuition and far less than the fraction of habitat lost.

**Sampling effort is a diversity index's worst enemy.** Richness rises with the number of individuals counted and never stops rising, so two sites can only be compared at equal sample size — by rarefaction, which asks how many species a smaller standard sample would have contained. Simpson and Shannon are less sensitive than raw richness but not immune. A paper comparing diversity across sites without equalising effort is comparing effort.

**The indices measure what is there, not what matters.** A community can gain species while losing the ones that structure it, and homogenisation — the same few tolerant species spreading everywhere — can leave local richness unchanged while regional diversity collapses. Diversity indices are a summary, and like every summary they are chosen for a question rather than being true in general.`,
    terms: [
      ['Species richness', 'The number of species present, ignoring their relative abundances.'],
      ['Simpson’s index', 'The probability that two individuals drawn at random belong to different species.'],
      ['Shannon index', 'An abundance-weighted diversity measure that gives relatively more weight to rare species.'],
      ['Evenness', 'How equally abundance is spread among species, measured as H divided by ln S.'],
      ['Species–area relationship', 'S = cA^z, the power law linking area to species number, with z usually near 0.25.'],
    ],
    math: [
      [r`D=1-\sum_i p_i^2,\qquad H=-\sum_i p_i\ln p_i`, 'Simpson’s and Shannon’s indices.'],
      [r`S=cA^z`, 'The species–area relationship, run backwards to estimate loss.'],
    ],
    example: {
      title: 'Same richness, different diversity',
      q: 'Compare Simpson’s index for four species at 0.25 each and for proportions 0.7, 0.1, 0.1, 0.1.',
      a: r`Equal: $1-4(0.0625) = 0.75$. Dominated: $1-(0.49+3\times0.01) = 0.48$. Richness is 4 in both cases, so the difference is entirely evenness.`,
    },
    pitfall: ['“Losing 90 % of a habitat loses 90 % of its species.”', 'With z = 0.25 it loses about 44 %. The power law is strongly concave, so the first fragments destroyed cost few species and the last cost many. The same concavity is why protecting the last 10 % of a habitat still protects more than half its species, and why "we have already lost most of it" is an argument for protection rather than against it.'],
    extension: ['Why z is around 0.25, and when it is not', 'Three things generate a species–area curve: larger areas sample more individuals, they hold more habitat types, and on islands they sustain more populations against extinction. Pure sampling alone gives z near 0.15; habitat heterogeneity raises it; island systems, where small areas lose species to extinction outright, give the steepest curves, typically 0.25 to 0.35. So the exponent is diagnostic. Applying an island z to a nested mainland sample overestimates loss, and applying a sampling z to true habitat fragmentation underestimates it.'],
    checks: [
      { p: 'A community has four species in equal abundance. What is Simpson’s index of diversity, 1 − Σp²?', hint: 'Each proportion is one quarter.', num: 0.75, tol: 0.005, why: '1 − 4 × 0.0625 = 0.75, the maximum for four species.' },
      { p: 'What is the Shannon index of that same community?', hint: 'With all species equal it is a logarithm of the richness.', num: 1.386, tol: 0.005, why: '−4 × 0.25 ln0.25 = ln4 = 1.386.' },
    ],
    qs: [
      nq('application', 'A community has proportions 0.7, 0.1, 0.1 and 0.1. What is Simpson’s index of diversity?', 0.48, 0.005, r`$1-(0.49+0.01+0.01+0.01) = 0.48$, well below the 0.75 of an even community with the same richness.`, 'Simpson’s index'),
      nq('application', 'With z = 0.25, by what factor does species number rise when area increases tenfold?', 1.778, 0.005, r`$10^{0.25} = 1.778$.`, 'Species–area relationship'),
      nq('application', 'With z = 0.25, what percentage of species is expected to remain after 90 % of a habitat is destroyed?', 56.23, 0.1, r`$0.1^{0.25} = 0.5623$, so 56.2 % remain and about 44 % are lost.`, 'Species richness'),
      mc('concept', 'Two communities have the same richness but different Simpson indices. What differs?', [
        ['Evenness: one has abundance concentrated in fewer species', 'Correct — richness and evenness are the two components of diversity.'],
        ['The number of individuals sampled', 'That would change richness too.'],
        ['The identity of the species', 'Identity does not enter either index.'],
        ['Nothing real; the indices disagree arbitrarily', 'They are measuring a genuine difference.'],
      ], 'Ask what the index uses that a species count does not.', 'Evenness'),
      mc('transfer', 'Two sites are compared and the one with more individuals counted has more species. What should be done?', [
        ['Rarefy to a common sample size before comparing, since richness rises with effort indefinitely', 'Correct — otherwise the comparison measures effort.'],
        ['Report the raw difference as a diversity difference', 'That confounds effort with diversity.'],
        ['Use Shannon instead, which is unaffected by effort', 'It is less sensitive, not immune.'],
        ['Count only the common species', 'Discarding data does not standardise effort.'],
      ], 'Ask what else differed between the two counts.', 'Species richness'),
      mc('interpretation', 'A region’s local species counts are unchanged over fifty years, but the same species now occur everywhere in it. What has happened?', [
        ['Homogenisation: regional diversity has fallen while local richness has not', 'Correct — a single scale of measurement can miss the whole change.'],
        ['Nothing has changed', 'Composition has changed even though counts have not.'],
        ['Diversity has increased', 'Replacing distinct communities with one reduces it regionally.'],
        ['The species–area curve has steepened', 'The observation is about composition, not area.'],
      ], 'Ask at which spatial scale the count was made.', 'Species–area relationship'),
    ],
  },
  {
    id: 'eco-u4-4-2',
    title: 'Succession, Food Webs and Keystone Species',
    core: r`**Communities assemble in a sequence, and the sequence has rules.** **Primary succession** starts from bare substrate with no soil — a lava flow, a retreating glacier — and begins with organisms that can fix nitrogen and tolerate the absence of everything else; soil accumulates at something like a millimetre per fifty years, so 5000 years builds about 100 mm. **Secondary succession** follows a disturbance that leaves the soil behind, such as a fire or an abandoned field, and runs far faster because the slowest step has already been done.

**Succession is not a march to a fixed endpoint.** The early view, of a deterministic progression to a stable climax community, has been replaced by one in which the trajectory depends on what arrives first, what the disturbance left, and the weather of the first few years. Facilitation, tolerance and inhibition all occur: early species sometimes prepare the ground for later ones, sometimes merely precede them, and sometimes actively exclude them for decades.

**A food web is a graph, and graphs have statistics.** **Connectance** is the realised fraction of possible feeding links, $C = L/S^2$. A web of 10 species with 25 links has $C = 0.25$ against a maximum of 100 possible directed links. Connectance tends to fall as webs get larger, so links per species stays roughly constant — a regularity that constrains any theory of how webs are assembled, and one that is sensitive to how finely the species are resolved.

**One species can hold the structure up.** A **keystone species** has an effect out of all proportion to its abundance. Paine's starfish removal is the defining experiment: taking out a predator at low density let a mussel monopolise the rock, and richness fell from 15 species to 8 — a loss of 46.7 % caused by removing something that was never common. The general mechanism is that the keystone suppresses a dominant competitor, so its loss releases that competitor to exclude everything else.

**Trophic cascades are the same logic along a chain.** Remove a top predator and herbivores increase, so plants decrease; add it back and the plants recover. The effect is strongest in simple, aquatic, well-connected systems and weaker in diverse terrestrial ones where many species can substitute for each other. That variation is informative: the strength of a cascade measures how much of the web's flow passes through a single path, and it is the quantitative version of asking how much redundancy a community has.`,
    terms: [
      ['Primary succession', 'Community development from bare substrate with no soil, limited by soil formation.'],
      ['Secondary succession', 'Development after a disturbance that leaves soil, which proceeds far faster.'],
      ['Food web', 'The network of feeding links among species in a community.'],
      ['Connectance', 'The realised fraction of possible feeding links, L/S².'],
      ['Keystone species', 'A species whose effect on community structure far exceeds its abundance.'],
    ],
    math: [
      [r`C=\frac{L}{S^2}`, 'Connectance from links and species number.'],
      [r`L=CS^2`, 'The links a stated connectance implies.'],
    ],
    example: {
      title: 'A web of ten',
      q: 'A food web has 10 species and 25 feeding links. What is its connectance?',
      a: r`$C = 25/10^2 = 0.25$: a quarter of the 100 possible directed links are realised, which is high for a web of this size.`,
    },
    pitfall: ['“A keystone species is an abundant or important one.”', 'It is specifically a species whose effect is disproportionate to its abundance — that is the whole content of the term. A dominant species with a large effect is simply dominant. Paine’s starfish mattered because it was rare and still structured the whole community, and calling every charismatic species a keystone empties the word of the only thing it measured.'],
    extension: ['Why connectance falls as webs get larger', 'If every species fed on a constant fraction of the others, links would rise as S² and connectance would be constant. What is observed instead is that links rise roughly as S to a power nearer 1.5, so connectance falls — species in a large web do not have proportionately more prey. The constraint is partly biological, since a consumer can only specialise so broadly, and partly an artefact of resolution: large webs are usually built by aggregating rare species into groups, which removes links. Separating the two takes webs resolved at a constant taxonomic level, which are rare.'],
    checks: [
      { p: 'A food web has 10 species and 25 feeding links. What is its connectance, L/S²?', hint: 'Divide links by the square of the species number.', num: 0.25, tol: 0.005, why: '25/100 = 0.25 of the possible directed links.' },
      { p: 'How many directed feeding links are possible in principle among those 10 species?', hint: 'Every species on every species.', num: 100, tol: 0.5, why: '10² = 100 possible links, which is what connectance is measured against.' },
    ],
    qs: [
      nq('application', 'A food web has 20 species and a connectance of 0.1. How many feeding links does it contain?', 40, 0.5, r`$L = CS^2 = 0.1\times400 = 40$ links.`, 'Connectance'),
      nq('application', 'Soil accumulates on bare rock at 1 mm per 50 years. How many mm have formed after 5000 years?', 100, 1, r`$5000/50 = 100$ mm, about 10 cm — which is why primary succession is measured in millennia.`, 'Primary succession'),
      nq('application', 'Removing a predator drops a community from 15 species to 8. By what percentage has richness fallen?', 46.67, 0.2, r`$7/15 = 0.4667$, a 46.7 % loss.`, 'Keystone species'),
      mc('concept', 'Why does secondary succession proceed faster than primary succession?', [
        ['The soil is already there, so the slowest step has been done', 'Correct — soil formation is what sets the pace of primary succession.'],
        ['The climate is milder after a disturbance', 'Disturbance does not change the climate.'],
        ['More species are available to colonise', 'The species pool is the same region’s pool.'],
        ['Secondary succession has no competition', 'Competition is present throughout both.'],
      ], 'Ask what primary succession has to build first.', 'Secondary succession'),
      mc('transfer', 'Removing a rare predator causes a mussel to monopolise a shore and richness to halve. What has been demonstrated?', [
        ['A keystone effect: the predator suppressed a dominant competitor despite its own low abundance', 'Correct — this is the defining experiment.'],
        ['That the predator was the most abundant species', 'It was rare, which is the point.'],
        ['That mussels are a keystone species', 'The mussel is the dominant competitor, not the keystone.'],
        ['That the community had no structure', 'It had structure, which the removal revealed.'],
      ], 'Compare the species’ abundance with the size of its effect.', 'Keystone species'),
      mc('interpretation', 'A trophic cascade is strong in a lake and weak in a diverse forest. What does the contrast measure?', [
        ['How much of the web’s flow runs through a single path, which is a measure of redundancy', 'Correct — substitutable species damp a cascade.'],
        ['That forests have no predators', 'They do; their effects are more diffuse.'],
        ['That lakes are more productive', 'Productivity is not what the contrast isolates.'],
        ['That the forest study was underpowered', 'The pattern is consistent across many such comparisons.'],
      ], 'Ask what a diverse web can substitute.', 'Food web'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'eco-u5-5-1',
    title: 'Primary Production and Trophic Efficiency',
    core: r`**Everything an ecosystem does is paid for at the bottom.** **Gross primary production** is the total carbon fixed by photosynthesis; **respiration** by the plants themselves consumes much of it; what is left is **net primary production**, the carbon available to everything else:

$$\text{NPP} = \text{GPP} - R$$

A forest fixing 2000 g C m⁻² y⁻¹ and respiring 1200 leaves an NPP of 800 g C m⁻² y⁻¹. Over a square kilometre, an NPP of 500 g C m⁻² y⁻¹ is 500 tonnes of carbon a year — the figure that decides how much of anything else the place can support.

**Production is not biomass.** **Standing crop** is the carbon present now; production is the carbon added per unit time. A forest has an enormous standing crop and a modest production relative to it; a phytoplankton community has a trivial standing crop and an enormous production, because it turns over in days. Dividing one by the other gives a turnover time, and confusing the two is the commonest error in reading ecosystem figures.

**Only a tenth moves up, and the rest is spent or refused.** **Trophic efficiency** is the fraction of one level's production that becomes production at the next, and it averages roughly 10 %, with a real range from under 1 % to over 20 %. Of the 800 g C m⁻² y⁻¹ above, herbivores capture about 80. Three transfers from an NPP of 10 000 leaves $10\,000\times0.1^3 = 10$. The losses are not waste: most of the energy consumed is respired to do the work of being alive, some is never eaten, and some is indigestible.

**That single number explains the shape of ecosystems.** Food chains are short — rarely more than four or five levels — because there is nothing left to support a fifth or sixth. Top predators are rare and need enormous ranges. Eating at a lower trophic level feeds an order of magnitude more people from the same land. None of these is a separate fact; they are all the 10 % figure seen from different directions.

**Efficiency varies in ways that matter.** Ectotherms convert food into tissue several times more efficiently than endotherms, which spend most of their intake on heat; aquatic herbivores eat a far larger fraction of the available production than terrestrial ones, because phytoplankton has no wood in it. So aquatic chains are typically longer than terrestrial ones, and a measured efficiency of 8 % from 120 and 1500 g C m⁻² y⁻¹ is a property of that system rather than a universal constant.`,
    terms: [
      ['Gross primary production', 'Total carbon fixed by photosynthesis per unit area and time.'],
      ['Net primary production', 'GPP minus plant respiration: the carbon available to everything else.'],
      ['Respiration', 'Carbon returned to the atmosphere by metabolism, which claims most of GPP.'],
      ['Trophic efficiency', 'The fraction of one trophic level’s production that becomes production at the next.'],
      ['Standing crop', 'The biomass present at a moment, which is not the same as production per unit time.'],
    ],
    math: [
      [r`\text{NPP}=\text{GPP}-R`, 'Net production from gross production and respiration.'],
      [r`P_n=P_1\varepsilon^{\,n-1}`, 'Production at the nth level under a constant trophic efficiency ε.'],
    ],
    example: {
      title: 'Three transfers from ten thousand',
      q: 'An ecosystem has an NPP of 10 000 g C m⁻² y⁻¹ and a trophic efficiency of 10 %. What production reaches the fourth trophic level?',
      a: r`$10\,000\times0.1^3 = 10$ g C m⁻² y⁻¹. Three transfers have removed 99.9 % of it, which is why there is rarely a fifth level.`,
    },
    pitfall: ['“A forest is more productive than a phytoplankton community, because it holds so much more carbon.”', 'It holds more standing crop; open-ocean phytoplankton can match or exceed forest production per unit area while holding a thousandth of the biomass, because it turns over in days rather than centuries. Standing crop divided by production is a time, and that time is what differs between the two systems.'],
    extension: ['Where the other 90 % goes', 'Of the production at one level, a part is never eaten — wood, roots, defended tissue, organisms that die of something else — and goes to decomposers. Of what is eaten, a part passes through undigested. Of what is assimilated, most is respired to fuel movement, maintenance and, in endotherms, heat. Only what remains is built into new tissue and so becomes production available to the next level. Each of those three fractions is measurable, and the roughly 10 % overall figure is their product rather than a law.'],
    checks: [
      { p: 'A forest fixes 2000 g C m⁻² y⁻¹ and respires 1200. What is its net primary production, in g C m⁻² y⁻¹?', hint: 'Subtract respiration from gross production.', num: 800, tol: 2, why: '2000 − 1200 = 800 g C m⁻² y⁻¹ available to everything else.' },
      { p: 'At a trophic efficiency of 10 %, how much of that production, in g C m⁻² y⁻¹, becomes herbivore production?', hint: 'A tenth passes up.', num: 80, tol: 1, why: '0.10 × 800 = 80 g C m⁻² y⁻¹.' },
    ],
    qs: [
      nq('application', 'An ecosystem has an NPP of 10 000 g C m⁻² y⁻¹ and a trophic efficiency of 10 %. What production, in the same units, reaches the fourth trophic level?', 10, 0.2, r`$10\,000\times0.1^3 = 10$ g C m⁻² y⁻¹.`, 'Trophic efficiency'),
      nq('application', 'Herbivores produce 120 g C m⁻² y⁻¹ where plants produced 1500. What is the trophic efficiency, as a percentage?', 8, 0.1, r`$120/1500 = 0.08$, so 8 %.`, 'Net primary production'),
      nq('application', 'A grassland has an NPP of 500 g C m⁻² y⁻¹. How many tonnes of carbon does a square kilometre fix, net, each year?', 500, 2, r`$500\ \text{g m}^{-2}\times10^6\ \text{m}^2 = 5\times10^8$ g = 500 tonnes.`, 'Gross primary production'),
      mc('concept', 'Why is net primary production, rather than gross, the quantity that matters to consumers?', [
        ['Plant respiration has already spent the rest, so only NPP is available to anything else', 'Correct — GPP is fixed carbon, not available carbon.'],
        ['Gross production cannot be measured', 'It can, by gas exchange.'],
        ['NPP includes consumer production', 'It does not; that comes out of NPP.'],
        ['They are the same quantity in practice', 'Respiration commonly claims half or more of GPP.'],
      ], 'Ask who has already spent part of it.', 'Net primary production'),
      mc('transfer', 'Aquatic food chains are typically longer than terrestrial ones. What is the best explanation?', [
        ['Aquatic herbivores consume a far larger fraction of production, and ectotherm transfers are more efficient, so more energy survives each step', 'Correct — efficiency, not productivity, sets chain length.'],
        ['Oceans are larger', 'Area does not add trophic levels.'],
        ['Aquatic producers fix more carbon per unit area', 'Often comparable; the difference is what happens to it.'],
        ['Aquatic predators are bigger', 'Body size does not create another level.'],
      ], 'Ask what fraction of production is eaten, and what the eaters do with it.', 'Trophic efficiency'),
      mc('interpretation', 'A phytoplankton community has a tiny standing crop and a production equal to a forest’s. What follows?', [
        ['Its turnover time is very short: standing crop divided by production is days rather than centuries', 'Correct — the two systems differ in time, not in output.'],
        ['The measurement must be wrong', 'It is a standard and repeated result.'],
        ['The forest is less productive than it appears', 'Both are as measured.'],
        ['Standing crop and production are the same thing', 'This case is precisely why they are not.'],
      ], 'Divide one quantity by the other and read the units.', 'Standing crop'),
    ],
  },
  {
    id: 'eco-u5-5-2',
    title: 'Food Chains, Pyramids and Biomagnification',
    core: r`**A pyramid of energy cannot be inverted, and a pyramid of biomass can.** Since each **trophic level** passes on roughly a tenth of its production, energy always narrows upwards: 2000 kJ at the producers leaves 200 at the herbivores and 20 at the next level. A **biomass pyramid** can stand on its head, though. In open water, phytoplankton at 4 g m⁻² support zooplankton at 20 g m⁻² — five times as much consumer biomass as producer biomass — because the producers turn over every couple of days while the consumers persist for weeks. An **inverted pyramid** is therefore evidence about turnover, not a violation of thermodynamics.

**Turnover ties the two together.** Standing crop divided by production is a turnover time: 4 g m⁻² produced at 2 g m⁻² per day turns over in 2 days. Any apparently impossible biomass arrangement resolves once the turnover times are written down, and the lesson generalises — a stock tells you nothing about a flow until you know the residence time.

**Some substances travel up the chain instead of being spent.** **Bioaccumulation** is the build-up of a substance within an individual over its life, when intake exceeds excretion. **Biomagnification** is the increase in concentration from one trophic level to the next, and it happens to substances that are fat-soluble, poorly excreted and chemically stable. With a magnification factor of 10 per level, three transfers multiply a concentration a thousandfold: 0.01 parts per million in water becomes 10 ppm in a top predator.

**The mechanism is just the 10 % rule running in reverse.** A predator eats roughly ten times its own mass of prey over the period in which it builds that mass. The energy is respired away; a persistent fat-soluble contaminant is not, so it stays in a body ten times smaller. Everything about biomagnification follows from that asymmetry, which is why it affects DDT, PCBs and methylmercury and not salt, water or glucose.

**It is why top predators are the sentinels.** Concentrations that are undetectable in water become measurable in fish and dangerous in the birds and mammals that eat them, so monitoring long-lived predators detects contamination earlier and more reliably than sampling the medium. The same arithmetic explains why advice about consuming long-lived predatory fish exists at all — and like everything else here, it is a population-level description of chemistry and food chains, not advice for any individual.`,
    terms: [
      ['Trophic level', 'A feeding position in a chain, each passing on roughly a tenth of its production.'],
      ['Biomass pyramid', 'Standing crop plotted by trophic level, which can be inverted where turnover is fast.'],
      ['Inverted pyramid', 'More consumer biomass than producer biomass, possible only with rapid producer turnover.'],
      ['Bioaccumulation', 'Build-up of a substance within an individual when intake exceeds excretion.'],
      ['Biomagnification', 'Rising concentration from one trophic level to the next, for stable fat-soluble substances.'],
    ],
    math: [
      [r`\text{BMF}_{\text{total}}=\text{BMF}^{\,n}`, 'Magnification across n transfers.'],
      [r`\tau=\frac{\text{standing crop}}{\text{production}}`, 'Turnover time, which is what makes an inverted pyramid possible.'],
    ],
    example: {
      title: 'A thousandfold, in three steps',
      q: 'A contaminant magnifies tenfold at each transfer and the water holds 0.01 ppm. What does a predator three levels up carry?',
      a: r`$10^3 = 1000$-fold magnification, so $0.01\times1000 = 10$ ppm — a concentration that is unmeasurable in the water and dangerous in the bird.`,
    },
    pitfall: ['“An inverted biomass pyramid breaks the laws of thermodynamics.”', 'It breaks nothing: biomass is a stock and energy flow is a rate. Producers with a two-day turnover can supply consumers that persist for weeks while holding a fifth of their biomass at any instant. An inverted *energy* pyramid really would be impossible, and none has ever been observed.'],
    extension: ['Why some substances magnify and others do not', 'Three properties are needed. The substance must be lipophilic, so it partitions into fat rather than being flushed with water; it must resist metabolic breakdown, so it persists over the predator’s lifetime; and it must be poorly excreted, so the body cannot clear it. DDT, PCBs and methylmercury have all three. Water-soluble substances fail the first test and are excreted; readily metabolised ones fail the second. This is also why magnification factors are not constants — they depend on the predator’s physiology as much as on the chemical.'],
    checks: [
      { p: 'A contaminant is magnified tenfold at each of three trophic transfers. By what total factor does its concentration rise?', hint: 'Multiply the factors.', num: 1000, tol: 2, why: '10³ = 1000-fold from the base of the chain to the predator.' },
      { p: 'Water holds 0.01 ppm of that contaminant. What concentration, in ppm, does the top predator carry?', hint: 'Apply the total factor.', num: 10, tol: 0.1, why: '0.01 × 1000 = 10 ppm.' },
    ],
    qs: [
      nq('application', 'Producers hold 2000 kJ m⁻² y⁻¹ and each transfer passes on 10 %. How many kJ m⁻² y⁻¹ reach the third trophic level?', 20, 0.2, r`$2000\times0.1^2 = 20$ kJ m⁻² y⁻¹.`, 'Trophic level'),
      nq('application', 'Phytoplankton stand at 4 g m⁻² and zooplankton at 20 g m⁻². What is the ratio of consumer to producer biomass?', 5, 0.05, r`$20/4 = 5$: an inverted pyramid, made possible by rapid producer turnover.`, 'Inverted pyramid'),
      nq('application', 'Those phytoplankton produce 2 g m⁻² per day at a standing crop of 4 g m⁻². What is their turnover time, in days?', 2, 0.05, r`$4/2 = 2$ days.`, 'Biomass pyramid'),
      mc('concept', 'Why can a biomass pyramid be inverted while an energy pyramid cannot?', [
        ['Biomass is a stock and energy flow is a rate, and fast turnover lets a small stock supply a large flow', 'Correct — the two are related by turnover time.'],
        ['Because biomass is measured less accurately', 'Measurement error is not involved.'],
        ['Because consumers fix some energy themselves', 'Consumers fix none.'],
        ['Because energy pyramids ignore respiration', 'They account for it, which is why they narrow.'],
      ], 'Ask which quantity has time in its units.', 'Biomass pyramid'),
      mc('transfer', 'Two contaminants enter a lake at the same concentration; one is found at high levels in eagles and the other is not. What distinguishes them?', [
        ['The first is fat-soluble, persistent and poorly excreted, so it magnifies up the chain', 'Correct — all three properties are needed.'],
        ['The first is more toxic', 'Toxicity does not cause magnification.'],
        ['The second was present at lower concentration', 'They are stated to be equal.'],
        ['Eagles eat more of the first one directly', 'They eat fish, not the contaminant.'],
      ], 'Ask what has to be true of a molecule for it to stay in a body.', 'Biomagnification'),
      mc('interpretation', 'A contaminant is undetectable in lake water but high in fish-eating birds. What is the best use of that observation?', [
        ['Monitor long-lived predators, since magnification makes them a far more sensitive detector than the water', 'Correct — this is why sentinel species are used.'],
        ['Conclude the lake is uncontaminated', 'The birds show otherwise.'],
        ['Conclude the birds were contaminated elsewhere', 'Possible but unnecessary; the chain explains it.'],
        ['Sample the water more often', 'More samples of an undetectable concentration will not help.'],
      ], 'Ask where the signal is strongest.', 'Bioaccumulation'),
    ],
  },
];
