import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Microbiology Units 5–7: viruses and how they are counted, pathogenicity,
 * epidemiology and antimicrobial resistance, and microbial ecology.
 */
export const microB: NoteSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'micro-u5-5-1',
    title: 'Viruses and the Viral Life Cycle',
    core: r`**A genome in a box.** A virus is a nucleic acid genome inside a protein **capsid**, sometimes wrapped in a membrane envelope taken from the last host. It has no metabolism and no ribosomes, so outside a cell it does nothing at all. Capsids are built from repeated subunits because the genome is too small to encode a large unique shell: an icosahedral capsid of triangulation number $T$ holds $60T$ subunits, so $T=7$ means 420.

**Packed tight.** A 50 kb double-stranded DNA genome is $50\,000\times0.34\ \text{nm}=17\ \mu$m of DNA, and it has to fit a capsid 60 nm across: a compaction of $17\,000/60\approx283$ in linear terms. Phage genomes are pumped in against this pressure by an ATP-driven motor, one of the strongest known.

**Two fates.** In the **lytic cycle** the virus attaches, injects, replicates, assembles and bursts the cell. With a 30-minute cycle and a burst size of 200, one phage becomes $200^{3}=8$ million in 90 minutes. In **lysogeny** the genome instead integrates as a **prophage** and is copied with the host chromosome, doing nothing until a signal, often DNA damage, induces it. The choice depends on how well fed the host is and on how many phage arrive at once: a starving cell is a poor factory, so lysogeny waits.

**Why lysogeny matters beyond phage.** A prophage carries its own genes into the host, and several of the most dangerous bacterial toxins are encoded by prophages rather than by the bacterium. The host is dangerous because it is infected.`,
    terms: [
      ['Capsid', 'The protein shell enclosing a viral genome, built from repeated subunits.'],
      ['Lytic cycle', 'Replication ending in the bursting of the host cell.'],
      ['Lysogeny', 'Integration of the viral genome into the host, replicated with it.'],
      ['Prophage', 'A viral genome integrated in a bacterial chromosome.'],
      ['Icosahedral symmetry', 'The capsid geometry holding 60T subunits for triangulation number T.'],
    ],
    math: [
      [r`N=60T`, 'Subunits in an icosahedral capsid.'],
      [r`P=b^{n}`, 'Phage after n lytic cycles at burst size b.'],
    ],
    example: {
      title: 'Seventeen micrometres',
      q: 'How long is a 50 kb double-stranded DNA genome?',
      a: r`$50\,000\times0.34\ \text{nm}=17\ \mu$m.`,
    },
    pitfall: ['“A virus is a very small cell.”', 'It has no metabolism, no ribosomes and no ability to make ATP; outside a host it is inert.'],
    extension: ['Why capsids are symmetric', 'With a small genome the cheapest shell is many copies of one protein, and the only closed shells that can be built that way are helices and icosahedra.'],
    checks: [
      { p: 'How long is a 50 kb double-stranded DNA genome at 0.34 nm per base pair, in μm?', hint: 'Multiply and convert.', num: 17, tol: 0.05, why: '50 000 × 0.34 nm = 17 μm.' },
      { p: 'By what factor must it be compacted in linear terms to fit a 60 nm capsid? One decimal.', hint: 'Divide the lengths.', num: 283.3, tol: 0.5, why: '17 000/60 = 283.3.' },
    ],
    qs: [
      nq('application', 'How many protein subunits does an icosahedral capsid with T = 7 hold?', 420, 1, r`$60\times7=420$.`, 'Icosahedral symmetry'),
      nq('application', 'A 30-minute lytic cycle with a burst size of 200. How many free phage after 90 minutes from one, in millions?', 8, 0.05, r`$200^{3}=8\times10^{6}$.`, 'Lytic cycle'),
      nq('application', 'What is the volume of a 60 nm spherical capsid, in units of 10⁵ nm³? Two decimals.', 1.13, 0.01, r`$\tfrac43\pi(30)^3=1.13\times10^{5}$ nm³.`, 'Capsid'),
      mc('concept', 'Why is a capsid built from many copies of a few proteins?', [
        ['A small genome cannot encode a large unique shell, so repetition is the only option', 'Correct.'],
        ['Repeated subunits are stronger', 'Strength is not the constraint.'],
        ['It allows the virus to metabolise', 'Viruses do not metabolise.'],
        ['The host demands it', 'The host plays no part in the geometry.'],
      ], 'Genetic economy forces the symmetry.', 'Capsid'),
      mc('transfer', 'A phage infects a starved culture and mostly lysogenises rather than lysing. Why?', [
        ['A starved cell is a poor factory, so waiting integrated is the better strategy', 'Correct.'],
        ['Starved cells resist infection', 'They are infected either way.'],
        ['The capsid cannot assemble in the cold', 'Temperature is not the variable here.'],
        ['Lysogeny is faster', 'It produces no progeny at all until induction.'],
      ], 'The decision tracks host condition.', 'Lysogeny'),
      mc('interpretation', 'A bacterial toxin gene is found only in strains carrying a particular prophage. What follows?', [
        ['The toxin is phage-encoded, so the strain is dangerous because it is infected', 'Correct.'],
        ['The toxin gene causes the prophage to integrate', 'The causation runs the other way.'],
        ['The prophage is harmless', 'It carries the toxin.'],
        ['The strain is not really pathogenic', 'It is, by virtue of the prophage.'],
      ], 'Lysogenic conversion adds genes to the host.', 'Prophage'),
    ],
  },
  {
    id: 'micro-u5-5-2',
    title: 'Counting Viruses',
    core: r`**Plaques are countable.** Spread a dilution of phage on a lawn of host cells and each infectious particle clears a hole: a **plaque-forming unit**. From 0.1 mL of a $10^{-5}$ dilution giving 72 plaques, the **titre** is $72/0.1\times10^{5}=7.2\times10^{7}$ PFU/mL. The method counts infectious particles only; electron microscopy usually finds many more particles than plaques, and the ratio of the two is a property of the preparation.

**Multiplicity of infection.** The **multiplicity of infection** is phage per cell: $10^{8}$ PFU added to $2\times10^{8}$ cells is an MOI of 0.5. Because the particles distribute at random, the number infecting a given cell is Poisson, so the uninfected fraction is $e^{-\text{MOI}}=e^{-0.5}=60.7\,\%$. To infect 99 % of cells needs $\text{MOI}=-\ln 0.01=4.61$: far more than one per cell, because randomness leaves some cells empty however many are added.

**Burst size from one step.** In the one-step growth experiment, cells are infected at low MOI, unadsorbed phage is washed away, and the titre is followed. It is flat through the latent period, while phage assemble inside, then rises in a step to a plateau. The **burst size** is the plateau divided by the number of infected cells: $10^{8}/5\times10^{5}=200$ per cell. The whole curve is the viral life cycle made visible on one plot.

**Why the numbers are noisy.** Plaque counts are Poisson, so a plate of 72 carries a standard deviation of $\sqrt{72}=8.5$, about 12 %. Counting a plate with 300 instead would halve that relative error, which is why dilutions are chosen to land in the countable range rather than wherever is convenient.`,
    terms: [
      ['Plaque-forming unit', 'One infectious particle, counted as a clearing on a host lawn.'],
      ['Titre', 'The concentration of infectious particles, usually PFU per mL.'],
      ['Multiplicity of infection', 'Infectious particles added per host cell.'],
      ['Burst size', 'The number of new particles released per infected cell.'],
      ['One-step growth curve', 'The experiment resolving latent period and burst size.'],
    ],
    math: [
      [r`\text{titre}=\frac{\text{plaques}}{V\times d}`, 'Titre from plaques, volume and dilution.'],
      [r`P(0)=e^{-\text{MOI}}`, 'Uninfected fraction at a given multiplicity.'],
    ],
    example: {
      title: 'Seventy-two plaques',
      q: '0.1 mL of a 10⁻⁵ dilution gives 72 plaques. What is the titre?',
      a: r`$72/0.1\times10^{5}=7.2\times10^{7}$ PFU/mL.`,
    },
    pitfall: ['“An MOI of 1 infects every cell.”', 'At MOI 1 about 37 % of cells are left untouched, because the particles land at random.'],
    extension: ['Particle-to-PFU ratio', 'Many particles are defective or fail to adsorb, so the ratio of physical particles to plaques can be a hundred to one; it is a property of the preparation, not of the virus.'],
    checks: [
      { p: '0.1 mL of a 10⁻⁵ dilution gives 72 plaques. What is the titre, in units of 10⁷ PFU/mL? Two decimals.', hint: 'Divide by volume, multiply by the dilution.', num: 7.2, tol: 0.01, why: '72/0.1 × 10⁵ = 7.2 × 10⁷.' },
      { p: '10⁸ PFU are added to 2 × 10⁸ cells. What is the multiplicity of infection? Two decimals.', hint: 'Phage per cell.', num: 0.5, tol: 0.01, why: '10⁸/2 × 10⁸ = 0.5.' },
    ],
    qs: [
      nq('application', 'At an MOI of 0.5, what percentage of cells escape infection? Two decimals.', 60.65, 0.05, r`$e^{-0.5}=0.6065$.`, 'Multiplicity of infection'),
      nq('application', 'A one-step experiment infects 5 × 10⁵ cells and reaches 10⁸ phage. What is the burst size?', 200, 1, r`$10^{8}/5\times10^{5}=200$.`, 'Burst size'),
      nq('application', 'What multiplicity of infection leaves only 1 % of cells uninfected? Two decimals.', 4.61, 0.01, r`$-\ln 0.01=4.61$.`, 'Multiplicity of infection'),
      mc('concept', 'Why does a plaque assay count fewer particles than electron microscopy?', [
        ['Only infectious particles make a plaque; defective ones do not', 'Correct.'],
        ['The microscope double-counts', 'Not the usual explanation.'],
        ['Plaques merge', 'Only at very high counts, which is why dilutions are used.'],
        ['The host lawn eats the phage', 'Not a mechanism.'],
      ], 'A PFU is an infectivity unit, not a particle count.', 'Plaque-forming unit'),
      mc('transfer', 'A one-step curve is flat for 20 minutes and then rises to a plateau. What is the flat part?', [
        ['The latent period, while phage are assembling inside unburst cells', 'Correct.'],
        ['A failed experiment', 'This is the expected shape.'],
        ['The lag phase of the bacteria', 'The bacteria are not the thing being counted.'],
        ['Adsorption of the phage', 'Adsorption happens before the wash.'],
      ], 'Nothing is released until the first cells lyse.', 'One-step growth curve'),
      mc('interpretation', 'Why are dilutions chosen to give 30 to 300 plaques per plate?', [
        ['Counting error is Poisson, so too few plaques is imprecise and too many merge', 'Correct.'],
        ['Plates cannot hold more than 300 plaques', 'They can, but they merge.'],
        ['It is an arbitrary convention', 'It follows from Poisson error.'],
        ['The agar dries out otherwise', 'Unrelated.'],
      ], 'Relative error is 1/√n, and crowding biases high counts down.', 'Titre'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'micro-u6-6-1',
    title: 'Pathogenicity and Virulence',
    core: r`**Two different words.** **Pathogenicity** is whether an organism can cause disease at all; **virulence** is how readily it does so. Virulence is measured as a dose: the **ID50** is the number of organisms that infect half of those exposed. An organism with an ID50 of 100 is a thousand times more virulent than one at $10^{5}$, by this measure, whatever the severity of the illness each causes.

**The one-hit model.** If each organism acts independently with a small probability $r$ of establishing an infection, the chance that a dose $d$ succeeds is $1-e^{-rd}$. Setting that to a half at the ID50 gives $r=\ln 2/\text{ID50}$. For an ID50 of 1000, $r=6.93\times10^{-4}$, so a dose of 10 organisms still infects $1-e^{-0.00693}=0.69\,\%$ of those exposed, and the dose for 90 % is $\ln 10/r=3.3\times10^{3}$. There is no threshold below which the risk is exactly zero, which is the point of the model.

**Virulence factors.** What a pathogen does once inside is the work of **virulence factors**: adhesins to attach, capsules and surface proteins to avoid being eaten, enzymes to spread through tissue, and toxins. An **exotoxin** is a secreted protein, often extraordinarily potent, and is frequently encoded on a plasmid or a prophage rather than on the chromosome. Endotoxin, the lipid A of the Gram-negative outer membrane, is part of the cell itself and acts by provoking the host's own inflammatory response.

**Growth is part of virulence.** An inoculum of $10^{5}$ doubling every 30 minutes reaches $10^{9}$ in $\log_2(10^{4})\times0.5=6.64$ hours. How fast a pathogen grows in the host sets how long the immune system has, which is why generation time in vivo is as much a virulence factor as any toxin.

This is microbiology rather than clinical medicine: the aim is to put numbers on infection. Nothing here is advice about any individual's illness, which is a matter for a clinician.`,
    terms: [
      ['Pathogenicity', 'The ability of an organism to cause disease.'],
      ['Virulence', 'The degree of pathogenicity, measured as the dose needed.'],
      ['ID50', 'The dose that infects half of those exposed.'],
      ['Virulence factor', 'A trait, such as an adhesin, capsule, enzyme or toxin, that aids infection.'],
      ['Exotoxin', 'A secreted protein toxin, often encoded on a plasmid or prophage.'],
    ],
    math: [
      [r`P=1-e^{-rd}`, 'One-hit model of infection at dose d.'],
      [r`r=\frac{\ln 2}{\text{ID50}}`, 'Per-organism probability from the ID50.'],
    ],
    example: {
      title: 'No safe dose',
      q: 'With an ID50 of 1000, what does a dose of 10 organisms do?',
      a: r`$1-e^{-10\ln2/1000}=0.69\,\%$ of those exposed.`,
    },
    pitfall: ['“Below the infectious dose nothing happens.”', 'The ID50 is a median, not a threshold: small doses carry small, non-zero risks.'],
    extension: ['Why ID50 varies with route', 'The same organism can differ by orders of magnitude between ingestion and inhalation, because the barrier it must cross differs; an ID50 without a route is meaningless.'],
    checks: [
      { p: 'With an ID50 of 1000 under the one-hit model, what percentage of those exposed to 10 organisms become infected? Two decimals.', hint: 'r = ln2/ID50.', num: 0.69, tol: 0.01, why: '1 − e^(−0.00693) = 0.0069.' },
      { p: 'What dose infects 90 % of those exposed, in thousands? Two decimals.', hint: 'ln10/r.', num: 3.32, tol: 0.01, why: 'ln10/6.93 × 10⁻⁴ = 3322.' },
    ],
    qs: [
      nq('application', 'How many times more virulent is an organism with an ID50 of 100 than one at 10⁵?', 1000, 1, r`$10^{5}/100=1000$.`, 'ID50'),
      nq('application', 'A toxin has an LD50 of 1 ng per kg. What is the lethal dose for a 70 kg person, in ng?', 70, 0.5, r`$1\times70=70$ ng.`, 'Exotoxin'),
      nq('application', 'An inoculum of 10⁵ doubles every 30 minutes. How many hours to reach 10⁹? Two decimals.', 6.64, 0.02, r`$\log_2(10^{4})\times0.5=6.64$ h.`, 'Virulence'),
      mc('concept', 'What does the one-hit model assume?', [
        ['Each organism acts independently with the same small chance of starting an infection', 'Correct.'],
        ['A fixed number must arrive together', 'That is a threshold model, not this one.'],
        ['The host has no immune system', 'The host response is folded into r.'],
        ['Organisms must grow before infecting', 'Growth comes after establishment.'],
      ], 'Independence is what makes the probability exponential.', 'ID50'),
      mc('transfer', 'A toxin gene is found on a plasmid that can be lost in culture. What does that predict?', [
        ['Strains that lose the plasmid lose that virulence factor', 'Correct.'],
        ['The strain cannot grow without it', 'Plasmid loss is usually survivable.'],
        ['The toxin is an endotoxin', 'Endotoxin is part of the outer membrane.'],
        ['Virulence is unaffected', 'The factor is gone.'],
      ], 'Accessory genetic elements carry accessory traits.', 'Exotoxin'),
      mc('interpretation', 'Two pathogens have the same ID50 but one causes a far more severe illness. What does that show?', [
        ['Virulence measured as a dose and severity of disease are different things', 'Correct.'],
        ['One of the ID50 measurements is wrong', 'Both can be right.'],
        ['Severity determines ID50', 'They are independent.'],
        ['The more severe one must be more pathogenic', 'Pathogenicity is a yes-or-no property.'],
      ], 'An ID50 reports how easily infection starts, not how bad it is.', 'Virulence'),
    ],
  },
  {
    id: 'micro-u6-6-2',
    title: 'Epidemiology and Outbreaks',
    core: r`**Counting cases.** **Incidence** is new cases per population per time, usually per 100 000 per year; **prevalence** is how many have the condition at one moment. A town of 50 000 with 150 new cases in a year has an incidence of $150/50\,000\times100\,000=300$ per 100 000. A short, severe illness has high incidence and low prevalence; a long, mild one has the reverse.

**How fast it spreads.** The **basic reproduction number** $R_0$ is the average number of new cases one case produces in a fully susceptible population. Above one, cases grow; below one, they fall. With $R_0=2.5$ and a serial interval of five days, one case becomes $2.5^{4}=39$ after twenty days. The exponential is why a few days of delay in an outbreak response matters so much.

**Herd immunity.** Transmission stops once each case produces fewer than one new case, which needs a fraction $1-1/R_0$ of the population immune: at $R_0=3$ that is $66.7\,\%$. Imperfect vaccines shift the arithmetic: 70 % coverage with 90 % efficacy leaves 63 % immune, so the effective reproduction number is $3\times(1-0.63)=1.11$, still above one, and the outbreak still grows.

**Severity.** The **case fatality rate** is deaths among diagnosed cases: 12 of 400 is $3\,\%$. It is not the infection fatality rate, because mild and asymptomatic cases are missed, and early in an outbreak that gap can be large enough to make the case fatality rate several times too high.

This is epidemiology as arithmetic rather than as clinical or public-health advice: the numbers here describe how an outbreak behaves, not what any individual should do.`,
    terms: [
      ['Incidence', 'New cases per population per unit time.'],
      ['Prevalence', 'The share of a population with the condition at one moment.'],
      ['Basic reproduction number', 'Average secondary cases from one case in a fully susceptible population.'],
      ['Herd immunity', 'The immune fraction at which each case produces fewer than one new case.'],
      ['Case fatality rate', 'Deaths among diagnosed cases.'],
    ],
    math: [
      [r`p_c=1-\frac{1}{R_0}`, 'Herd immunity threshold.'],
      [r`R_e=R_0(1-p)`, 'Effective reproduction number with an immune fraction p.'],
    ],
    example: {
      title: 'Two in three',
      q: 'What fraction must be immune to stop transmission at R₀ = 3?',
      a: r`$1-1/3=66.7\,\%$.`,
    },
    pitfall: ['“The case fatality rate is the chance of dying if infected.”', 'It is the chance among diagnosed cases; undiagnosed mild infections make the true figure lower.'],
    extension: ['Why R₀ is not a property of the pathogen alone', 'It is the product of contact rate, transmission probability per contact and duration of infectiousness, so the same pathogen has different R₀ in different populations.'],
    checks: [
      { p: 'With R₀ = 3, what percentage of the population must be immune to stop transmission? One decimal.', hint: '1 − 1/R₀.', num: 66.7, tol: 0.1, why: '1 − 1/3 = 0.667.' },
      { p: 'A town of 50 000 has 150 new cases in a year. What is the incidence per 100 000?', hint: 'Scale up.', num: 300, tol: 1, why: '150/50 000 × 100 000 = 300.' },
    ],
    qs: [
      nq('application', 'R₀ = 2.5 with a serial interval of 5 days. How many cases does one case produce after 20 days? Two decimals.', 39.06, 0.05, r`$2.5^{4}=39.06$.`, 'Basic reproduction number'),
      nq('application', 'An outbreak has 400 diagnosed cases and 12 deaths. What is the case fatality rate, in %? Two decimals.', 3, 0.01, r`$12/400=0.03$.`, 'Case fatality rate'),
      nq('application', 'Coverage of 70 % with a vaccine of 90 % efficacy against R₀ = 3. What is the effective reproduction number? Two decimals.', 1.11, 0.01, r`Immune $0.63$, so $3(1-0.63)=1.11$.`, 'Herd immunity'),
      mc('concept', 'Why does transmission stop below R₀ = 1 rather than at zero?', [
        ['Each case producing fewer than one new case makes the chain shrink geometrically', 'Correct.'],
        ['The pathogen dies out physically', 'Transmission, not the organism, is what ends.'],
        ['Everyone has been infected', 'Not required.'],
        ['Immunity becomes complete', 'Only a fraction is needed.'],
      ], 'It is a branching process with a mean below one.', 'Basic reproduction number'),
      mc('transfer', 'A chronic, mild infection shows high prevalence but low incidence. What does that indicate?', [
        ['Few new cases, but cases that last a long time', 'Correct.'],
        ['Many new cases that resolve quickly', 'That is the opposite pattern.'],
        ['A measurement error', 'The pattern is consistent.'],
        ['A high case fatality rate', 'Deaths would lower prevalence.'],
      ], 'Prevalence is roughly incidence times duration.', 'Prevalence'),
      mc('interpretation', 'Early in an outbreak the case fatality rate is 10 % and later it is 1 %. What is the likely explanation?', [
        ['Mild cases were missed early, so the denominator was too small', 'Correct.'],
        ['The pathogen became less dangerous within weeks', 'Possible but far less likely.'],
        ['Treatment cured everyone', 'It would not explain a tenfold change.'],
        ['The first figure was fabricated', 'The gap is expected from ascertainment.'],
      ], 'Ascertainment of mild cases improves as testing widens.', 'Case fatality rate'),
    ],
  },
  {
    id: 'micro-u6-6-3',
    title: 'Antimicrobial Drugs and Resistance',
    core: r`**Selective toxicity.** A useful antimicrobial attacks something the microbe has and the host does not: peptidoglycan synthesis, the 70S ribosome, bacterial DNA gyrase, folate synthesis. That is **selective toxicity**, and it is why antibacterials are plentiful and antifungals and antivirals are scarce: a fungus is a eukaryote and a virus uses the host's own machinery.

**Measuring a drug.** The **minimum inhibitory concentration** is the lowest concentration that stops visible growth, read from a two-fold dilution series. A series starting at 64 μg/mL in which the fifth tube is the first clear gives 64, 32, 16, 8, 4: an MIC of 4 μg/mL. Going from 64 down to 0.5 μg/mL takes $\log_2 128=7$ two-fold steps. A clinical **breakpoint** then classifies that MIC as susceptible or resistant, and the breakpoint is a judgement about achievable concentrations, not a property of the organism.

**Where resistance comes from.** Mutation supplies it at about $10^{-8}$ per division, so an infection of $10^{10}$ bacteria already contains about 100 resistant cells before any drug is given. Combining two drugs works because a cell resistant to both is $10^{-8}\times10^{-8}=10^{-16}$, which does not happen in a population of $10^{10}$. **Antimicrobial resistance** also arrives horizontally, on plasmids, and that route does not obey this arithmetic at all.

**Why resistance persists.** Resistance usually carries a **fitness cost**, so in the absence of the drug the resistant strain is out-competed: at a 5 % per-generation disadvantage a strain falls from 10 % to 1 % of the population in $\ln(0.0909)/\ln(0.95)=46.7$ generations. That is slow enough, and compensatory mutations reduce the cost often enough, that withdrawing a drug does not reliably reverse resistance.

This is microbiology rather than prescribing: the numbers describe how drugs are measured and how resistance spreads, not what should be given to anyone.`,
    terms: [
      ['Minimum inhibitory concentration', 'The lowest drug concentration that prevents visible growth.'],
      ['Antimicrobial resistance', 'The ability of a microbe to grow at a drug concentration that normally inhibits it.'],
      ['Breakpoint', 'The MIC above which an isolate is reported as resistant.'],
      ['Selective toxicity', 'Harming the microbe far more than the host, by attacking a target the host lacks.'],
      ['Fitness cost', 'The growth disadvantage a resistance mechanism carries without the drug.'],
    ],
    math: [
      [r`\text{MIC}=\frac{C_0}{2^{\,k-1}}`, 'MIC from the first clear tube k of a two-fold series.'],
      [r`\frac{p_t}{q_t}=\frac{p_0}{q_0}(1-s)^{t}`, 'Decline of a costly resistant strain.'],
    ],
    example: {
      title: 'Four micrograms',
      q: 'A series from 64 μg/mL has its fifth tube first clear. What is the MIC?',
      a: r`$64/2^{4}=4$ μg/mL.`,
    },
    pitfall: ['“A resistant isolate means the drug does nothing.”', 'Resistant means the MIC is above a breakpoint set for achievable concentrations, not that the drug has no effect at all.'],
    extension: ['Why combination therapy is not always better', 'It assumes independent resistance; an efflux pump or a permeability change can confer resistance to both drugs at once, which collapses the product rule.'],
    checks: [
      { p: 'A two-fold series from 64 μg/mL has the fifth tube as the first clear one. What is the MIC, in μg/mL?', hint: 'Halve four times.', num: 4, tol: 0.05, why: '64 → 32 → 16 → 8 → 4.' },
      { p: 'How many two-fold dilutions take 64 μg/mL down to 0.5 μg/mL?', hint: 'log₂ of the ratio.', num: 7, tol: 0.05, why: 'log₂128 = 7.' },
    ],
    qs: [
      nq('application', 'Resistance arises at 10⁻⁸ per division. How many resistant cells are expected in an infection of 10¹⁰ bacteria?', 100, 1, r`$10^{10}\times10^{-8}=100$.`, 'Antimicrobial resistance'),
      nq('application', 'Two drugs each select resistance at 10⁻⁸. The chance of a doubly resistant cell is 10⁻ⁿ. What is n?', 16, 0.05, r`$10^{-8}\times10^{-8}=10^{-16}$.`, 'Minimum inhibitory concentration'),
      nq('application', 'A resistant strain with a 5 % per-generation disadvantage falls from 10 % to 1 % of the population in how many generations? One decimal.', 46.7, 0.1, r`$\ln(0.0909)/\ln(0.95)=46.7$.`, 'Fitness cost'),
      mc('concept', 'Why are antibacterial drugs easier to find than antiviral ones?', [
        ['Bacteria have targets the host lacks; viruses use the host’s own machinery', 'Correct.'],
        ['Viruses are larger', 'They are far smaller.'],
        ['Bacteria mutate less', 'Many viruses mutate more, but that is a separate problem.'],
        ['Viruses have thicker walls', 'They have no wall.'],
      ], 'Selective toxicity needs a target that is not shared.', 'Selective toxicity'),
      mc('transfer', 'An isolate has an MIC of 8 μg/mL and the breakpoint is 4. How should that be read?', [
        ['Resistant: the MIC is above the concentration the drug can reliably reach', 'Correct.'],
        ['Susceptible: 8 is a low number', 'The comparison is with the breakpoint.'],
        ['The test failed', 'The result is interpretable.'],
        ['The organism is not growing', 'It grows at 4 μg/mL.'],
      ], 'A breakpoint turns a measurement into a category.', 'Breakpoint'),
      mc('interpretation', 'A hospital withdraws a drug for a year and resistance barely falls. Why?', [
        ['The fitness cost is small and compensatory mutations reduce it further', 'Correct.'],
        ['Resistance is irreversible in principle', 'It is reversible, just slowly.'],
        ['The drug is still being used elsewhere', 'Possible, but the cost argument explains it directly.'],
        ['Resistance genes cannot be lost', 'Plasmids can be lost.'],
      ], 'Selection against resistance is weak when the cost is small.', 'Fitness cost'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'micro-u7-7-1',
    title: 'Habitats, Microbiomes and Diversity',
    core: r`**Most microbes are not pathogens.** They live in soil, in water, in sediments, on surfaces and on and in other organisms. A **microbiome** is the community of one habitat: the human gut holds about $3.8\times10^{13}$ bacteria against roughly $3.0\times10^{13}$ human cells, a ratio of about 1.27 rather than the ten to one often quoted. **Archaea** dominate many extreme habitats, and in hot, salty and strictly anaerobic places they are most of what is there.

**Communities, not cultures.** Microbes in nature mostly live in a **biofilm**, attached and embedded in a matrix they secrete, where diffusion gradients create microhabitats millimetres apart. They also live by **syntrophy**: one organism's waste is another's substrate, and some reactions only go at all because a partner keeps the product concentration low. Neither behaviour survives into a pure culture, which is why so much of microbial ecology had to wait for sequencing.

**Measuring diversity.** **Shannon diversity** is $H=-\sum p_i\ln p_i$. Four equally abundant species give $\ln 4=1.39$ nats; a community at 0.5, 0.2, 0.15, 0.1 and 0.05 gives 1.33 despite having five, because it is dominated by one. Simpson's index, $\sum p_i^{2}=0.325$, is the chance two individuals drawn at random are the same species. The effective number of species, $e^{H}=3.79$, converts the index back into something countable: five species behaving like 3.8 equal ones.

**Why evenness matters.** Two communities with the same species list can differ entirely in function if one is dominated by a single organism. That is why diversity is reported as an index rather than as a count.`,
    terms: [
      ['Microbiome', 'The microbial community of a particular habitat.'],
      ['Biofilm', 'A surface-attached community embedded in a secreted matrix.'],
      ['Syntrophy', 'A partnership in which one organism’s product is another’s substrate.'],
      ['Shannon diversity', 'H = −Σ p ln p, an index combining richness and evenness.'],
      ['Archaea', 'The third domain, dominant in many extreme habitats.'],
    ],
    math: [
      [r`H=-\sum p_i\ln p_i`, 'Shannon diversity in nats.'],
      [r`D=\sum p_i^{2}`, 'Simpson’s index, the chance two draws match.'],
    ],
    example: {
      title: 'Four equal species',
      q: 'What is the Shannon diversity of four equally abundant species?',
      a: r`$\ln 4=1.39$ nats.`,
    },
    pitfall: ['“There are ten bacteria for every human cell.”', 'The careful estimate is about 1.3 to 1, and the old figure came from a rough calculation that was never revised.'],
    extension: ['Why most microbes have never been cultured', 'A pure culture removes the syntrophic partners and the gradients a biofilm provides, so the great majority of sequenced lineages have no cultured representative at all.'],
    checks: [
      { p: 'The gut holds 3.8 × 10¹³ bacteria against 3.0 × 10¹³ human cells. What is the ratio? Two decimals.', hint: 'Divide.', num: 1.27, tol: 0.01, why: '3.8/3.0 = 1.27.' },
      { p: 'What is the Shannon diversity of four equally abundant species, in nats? Two decimals.', hint: 'ln of the number.', num: 1.39, tol: 0.01, why: 'ln4 = 1.386.' },
    ],
    qs: [
      nq('application', 'A community has abundances 0.5, 0.2, 0.15, 0.1 and 0.05. What is its Shannon diversity, in nats? Two decimals.', 1.33, 0.01, r`$-\sum p\ln p=1.333$.`, 'Shannon diversity'),
      nq('application', 'What is Simpson’s index for that community? Three decimals.', 0.325, 0.001, r`$0.25+0.04+0.0225+0.01+0.0025=0.325$.`, 'Microbiome'),
      nq('application', 'What is the effective number of species, e^H, for that community? Two decimals.', 3.79, 0.01, r`$e^{1.333}=3.79$.`, 'Shannon diversity'),
      mc('concept', 'Why does a five-species community score below ln 5?', [
        ['It is uneven: one species dominates, which lowers the index', 'Correct.'],
        ['Shannon diversity cannot exceed 1.33', 'It can; ln5 is 1.61.'],
        ['One species was miscounted', 'The index behaves as expected.'],
        ['Five species is too few to measure', 'It is enough.'],
      ], 'The maximum is reached only when all abundances are equal.', 'Shannon diversity'),
      mc('transfer', 'A reaction is thermodynamically unfavourable alone but proceeds in a mixed culture. What is the likely reason?', [
        ['A syntrophic partner keeps the product concentration low enough for it to go', 'Correct.'],
        ['The mixed culture is warmer', 'Not enough to reverse the sign.'],
        ['The partner supplies ATP directly', 'Cells do not share ATP.'],
        ['Thermodynamics does not apply to mixed cultures', 'It applies everywhere.'],
      ], 'Removing the product changes the free-energy change.', 'Syntrophy'),
      mc('interpretation', 'Two soils have the same species list but very different functions. What explains it?', [
        ['Evenness differs: one is dominated by a single organism', 'Correct.'],
        ['One list is wrong', 'They can both be right.'],
        ['Species lists always predict function', 'They do not.'],
        ['Soil chemistry is irrelevant', 'It matters, but the lists are the same here.'],
      ], 'Richness without evenness says little about what a community does.', 'Microbiome'),
    ],
  },
  {
    id: 'micro-u7-7-2',
    title: 'Biogeochemical Cycles',
    core: r`**Microbes run the chemistry.** Every **biogeochemical cycle** has steps only microbes perform. **Nitrogen fixation** reduces N₂ to ammonia at a cost of about 16 ATP per molecule, a price that explains why fixation is rare and tightly regulated: making 1 mmol of N₂ into ammonia costs 16 mmol of ATP. The atmosphere holds $0.78\times5.15\times10^{18}=4.02\times10^{18}$ kg of N₂ that nothing else on Earth can touch.

**Round the nitrogen cycle.** **Nitrification** oxidises ammonia through nitrite to nitrate, moving nitrogen from $-3$ to $+5$: eight electrons per atom, and the energy released is what the nitrifiers live on. **Denitrification** reduces nitrate back to N₂, closing the loop and removing fixed nitrogen from soils. Against a biologically available pool of about $4.0\times10^{9}$ Tg and a biological fixation flux of about 140 Tg per year, the residence time is $4.0\times10^{9}/140=2.9\times10^{7}$ years, about 29 million.

**Carbon ends in methane.** In anoxic sediments, fermentation products are consumed by methanogens, archaea that reduce CO₂ with hydrogen: four H₂ per CH₄, so 20 mmol of H₂ gives 5 mmol of methane. Methanotrophs then oxidise most of it before it leaves the sediment, which is why the atmosphere receives only a fraction of what is made.

**Why this is the main event.** Photosynthesis and respiration are shared with plants and animals, but fixation, nitrification, denitrification and methanogenesis are microbial monopolies. Remove the microbes and the cycles stop within a season.`,
    terms: [
      ['Biogeochemical cycle', 'The movement of an element through living and non-living reservoirs.'],
      ['Nitrogen fixation', 'Reduction of atmospheric N₂ to ammonia, at about 16 ATP per molecule.'],
      ['Nitrification', 'Oxidation of ammonia through nitrite to nitrate.'],
      ['Denitrification', 'Reduction of nitrate back to N₂, removing fixed nitrogen.'],
      ['Methanogenesis', 'Production of methane by archaea, reducing CO₂ with hydrogen.'],
    ],
    math: [
      [r`\tau=\frac{\text{pool}}{\text{flux}}`, 'Residence time of an element in a reservoir.'],
      [r`\mathrm{CO_2}+4\,\mathrm{H_2}\rightarrow\mathrm{CH_4}+2\,\mathrm{H_2O}`, 'Hydrogenotrophic methanogenesis.'],
    ],
    example: {
      title: 'Twenty-nine million years',
      q: 'A pool of 4.0 × 10⁹ Tg and a flux of 140 Tg per year. What is the residence time?',
      a: r`$4.0\times10^{9}/140=2.9\times10^{7}$ years.`,
    },
    pitfall: ['“Nitrogen is abundant, so plants have plenty.”', 'Almost all of it is N₂, which only nitrogen-fixing prokaryotes can reduce.'],
    extension: ['Why fixation needs so much ATP', 'The N≡N triple bond is one of the strongest in chemistry, and nitrogenase is also destroyed by oxygen, so fixers must spend further energy keeping it anoxic.'],
    checks: [
      { p: 'Fixation costs 16 ATP per N₂. How many mmol of ATP for 1 mmol of N₂?', hint: 'Multiply.', num: 16, tol: 0.05, why: '1 × 16 = 16 mmol.' },
      { p: 'N₂ is 78 % of an atmosphere of 5.15 × 10¹⁸ kg. What mass is that, in units of 10¹⁸ kg? Two decimals.', hint: 'Take 78 %.', num: 4.02, tol: 0.02, why: '0.78 × 5.15 = 4.017 × 10¹⁸ kg.' },
    ],
    qs: [
      nq('application', 'A pool of 4.0 × 10⁹ Tg with a fixation flux of 140 Tg per year. What is the residence time, in millions of years? Two decimals.', 28.57, 0.05, r`$4.0\times10^{9}/140=2.86\times10^{7}$ years.`, 'Nitrogen fixation'),
      nq('application', 'Nitrification takes nitrogen from −3 to +5. How many electrons per atom is that?', 8, 0.05, r`$5-(-3)=8$.`, 'Nitrification'),
      nq('application', 'Methanogens use four H₂ per CH₄. How many mmol of methane from 20 mmol of H₂?', 5, 0.05, r`$20/4=5$ mmol.`, 'Methanogenesis'),
      mc('concept', 'Why is nitrogen fixation so expensive?', [
        ['The N≡N triple bond is very strong and nitrogenase must also be protected from oxygen', 'Correct.'],
        ['Ammonia is unstable', 'It is stable enough in solution.'],
        ['Nitrogen is scarce in the atmosphere', 'It is 78 % of it.'],
        ['The enzyme is very slow and therefore costly', 'Slowness costs time, not ATP per molecule.'],
      ], 'Both the bond and the oxygen sensitivity cost energy.', 'Nitrogen fixation'),
      mc('transfer', 'A waterlogged soil loses fixed nitrogen rapidly. What process is responsible?', [
        ['Denitrification, which reduces nitrate to N₂ under anoxic conditions', 'Correct.'],
        ['Nitrification, which oxidises ammonia', 'It keeps nitrogen in the soil as nitrate.'],
        ['Fixation, which adds nitrogen', 'The wrong direction.'],
        ['Methanogenesis, which makes methane', 'A carbon process.'],
      ], 'Anoxia is what lets nitrate be used as an acceptor.', 'Denitrification'),
      mc('interpretation', 'Sediments make far more methane than reaches the atmosphere. What does that imply?', [
        ['Methanotrophs oxidise most of it before it escapes', 'Correct.'],
        ['The measurements are inconsistent', 'Both can be right.'],
        ['Methane dissolves and stays for ever', 'It would still be consumed.'],
        ['Methanogenesis stops near the surface for no reason', 'It stops because oxygen is present, which is the same explanation.'],
      ], 'A flux out of a reservoir is production minus consumption.', 'Methanogenesis'),
    ],
  },
];
