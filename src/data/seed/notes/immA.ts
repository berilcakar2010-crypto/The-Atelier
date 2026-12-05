import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Immunology Units 1–3: innate defence, antigens and antibodies, and the
 * B cell repertoire and its maturation.
 */
export const immA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'imm-u1-1-1',
    title: 'Barriers and Chemical Defenses',
    core: r`**Most of it never gets in.** The adaptive system gets all the attention, but the overwhelming majority of encounters with a microbe end at a **physical barrier**. Skin is about 1.8 m² of stratified, keratinised, dead cells, and its outer layer is shed and replaced roughly every two weeks, so anything that colonises it is carried away. Mucous membranes line a far larger area and defend differently: they trap particles in mucus and move them. In the airway the **mucociliary escalator** carries the mucus blanket upward at roughly 1 cm per minute, so a particle that lands 9 cm down the trachea is at the larynx in about nine minutes and is swallowed.

**Chemistry, not just geometry.** Sebum holds the skin surface near pH 5 against a blood pH of 7.4, which is $10^{2.4}\approx251$ times the hydrogen-ion concentration; the stomach runs near pH 2, five orders of magnitude below the duodenum. **Lysozyme**, abundant in tears, saliva and mucus, hydrolyses the β-1,4 bond between the two sugars of peptidoglycan, which is why it cuts a Gram-positive wall readily and a Gram-negative one only after the outer membrane is breached. Defensins punch pores in microbial membranes, and lactoferrin starves microbes of iron.

**Complement.** The **complement** system is about thirty plasma proteins that act as a cascade. Three pathways — classical, lectin and alternative — all converge on cleaving C3. C3b coats the surface (opsonisation), C3a and C5a recruit cells, and C5b assembles the membrane attack complex with roughly a dozen C9 molecules per pore. The cascade amplifies: one active C3 convertase cleaves C3 at of order a thousand molecules per minute.

**Interferons.** A virus-infected cell releases **interferon**, which does not help that cell but puts its neighbours into an antiviral state before they are infected. The innate response is therefore not simply a wall; it is a set of fast, pre-built chemical answers that buy the five to ten days the adaptive response needs.`,
    terms: [
      ['Innate immunity', 'Defences present before any encounter, acting at once and the same way each time.'],
      ['Physical barrier', 'A surface, such as skin or a mucous membrane, that blocks or removes microbes mechanically.'],
      ['Mucociliary escalator', 'The upward movement of the airway mucus blanket by beating cilia, about 1 cm per minute.'],
      ['Lysozyme', 'An enzyme in tears, saliva and mucus that hydrolyses the β-1,4 bond of peptidoglycan.'],
      ['Complement', 'A cascade of plasma proteins that opsonises, recruits cells and lyses membranes.'],
    ],
    math: [
      [r`\frac{[\mathrm{H}^+]_1}{[\mathrm{H}^+]_2}=10^{\,\mathrm{pH}_2-\mathrm{pH}_1}`, 'Hydrogen-ion ratio from a pH difference.'],
      [r`t=\frac{L}{v}`, 'Clearance time of a particle carried at speed v over a distance L.'],
    ],
    example: {
      title: 'Nine centimetres, nine minutes',
      q: 'A particle lands 9 cm below the larynx. How long until it is cleared, at 1 cm/min?',
      a: r`$t=9/1=9$ minutes. Nothing adaptive has happened at all.`,
    },
    pitfall: ['“Innate immunity is the weak, primitive part.”', 'It handles nearly every encounter. The adaptive system only ever sees what gets past it.'],
    extension: ['Why there are three complement pathways', 'They differ in what starts them — antibody, mannose-binding lectin, or spontaneous C3 hydrolysis — so the cascade can begin before an antibody exists and still use the same machinery afterwards.'],
    checks: [
      { p: 'Skin surface pH is 5.0 and blood pH is 7.4. How many times more hydrogen ions are at the skin surface? Nearest whole number.', hint: '10 to the power of the pH difference.', num: 251, tol: 1, why: '10^2.4 = 251.2.' },
      { p: 'Mucus moves at 1.0 cm/min. A particle lands 9 cm down the trachea. How many minutes to the larynx?', hint: 'Distance over speed.', num: 9, tol: 0.1, why: '9 cm / 1 cm per min = 9 min.' },
    ],
    qs: [
      nq('application', 'The epidermis renews every 14 days. How many complete renewals in 365 days? Two decimals.', 26.07, 0.05, r`$365/14=26.07$.`, 'Physical barrier'),
      nq('application', 'A mucus layer 5 μm thick covers 2.5 m² of airway. What is its volume, in mL? One decimal.', 12.5, 0.1, r`$5\times10^{-6}\ \text{m}\times2.5\ \text{m}^2=1.25\times10^{-5}\ \text{m}^3=12.5$ mL.`, 'Mucociliary escalator'),
      nq('application', 'A C3 convertase cleaves C3 at 1000 molecules per minute and survives 90 seconds. How many C3b does it deposit?', 1500, 5, r`$1000\times1.5=1500$.`, 'Complement'),
      mc('concept', 'Why is lysozyme more effective against Gram-positive than Gram-negative bacteria?', [
        ['A Gram-positive wall exposes thick peptidoglycan, while a Gram-negative one is shielded by an outer membrane', 'Correct.'],
        ['Gram-negative cells have no peptidoglycan', 'They have a thin layer of it.'],
        ['Lysozyme only works at low pH', 'It works across the physiological range.'],
        ['Gram-positive cells are larger', 'Size is not the reason.'],
      ], 'Access to the substrate is the whole story.', 'Lysozyme'),
      mc('transfer', 'Someone takes a drug that raises gastric pH from 2 to 6. What follows for ingested bacteria?', [
        ['More of them survive the stomach and reach the small intestine alive', 'Correct: the barrier is chemical, and it has been removed.'],
        ['Nothing, because the stomach is not a barrier', 'It is one of the strongest.'],
        ['They are killed faster, because enzymes work better', 'Gastric proteases need the acid.'],
        ['Only viruses are affected', 'The acid barrier is not selective in that way.'],
      ], 'Four pH units is a ten-thousand-fold change in hydrogen-ion concentration.', 'Innate immunity'),
      mc('interpretation', 'Why do all three complement pathways converge on the cleavage of C3?', [
        ['One shared amplification and effector stage can then be triggered by three different kinds of signal', 'Correct.'],
        ['C3 is the only complement protein', 'There are about thirty.'],
        ['C3 is an antibody', 'It is not.'],
        ['It makes the cascade slower and safer', 'Convergence makes it faster, not slower.'],
      ], 'Shared machinery, several triggers.', 'Complement'),
    ],
  },
  {
    id: 'imm-u1-1-2',
    title: 'Phagocytes, Recognition and Inflammation',
    core: r`**The cells that eat.** Blood holds roughly 7000 leukocytes per microlitre, and about 62 % of them are neutrophils, so a microlitre carries about 4340. A neutrophil's half-life in the circulation is about eight hours, so a cohort is down to an eighth after a day: the body replaces of order $10^{11}$ of them daily. Macrophages are long-lived and resident; neutrophils are short-lived and recruited. Both are **phagocytes**, and phagocytosis runs through a fixed sequence: chemotaxis, adherence, ingestion into a phagosome, fusion with a lysosome, digestion, and exocytosis of the debris.

**How a phagocyte knows.** A **pattern recognition receptor** does not recognise an individual antigen. It recognises a molecular pattern shared by a whole class of microbe and absent from the host: lipopolysaccharide, peptidoglycan fragments, flagellin, unmethylated CpG DNA, double-stranded RNA. There are of order a dozen Toll-like receptors, not millions, and that is the point: the innate system trades specificity for speed.

**Opsonisation.** Coating a particle with C3b or antibody raises its uptake rate enormously — from a couple of bacteria per phagocyte per hour to tens. **Opsonisation** is why complement and antibody make phagocytes better rather than replacing them.

**Inflammation and fever.** **Inflammation** is vasodilation plus increased permeability plus adhesion-molecule display: more blood, more plasma and more cells delivered to one place, at the cost of heat, redness, swelling and pain. **Fever** raises the core temperature by two or three degrees. That is not a large change, but a reaction with a $Q_{10}$ of 2 runs $2^{0.3}\approx1.23$ times faster at 40 °C than at 37 °C, and many bacterial enzymes have a narrower optimum than ours. Fever is costly — metabolic rate rises roughly 10 % per degree — which is a reasonable argument that it is useful.`,
    terms: [
      ['Phagocyte', 'A cell that ingests and digests particles, chiefly a neutrophil or a macrophage.'],
      ['Pattern recognition receptor', 'A receptor for a conserved molecular pattern shared by a class of microbes.'],
      ['Opsonisation', 'Coating a particle with complement or antibody so that phagocytes take it up faster.'],
      ['Inflammation', 'Local vasodilation, increased permeability and cell recruitment at a site of damage or infection.'],
      ['Fever', 'A regulated rise in core temperature that speeds host responses and stresses many pathogens.'],
    ],
    math: [
      [r`\text{rate ratio}=Q_{10}^{\,\Delta T/10}`, 'Temperature coefficient of a rate.'],
      [r`N(t)=N_0\,2^{-t/t_{1/2}}`, 'Decay of a cohort of cells with a given half-life.'],
    ],
    example: {
      title: 'Three degrees',
      q: 'By what factor does a reaction with Q₁₀ = 2 speed up between 37 °C and 40 °C?',
      a: r`$2^{3/10}=1.23$: about a quarter faster.`,
    },
    pitfall: ['“Inflammation is the damage.”', 'Inflammation is the delivery mechanism. The damage is the price of delivering plasma and cells quickly, and of the enzymes the cells release.'],
    extension: ['Why neutrophils are disposable', 'They kill with reactive oxygen species and proteases they cannot survive themselves, so a short half-life is part of the design rather than a defect.'],
    checks: [
      { p: 'Blood holds 7000 leukocytes per μL and 62 % are neutrophils. How many neutrophils per μL?', hint: 'A percentage of the total.', num: 4340, tol: 10, why: '0.62 × 7000 = 4340.' },
      { p: 'A neutrophil half-life in blood is 8 hours. What fraction of a cohort remains after 24 hours? Three decimals.', hint: 'Three half-lives.', num: 0.125, tol: 0.002, why: '2⁻³ = 0.125.' },
    ],
    qs: [
      nq('application', 'A macrophage engulfs one bacterium every 3 minutes for 2 hours. How many does it take up?', 40, 0.5, r`$120/3=40$.`, 'Phagocyte'),
      nq('application', 'A reaction has Q₁₀ = 2. By what factor does it speed up from 37 °C to 40 °C? Two decimals.', 1.23, 0.02, r`$2^{0.3}=1.231$.`, 'Fever'),
      nq('application', 'Opsonisation raises uptake from 2 to 25 bacteria per phagocyte per hour. By what factor? One decimal.', 12.5, 0.1, r`$25/2=12.5$.`, 'Opsonisation'),
      mc('concept', 'What does a pattern recognition receptor recognise?', [
        ['A conserved molecule shared by a whole class of microbes and absent from the host', 'Correct.'],
        ['A single unique epitope on one pathogen', 'That is what a B or T cell receptor does.'],
        ['Any foreign protein', 'It is restricted to specific conserved patterns.'],
        ['Damaged host DNA only', 'Host damage signals exist, but microbial patterns are the main ligands.'],
      ], 'A few receptors covering whole classes is what buys the speed.', 'Pattern recognition receptor'),
      mc('transfer', 'A drug blocks the vasodilation of an inflammatory response. What is the immediate consequence at the site?', [
        ['Fewer plasma proteins and fewer phagocytes are delivered there', 'Correct.'],
        ['Phagocytes kill faster, because they are less crowded', 'Delivery, not crowding, is limiting.'],
        ['Complement cannot be activated anywhere', 'Complement is activated on the surface, not by blood flow.'],
        ['The pathogen is cleared sooner', 'Clearance depends on the delivery that has been blocked.'],
      ], 'Inflammation is a transport problem solved by opening the vessels.', 'Inflammation'),
      mc('interpretation', 'Fever costs roughly 10 % more metabolic rate per degree. Why is that evidence it is useful?', [
        ['A costly response conserved across vertebrates is unlikely to be a mere side effect', 'Correct.'],
        ['Because cost always means benefit', 'Not always; the argument is from conservation despite the cost.'],
        ['Because fever kills all bacteria outright', 'It does not; it shifts the balance.'],
        ['Because metabolic rate is unrelated to temperature', 'It is strongly related.'],
      ], 'Evolution does not usually pay for nothing.', 'Fever'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'imm-u2-2-1',
    title: 'Antigens, Epitopes and Antibody Structure',
    core: r`**Antigen, immunogen, epitope.** An **antigen** is anything an antibody or T cell receptor binds. An immunogen is an antigen that can also start a response on its own — a small molecule may be the first without being the second. What an antibody actually touches is an **epitope**: a patch of about 600–900 Å², roughly fifteen residues' worth of surface. A 300-residue protein offers 293 distinct eight-residue linear windows, and far more conformational epitopes formed by residues that are distant in sequence.

**One fold, two jobs.** An **immunoglobulin** is two heavy and two light chains in a Y. Each arm, the **Fab region**, carries one variable domain from each chain, and the six hypervariable loops of those two domains form the binding site. The stem, Fc, carries no variable domain and does the effector work: complement fixation, receptor binding on phagocytes, placental transfer. Papain cuts IgG into two 50 kDa Fab fragments and one Fc, which accounts for the 150 kDa total.

**Isotypes.** The **isotype** is set by the heavy-chain constant region, and it determines where the antibody goes and what it does, not what it binds. IgM is a pentamer with ten sites, made first, confined largely to blood. IgG is the monomeric workhorse at about 10 mg/mL of serum — which at 150 kDa is $10/150000\times10^6\approx66.7\ \mu$M. IgA is a dimer at mucosal surfaces. IgE is vanishingly rare in serum and sits on mast cells. IgD is a naive B cell's surface receptor.

**Why the Y shape matters.** Two arms mean an antibody can cross-link, which is what agglutination and precipitation assays read out, and it means a weak site used twice binds far better than a strong site used once.`,
    terms: [
      ['Antigen', 'Anything an antibody or T cell receptor binds.'],
      ['Epitope', 'The specific patch of an antigen that an antibody contacts.'],
      ['Immunoglobulin', 'An antibody: two heavy and two light chains forming a Y.'],
      ['Fab region', 'One arm of the Y, carrying a single antigen-binding site.'],
      ['Isotype', 'The class of an antibody, set by its heavy-chain constant region.'],
    ],
    math: [
      [r`c\ (\mu\mathrm{M})=\frac{c\ (\mathrm{g/L})}{M\ (\mathrm{g/mol})}\times10^{6}`, 'Molar concentration from a mass concentration.'],
      [r`W=L-k+1`, 'Number of distinct k-residue windows in a chain of length L.'],
    ],
    example: {
      title: 'Ten sites or two',
      q: 'How many IgG molecules match the valency of three IgM pentamers?',
      a: r`$3\times10=30$ sites, and $30/2=15$ IgG molecules.`,
    },
    pitfall: ['“Switching isotype changes what the antibody recognises.”', 'It changes the constant region only. The variable domains, and therefore the specificity, are carried across unchanged.'],
    extension: ['Why there are six hypervariable loops', 'Three come from the heavy-chain variable domain and three from the light; pairing two chains means the site can be reshaped by changing either one, which doubles the combinatorial reach of the repertoire.'],
    checks: [
      { p: 'IgG is 150 kDa. How many molecules are in 1 μg? Give the answer in units of 10¹², to two decimals.', hint: 'Moles, then Avogadro.', num: 4.01, tol: 0.05, why: '(1e-6/150000) × 6.022e23 = 4.015e12.' },
      { p: 'An IgM pentamer has 10 binding sites and IgG has 2. How many IgG molecules match the valency of 3 pentamers?', hint: 'Count sites first.', num: 15, tol: 0.5, why: '30 sites / 2 = 15.' },
    ],
    qs: [
      nq('application', 'Serum IgG is 10 mg/mL and 150 kDa. What is its concentration in μM? One decimal.', 66.7, 0.5, r`$10\ \text{g/L}/150000=6.67\times10^{-5}$ M.`, 'Immunoglobulin'),
      nq('application', 'Papain cuts a 150 kDa IgG into two 50 kDa Fab fragments and one Fc. What is the Fc mass, in kDa?', 50, 1, r`$150-100=50$ kDa.`, 'Fab region'),
      nq('application', 'How many distinct 8-residue linear windows does a 300-residue protein have?', 293, 0.5, r`$300-8+1=293$.`, 'Epitope'),
      mc('concept', 'What is the difference between an antigen and an immunogen?', [
        ['An antigen is bound; an immunogen also provokes a response on its own', 'Correct.'],
        ['They are the same thing', 'Not quite: a hapten is an antigen but not an immunogen.'],
        ['An immunogen is always a protein and an antigen never is', 'Both may be many kinds of molecule.'],
        ['An antigen is host and an immunogen is foreign', 'Both are defined by binding, not origin.'],
      ], 'Binding and provoking are two different abilities.', 'Antigen'),
      mc('transfer', 'Why is IgA, and not IgG, the dominant antibody in saliva and gut mucus?', [
        ['Its dimeric form with a secretory component survives transport across the epithelium and the protease-rich lumen', 'Correct.'],
        ['It binds more tightly than IgG', 'Affinity is not the reason.'],
        ['It is the only isotype with two binding sites', 'IgG also has two.'],
        ['It fixes complement best', 'It is comparatively poor at that.'],
      ], 'The isotype determines the location and the job.', 'Isotype'),
      mc('interpretation', 'An antibody binds a native protein but not the same protein after boiling. What does that show?', [
        ['Its epitope is conformational, formed by residues brought together by folding', 'Correct.'],
        ['The protein was destroyed by boiling', 'Its sequence is unchanged.'],
        ['The antibody is of the wrong isotype', 'Isotype does not set specificity.'],
        ['The epitope is linear', 'A linear epitope would survive denaturation.'],
      ], 'Boiling removes the fold, so only sequence-based epitopes remain.', 'Epitope'),
    ],
  },
  {
    id: 'imm-u2-2-2',
    title: 'Affinity, Avidity and Binding Assays',
    core: r`**Affinity is a number.** For one site and one epitope, $\text{Ab}+\text{Ag}\rightleftharpoons\text{AbAg}$ with $K_d=k_{\text{off}}/k_{\text{on}}$. A typical $k_{\text{on}}$ of $10^5\ \text{M}^{-1}\text{s}^{-1}$ and $k_{\text{off}}$ of $10^{-3}\ \text{s}^{-1}$ gives $K_d=10^{-8}$ M, that is 10 nM. The **dissociation constant** is the free antigen concentration at which half the sites are occupied, and occupancy follows

$$\theta=\frac{[\text{L}]}{[\text{L}]+K_d}.$$

At $[\text{L}]=3K_d$ that is 75 %; at $K_d/9$ it is 10 %. The off-rate also sets how long a complex lasts: $t_{1/2}=\ln 2/k_{\text{off}}$, about 693 s for $10^{-3}\ \text{s}^{-1}$.

**Avidity is not affinity.** **Avidity** is the strength of the whole multivalent interaction. Once one arm of an IgM pentamer is bound, the other nine are held against the surface, so their effective local concentration is enormous and the complex comes apart only if every arm releases at once. That is why a low-affinity IgM, made early and unmutated, is still useful: ten weak grips beat one moderate one.

**Reading binding out.** An **ELISA** turns binding into colour. Antigen is immobilised, the sample is added, a washed-away excess leaves only what is bound, and an enzyme-linked second antibody converts substrate to product — one enzyme makes thousands of coloured molecules, which is the amplification step. Agglutination assays skip the enzyme and read cross-linking directly, which is cruder but needs no label.

**The detection limit.** The **detection limit** is set by the blank, not by the signal. The usual rule is blank plus three standard deviations of the blank: a blank of 0.040 with an SD of 0.004 gives 0.052, and on a standard curve of slope 0.020 absorbance per ng/mL that is 0.60 ng/mL. Reducing the blank's scatter lowers the limit; amplifying the signal alone does not, because the blank is amplified too.`,
    terms: [
      ['Affinity', 'The binding strength of a single antibody site for a single epitope.'],
      ['Dissociation constant', 'K_d = k_off/k_on: the free ligand concentration at half occupancy.'],
      ['Avidity', 'The combined strength of a multivalent antibody–antigen interaction.'],
      ['ELISA', 'An enzyme-linked assay in which bound antibody is reported by an enzyme-generated colour.'],
      ['Detection limit', 'The lowest concentration distinguishable from the blank, usually blank plus three standard deviations.'],
    ],
    math: [
      [r`\theta=\frac{[\mathrm{L}]}{[\mathrm{L}]+K_d}`, 'Fractional occupancy of a single site.'],
      [r`K_d=\frac{k_{\mathrm{off}}}{k_{\mathrm{on}}},\qquad t_{1/2}=\frac{\ln 2}{k_{\mathrm{off}}}`, 'Affinity and complex lifetime from the rate constants.'],
    ],
    example: {
      title: 'Three times K_d',
      q: 'What fraction of sites are occupied at a free antigen concentration of 3 K_d?',
      a: r`$3/(3+1)=0.75$, that is 75 %.`,
    },
    pitfall: ['“A bigger K_d means tighter binding.”', 'It is the other way round. K_d is the concentration needed for half occupancy, so a small K_d means a tight antibody.'],
    extension: ['Why avidity is hard to quote as one number', 'It depends on the surface density of the epitope as well as on the antibody, so the same IgM is far more avid on a densely decorated bacterium than on a sparse one.'],
    checks: [
      { p: 'K_d is 10 nM. What percentage of sites are occupied at 30 nM free antigen? One decimal.', hint: 'L/(L+K_d).', num: 75, tol: 0.2, why: '30/40 = 0.75.' },
      { p: 'k_on is 10⁵ M⁻¹s⁻¹ and k_off is 10⁻³ s⁻¹. What is K_d, in nM?', hint: 'k_off over k_on, then convert.', num: 10, tol: 0.1, why: '1e-3/1e5 = 1e-8 M = 10 nM.' },
    ],
    qs: [
      nq('application', 'k_off is 10⁻³ s⁻¹. What is the half-life of the complex, in seconds? One decimal.', 693.1, 1, r`$\ln 2/10^{-3}=693.1$ s.`, 'Dissociation constant'),
      nq('application', 'What percentage of sites are occupied at a free concentration of K_d/9? One decimal.', 10, 0.1, r`$(1/9)/(1/9+1)=0.1$.`, 'Affinity'),
      nq('application', 'A blank reads 0.040 with an SD of 0.004, and the curve has a slope of 0.020 absorbance per ng/mL. What is the detection limit, in ng/mL? Two decimals.', 0.6, 0.02, r`$3\times0.004=0.012$, and $0.012/0.020=0.60$ ng/mL.`, 'Detection limit'),
      mc('concept', 'How can a pentameric IgM of low affinity outbind a monomeric IgG of high affinity?', [
        ['All ten sites must release at once for the complex to dissociate, so the effective off-rate collapses', 'Correct: that is avidity.'],
        ['Its individual sites are actually stronger', 'By assumption they are weaker.'],
        ['It is larger, so it diffuses faster', 'Larger molecules diffuse more slowly.'],
        ['It fixes complement', 'True but irrelevant to binding strength.'],
      ], 'Multivalency multiplies the grip.', 'Avidity'),
      mc('transfer', 'Why does an ELISA use an enzyme rather than reading the bound antibody directly?', [
        ['One enzyme turns over thousands of substrate molecules, amplifying a small amount of binding into a readable signal', 'Correct.'],
        ['The enzyme increases the antibody affinity', 'It does not touch the binding.'],
        ['The enzyme washes away unbound antibody', 'The wash steps do that.'],
        ['Enzymes are cheaper than antibodies', 'Not the reason.'],
      ], 'Catalysis is the amplifier.', 'ELISA'),
      mc('interpretation', 'A new reader doubles both the signal and the blank scatter. What happens to the detection limit?', [
        ['It stays about the same, because the limit is a ratio of blank scatter to slope and both doubled', 'Correct.'],
        ['It halves, because the signal doubled', 'The blank doubled with it.'],
        ['It doubles', 'Only if the slope were unchanged.'],
        ['It becomes zero', 'No assay has a zero detection limit.'],
      ], 'The limit is set by noise relative to slope.', 'Detection limit'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'imm-u3-3-1',
    title: 'B Cell Development and the Repertoire',
    core: r`**The genome does not encode the antibodies.** It encodes parts. **V(D)J recombination** cuts and rejoins gene segments in each developing B cell, so each cell ends up with one heavy-chain and one light-chain variable exon assembled from different pieces. A working set of about 40 V, 25 D and 6 J heavy-chain segments gives $40\times25\times6=6000$ heavy chains; about 200 κ and 120 λ light-chain combinations give 320 light chains; and because any heavy can pair with any light, the **combinatorial diversity** is $6000\times320=1.92\times10^6$.

**Junctional diversity dwarfs it.** The joins are not clean. Nucleotides are chewed back and others added without a template, so the third hypervariable loop — the one that sits in the middle of the site — varies in both sequence and length. That multiplies the combinatorial total by of order $3\times10^4$, giving a potential repertoire near $5.8\times10^{10}$. **Junctional diversity**, not segment counting, is where most of the variety comes from.

**Selection, not instruction.** A B cell makes its receptor before it ever meets an antigen. **Clonal selection** means the antigen does not teach anything; it picks the cells that already fit and drives them to divide. A body holding $3\times10^{11}$ B cells across $10^{9}$ distinct specificities has only about 300 cells per clone to start with, which is why a primary response takes days: one in a million cells must find the antigen, be activated, and go through a dozen divisions. Twelve doublings over four days at one division every eight hours gives $2^{12}=4096$ descendants from one founder.

**The cost of the system.** A **naive repertoire** built at random will include receptors that bind self. Most developing B cells are therefore deleted or edited before they leave the marrow — diversity first, safety second.`,
    terms: [
      ['V(D)J recombination', 'Somatic cutting and rejoining of gene segments to assemble a variable region.'],
      ['Combinatorial diversity', 'Variety from the number of ways segments and chains can be combined.'],
      ['Junctional diversity', 'Variety from imprecise joining: nucleotides lost and added at the joins.'],
      ['Clonal selection', 'Antigen picks and expands pre-existing cells rather than instructing new specificity.'],
      ['Naive repertoire', 'The set of specificities carried by cells that have not yet met their antigen.'],
    ],
    math: [
      [r`N_H=V\times D\times J`, 'Heavy-chain combinatorial count.'],
      [r`N=N_H\times N_L\times f_{\text{junctional}}`, 'Total repertoire, combinatorial times junctional.'],
    ],
    example: {
      title: 'Six thousand heavy chains',
      q: 'With 40 V, 25 D and 6 J segments, how many heavy-chain combinations are there?',
      a: r`$40\times25\times6=6000$.`,
    },
    pitfall: ['“The repertoire is big because there are many gene segments.”', 'Segment counting gives about two million. The other four orders of magnitude come from imprecise joining.'],
    extension: ['Why allelic exclusion matters', 'A B cell that expressed two different heavy chains would have two specificities, and clonal selection would no longer select one specificity at a time; shutting down the second allele keeps one cell to one receptor.'],
    checks: [
      { p: 'With 40 V, 25 D and 6 J heavy-chain segments, how many heavy-chain combinations are there?', hint: 'Multiply.', num: 6000, tol: 1, why: '40 × 25 × 6 = 6000.' },
      { p: '6000 heavy chains pair freely with 320 light chains. How many pairs, in millions? Two decimals.', hint: 'Multiply, then divide by a million.', num: 1.92, tol: 0.01, why: '6000 × 320 = 1.92 × 10⁶.' },
    ],
    qs: [
      nq('application', 'Junctional diversity multiplies 1.92 × 10⁶ pairs by 3 × 10⁴. What is the repertoire, in units of 10¹⁰? Two decimals.', 5.76, 0.05, r`$1.92\times10^6\times3\times10^4=5.76\times10^{10}$.`, 'Junctional diversity'),
      nq('application', 'A body holds 3 × 10¹¹ B cells across 10⁹ distinct specificities. On average how many cells per clone?', 300, 1, r`$3\times10^{11}/10^{9}=300$.`, 'Naive repertoire'),
      nq('application', 'One selected B cell divides every 8 hours for 4 days. How many descendants?', 4096, 1, r`$96/8=12$ divisions, $2^{12}=4096$.`, 'Clonal selection'),
      mc('concept', 'Why does the germline not simply encode every antibody?', [
        ['A repertoire of 10¹⁰ specificities would need more genes than the genome has, so it is assembled somatically from parts', 'Correct.'],
        ['Because antibodies are not encoded by DNA', 'They are, from assembled segments.'],
        ['Because antibodies are made by RNA editing', 'Rearrangement is at the DNA level.'],
        ['Because the germline changes during an infection', 'It does not; only somatic cells rearrange.'],
      ], 'Combinatorics beats enumeration.', 'V(D)J recombination'),
      mc('transfer', 'Why does the first response to a new antigen take five to ten days?', [
        ['The one cell in a million that already fits must be found, activated and expanded through many divisions', 'Correct.'],
        ['The B cells must first invent a matching receptor', 'They do not; the receptor already exists.'],
        ['Antibody protein folds slowly', 'Folding takes minutes.'],
        ['The antigen must be degraded first', 'Processing takes hours, not days.'],
      ], 'The lag is the expansion, not the invention.', 'Clonal selection'),
      mc('interpretation', 'Combinatorial diversity gives about 2 × 10⁶ and the full repertoire about 6 × 10¹⁰. What does that comparison show?', [
        ['Most of the diversity comes from imprecise joining rather than from the number of segments', 'Correct.'],
        ['The segment counts must be wrong', 'They are measured directly.'],
        ['Junctional diversity is negligible', 'It accounts for four orders of magnitude.'],
        ['Light chains contribute nothing', 'They contribute the factor of 320.'],
      ], 'Divide the two numbers and read the factor.', 'Combinatorial diversity'),
    ],
  },
  {
    id: 'imm-u3-3-2',
    title: 'Affinity Maturation and Class Switching',
    core: r`**A tournament in a follicle.** Days into a response, activated B cells form a **germinal centre**. There they divide fast and switch on **somatic hypermutation**: the enzyme AID deaminates cytosines in the rearranged variable region, and repair of those lesions introduces point mutations at roughly $10^{-3}$ per base per division. Over a 350 bp V region that is about 0.35 mutations per division — a million times the background rate of $10^{-9}$, and targeted almost exclusively at the variable exon.

**Selection, round after round.** Mutation is random; what is not random is survival. Mutated B cells must capture antigen held on follicular dendritic cells and present it to a limited number of helper T cells. A cell with a better receptor captures more, presents more, gets more help and survives; the rest die. Repeat that cycle and the mean affinity of the output rises by two or three orders of magnitude over a few weeks: **affinity maturation**. A $K_d$ falling from 500 nM to 2 nM is a 250-fold improvement, and from $10^{-6}$ to $10^{-9}$ M is a thousand-fold.

**How much mutation is that?** With 0.35 mutations expected per division, after eight divisions the expected number is 2.8, and the chance a V region is still untouched is $e^{-2.8}=0.061$. Most germinal-centre B cells are mutated; most mutations are neutral or harmful; selection does the rest.

**Switching the constant region.** **Class switch recombination** deletes the DNA between the assembled variable exon and a downstream constant-region gene, so the same binding site is attached to a different stem. IgM becomes IgG, IgA or IgE. The specificity is untouched; the effector function, the half-life and the destination all change. A cell that finishes the process becomes a **plasma cell** — little more than a secretory factory, pushing out of order 2000 antibody molecules per second, which is $1.73\times10^{8}$ in a day.`,
    terms: [
      ['Germinal centre', 'A follicular structure where activated B cells mutate, compete for antigen and are selected.'],
      ['Somatic hypermutation', 'Targeted point mutation of the rearranged variable region, about 10⁻³ per base per division.'],
      ['Affinity maturation', 'The rise in mean antibody affinity over a response, by repeated mutation and selection.'],
      ['Class switch recombination', 'Deletional recombination that joins the variable exon to a different constant region.'],
      ['Plasma cell', 'A terminally differentiated B cell that secretes antibody at high rate.'],
    ],
    math: [
      [r`\lambda = \mu\,L\,n`, 'Expected mutations over L bases, n divisions, rate μ per base per division.'],
      [r`P(0)=e^{-\lambda}`, 'Chance of no mutation, from the Poisson law.'],
    ],
    example: {
      title: 'Untouched after eight divisions',
      q: 'With 0.35 mutations expected per division, what is the chance a V region is unmutated after eight?',
      a: r`$\lambda=2.8$ and $e^{-2.8}=0.061$: about 6 %.`,
    },
    pitfall: ['“Hypermutation aims at better binding.”', 'It aims at the variable exon, not at better binding. The improvement comes entirely from the selection step that follows.'],
    extension: ['Why hypermutation is confined to the variable exon', 'AID is recruited by transcription of that exon in germinal-centre B cells; a mutator running genome-wide at 10⁻³ per base would destroy the cell within a few divisions.'],
    checks: [
      { p: 'Hypermutation runs at 10⁻³ per base per division over a 350 bp V region. Expected mutations per division? Two decimals.', hint: 'Rate times length.', num: 0.35, tol: 0.01, why: '1e-3 × 350 = 0.35.' },
      { p: 'Affinity rises from a K_d of 10⁻⁶ M to 10⁻⁹ M. By what factor?', hint: 'A ratio of dissociation constants.', num: 1000, tol: 1, why: '1e-6/1e-9 = 1000.' },
    ],
    qs: [
      nq('application', 'With 0.35 mutations expected per division, what is the chance a V region is still unmutated after 8 divisions? Three decimals.', 0.061, 0.002, r`$\lambda=2.8$, $e^{-2.8}=0.0608$.`, 'Somatic hypermutation'),
      nq('application', 'A K_d falls from 500 nM to 2 nM. By what factor does affinity rise?', 250, 1, r`$500/2=250$.`, 'Affinity maturation'),
      nq('application', 'A plasma cell secretes 2000 antibody molecules per second. How many in 24 hours, in units of 10⁸? Two decimals.', 1.73, 0.02, r`$2000\times86400=1.728\times10^{8}$.`, 'Plasma cell'),
      mc('concept', 'What makes a germinal centre produce better antibodies rather than merely different ones?', [
        ['Mutated cells compete for limited antigen and T cell help, so only the better binders survive each round', 'Correct.'],
        ['The mutations are directed towards the binding site', 'They are targeted to the exon, not to improvement.'],
        ['A proofreading enzyme corrects bad mutations', 'Repair is what introduces them here.'],
        ['Only beneficial mutations are made', 'Most are neutral or harmful.'],
      ], 'Random variation plus hard selection.', 'Germinal centre'),
      mc('transfer', 'A B cell switches from IgM to IgG. What has changed about its antibody?', [
        ['Its effector functions, half-life and distribution, but not what it binds', 'Correct.'],
        ['Its specificity, which is now broader', 'Specificity is untouched.'],
        ['Its affinity, which doubles', 'Switching does not change affinity.'],
        ['Nothing functional; only the name', 'The constant region does real work.'],
      ], 'Same head, different stem.', 'Class switch recombination'),
      mc('interpretation', 'Why does affinity maturation require T cell help rather than antigen alone?', [
        ['Help is the limited resource competed for, so it is what makes selection stringent', 'Correct.'],
        ['T cells carry the mutator enzyme', 'AID is the B cell’s own.'],
        ['T cells supply the antigen', 'Follicular dendritic cells hold it.'],
        ['Without T cells no antibody is made at all', 'T-independent responses exist, but they do not mature.'],
      ], 'Selection needs something scarce to compete for.', 'Affinity maturation'),
    ],
  },
];
