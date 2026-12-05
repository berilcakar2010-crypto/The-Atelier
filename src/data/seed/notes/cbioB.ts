import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Cell Biology Units 4–6: the cytoskeleton and motility, cell signalling,
 * and the cell cycle and cell death.
 * Constants: N_A = 6.022 × 10²³ /mol; ATP hydrolysis in cells ≈ 50 kJ/mol.
 */
export const cbioB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cbio-u4-4-1',
    title: 'Actin Filaments',
    core: r`**Structure.** Actin filaments (microfilaments) are two-stranded helical polymers of globular actin, about 7 nm thick. Each subunit adds about 2.7 nm, so a micrometre of filament holds about 370 subunits. Subunits all point the same way, giving the filament a fast-growing **barbed (plus) end** and a slower **pointed (minus) end**.

**Assembly kinetics.** At one end, subunits add at a rate $k_{\text{on}}C$ and leave at $k_{\text{off}}$, so the net rate is
$$\frac{dn}{dt}=k_{\text{on}}C-k_{\text{off}}.$$
Growth stops at the **critical concentration** $C_c=k_{\text{off}}/k_{\text{on}}$. For ATP-actin at the barbed end, $k_{\text{on}}\approx11.6$ μM⁻¹ s⁻¹ and $k_{\text{off}}\approx1.4$ s⁻¹, so $C_c\approx0.12$ μM; at 2 μM a barbed end grows at 21.8 subunits per second, about 3.5 μm per minute, and needs about 170 s to add 10 μm. At the pointed end ($k_{\text{on}}\approx1.3$, $k_{\text{off}}\approx0.8$) $C_c\approx0.62$ μM.

**Treadmilling.** Because ATP is hydrolysed after subunits join, the two ends have different critical concentrations. Between the two values, a filament grows at its barbed end while shrinking at its pointed end: subunits flow through it.

**Nucleation and control.** Starting a filament needs a nucleus of three subunits, which is slow, so cells control where filaments form with nucleators: the **Arp2/3 complex** makes branched networks that push out lamellipodia, and **formins** make long unbranched cables. Capping proteins, profilin, cofilin and cross-linkers shape the networks.

**Functions.** Actin underlies the cell cortex, microvilli, lamellipodia and filopodia of crawling cells, the contractile ring that divides animal cells, and, with myosin, muscle contraction.`,
    terms: [
      ['Actin', 'The protein that polymerises into microfilaments.'],
      ['Barbed end', 'The fast-growing (plus) end of an actin filament.'],
      ['Critical concentration', 'The free-subunit concentration at which a filament end neither grows nor shrinks.'],
      ['Treadmilling', 'Growth at one end and shrinkage at the other, so subunits flow through a filament.'],
      ['Arp2/3 complex', 'A nucleator that starts branched actin filaments.'],
    ],
    math: [
      [r`\frac{dn}{dt}=k_{\text{on}}C-k_{\text{off}}`, 'Net growth rate of a filament end.'],
      [r`C_c=\frac{k_{\text{off}}}{k_{\text{on}}}`, 'Critical concentration.'],
    ],
    example: {
      title: 'Growing a filament',
      q: 'With k_on = 11.6 μM⁻¹ s⁻¹ and k_off = 1.4 s⁻¹, how fast does a barbed end grow at 2 μM actin?',
      a: r`$11.6\times2-1.4=21.8$ subunits/s, or $21.8\times2.7$ nm/s ≈ 3.5 μm/min.`,
    },
    pitfall: ['“Filaments grow whenever actin is present.”', 'Below the critical concentration, filaments shrink; growth needs free actin above C_c.'],
    extension: ['Force from polymerisation', 'A growing filament can push a membrane by adding subunits whenever thermal fluctuations open a gap (the Brownian ratchet), generating piconewton forces without a motor.'],
    checks: [
      { p: 'What is the barbed-end critical concentration for k_on = 11.6 μM⁻¹ s⁻¹ and k_off = 1.4 s⁻¹, in μM? Three decimals.', hint: 'k_off/k_on.', num: 0.121, tol: 0.001, why: '1.4/11.6 ≈ 0.121 μM.' },
      { p: 'At 2 μM, how fast does that end grow, in μm per minute (2.7 nm per subunit)? Two decimals.', hint: '(k_on C − k_off) × 2.7 nm × 60.', num: 3.53, tol: 0.01, why: '21.8 × 0.0027 × 60 ≈ 3.53.' },
    ],
    qs: [
      nq('application', 'How many actin subunits are in 1 μm of filament (2.7 nm each)? Nearest whole number.', 370, 1, r`$1000/2.7\approx370$.`, 'Actin'),
      nq('application', 'How long does a barbed end growing at 21.8 subunits/s take to add 10 μm, in s? Nearest whole number.', 170, 1, r`$3704/21.8\approx170$ s.`, 'Barbed end'),
      nq('application', 'What is the pointed-end critical concentration for k_on = 1.3 μM⁻¹ s⁻¹ and k_off = 0.8 s⁻¹, in μM? Two decimals.', 0.62, 0.01, r`$0.8/1.3\approx0.62$.`, 'Critical concentration'),
      mc('concept', 'What happens to a filament when free actin is below the critical concentration?', [
        ['It shrinks', 'Correct.'],
        ['It grows slowly', 'Below C_c the net rate is negative.'],
        ['It stays the same length', 'Only at C_c.'],
        ['It branches', 'Branching needs Arp2/3.'],
      ], 'k_on C < k_off.', 'Critical concentration'),
      mc('transfer', 'A cell’s leading edge pushes forward as a dense, branched actin network. Which protein starts those branches?', [
        ['The Arp2/3 complex', 'Correct.'],
        ['Formin', 'Formins make unbranched filaments.'],
        ['Tubulin', 'That builds microtubules.'],
        ['Kinesin', 'That is a microtubule motor.'],
      ], 'Arp2/3 nucleates branches on existing filaments.', 'Arp2/3 complex'),
      mc('interpretation', 'At an actin concentration between the two ends’ critical concentrations, a labelled subunit moves from one end of a filament to the other while the length stays constant. What is this?', [
        ['Treadmilling', 'Correct.'],
        ['Nucleation', 'That starts filaments.'],
        ['Depolymerisation', 'The length is constant.'],
        ['Branching', 'No branches form.'],
      ], 'Growth at the barbed end balances loss at the pointed end.', 'Treadmilling'),
    ],
  },
  {
    id: 'cbio-u4-4-2',
    title: 'Microtubules',
    core: r`**Structure.** Microtubules are hollow tubes about 25 nm across, built from **αβ-tubulin** dimers lined up head to tail in 13 protofilaments. Each dimer is 8 nm long, so a micrometre of microtubule holds $13\times1000/8=1625$ dimers. The **plus end** (β-tubulin exposed) grows fastest; minus ends are usually anchored at the **centrosome**, the microtubule-organising centre.

**Dynamic instability.** Tubulin binds GTP, which is hydrolysed soon after assembly. A growing end keeps a cap of GTP-tubulin; if the cap is lost, the end switches to rapid shrinkage (**catastrophe**); regaining it restores growth (**rescue**). Typical cellular values are growth at about 1.5 μm/min and shrinkage at about 15 μm/min. With catastrophes at 0.01 s⁻¹, a microtubule grows on average $v_+/f_{\text{cat}}=2.5$ μm before collapsing.

**Average drift.** Time-averaging growth and shrinkage gives a net velocity
$$J=\frac{v_+f_{\text{res}}-v_-f_{\text{cat}}}{f_{\text{cat}}+f_{\text{res}}}.$$
With $f_{\text{cat}}=0.6$ and $f_{\text{res}}=3$ per minute the result is −1.25 μm/min, so lengths stay bounded and microtubules keep exploring the cell; lowering catastrophes makes $J$ positive and they grow without limit.

**Tubulin supply.** A cell of 2000 μm³ with 10 μM tubulin has about $1.2\times10^7$ dimers, enough for about 7400 μm of microtubule.

**Functions.** Microtubules position organelles, carry cargo for motor proteins, build the mitotic spindle that separates chromosomes, and form the axonemes of cilia and flagella (9 + 2 arrangement) and the centrioles of centrosomes.`,
    terms: [
      ['Microtubule', 'A hollow cytoskeletal tube of 13 tubulin protofilaments.'],
      ['Tubulin', 'The αβ dimer that polymerises into microtubules.'],
      ['Dynamic instability', 'Switching of microtubule ends between growth and rapid shrinkage.'],
      ['Catastrophe', 'A switch from growth to shrinkage, after loss of the GTP cap.'],
      ['Centrosome', 'The main microtubule-organising centre of animal cells.'],
    ],
    math: [
      [r`\frac{\text{dimers}}{\mu\text{m}}=\frac{13\times1000}{8}=1625`, 'Dimers per micrometre.'],
      [r`J=\frac{v_+f_{\text{res}}-v_-f_{\text{cat}}}{f_{\text{cat}}+f_{\text{res}}}`, 'Average drift of a dynamically unstable end.'],
    ],
    example: {
      title: 'Bounded or unbounded?',
      q: 'v₊ = 1.5 μm/min, v₋ = 15 μm/min, f_cat = 0.6/min, f_res = 3/min. Do microtubules grow without limit?',
      a: r`$J=(1.5\times3-15\times0.6)/3.6=-1.25$ μm/min: negative, so lengths stay bounded.`,
    },
    pitfall: ['“Microtubules are stable rods.”', 'Most cytoplasmic microtubules turn over in minutes by dynamic instability; only special structures such as axonemes are stable.'],
    extension: ['Search and capture', 'During mitosis, dynamically unstable microtubules explore space until they hit a kinetochore, which stabilises them. Random growth and collapse is an efficient search strategy.'],
    checks: [
      { p: 'How many tubulin dimers are in 1 μm of a 13-protofilament microtubule (8 nm per dimer)?', hint: '13 × 1000/8.', num: 1625, tol: 0, why: '1625.' },
      { p: 'A microtubule grows at 1 μm/min. How many dimers join per second? One decimal.', hint: '1625/60.', num: 27.1, tol: 0.05, why: '27.08 per second.' },
    ],
    qs: [
      nq('application', 'A plus end grows at 1.5 μm/min with catastrophes at 0.01 s⁻¹. How far does it grow on average before a catastrophe, in μm? One decimal.', 2.5, 0.01, r`$(1.5/60)/0.01=2.5$ μm.`, 'Catastrophe'),
      nq('application', 'v₊ = 1.5, v₋ = 15 μm/min, f_cat = 0.6 and f_res = 3 per minute. What is the average drift, in μm/min? Two decimals.', -1.25, 0.01, r`$(4.5-9)/3.6=-1.25$.`, 'Dynamic instability'),
      nq('application', 'A 2000 μm³ cell holds 10 μM tubulin. How many μm of microtubule could it build at most? Nearest whole number.', 7412, 1, r`$10^{-5}\times2\times10^{-12}\times6.022\times10^{23}/1625\approx7412$.`, 'Tubulin'),
      mc('concept', 'What causes a catastrophe?', [
        ['Loss of the GTP-tubulin cap at the growing end', 'Correct.'],
        ['Binding of kinesin', 'Not the cause.'],
        ['ATP hydrolysis by tubulin', 'Tubulin binds GTP.'],
        ['The centrosome releasing the minus end', 'Catastrophe happens at the plus end.'],
      ], 'GDP-tubulin lattices are unstable without a cap.', 'Catastrophe'),
      mc('transfer', 'A compound stops microtubules from shrinking. What would it do to dividing cells?', [
        ['Arrest them in mitosis, because the spindle cannot work', 'Correct.'],
        ['Speed up division', 'Spindles need dynamics.'],
        ['Have no effect on division', 'The spindle depends on dynamics.'],
        ['Destroy actin filaments', 'Different polymer.'],
      ], 'Spindles need dynamic microtubules.', 'Dynamic instability'),
      mc('interpretation', 'Lowering the catastrophe frequency turns J from negative to positive. What happens to microtubule lengths?', [
        ['They grow without limit (until tubulin runs short)', 'Correct.'],
        ['They stay bounded', 'That is for negative J.'],
        ['They all shrink to zero', 'No.'],
        ['They become stable rods', 'They are still dynamic.'],
      ], 'Positive drift means net growth.', 'Dynamic instability'),
    ],
  },
  {
    id: 'cbio-u4-4-3',
    title: 'Motor Proteins',
    core: r`**Three families.** **Myosins** walk on actin; **kinesins** and **dyneins** walk on microtubules. Most kinesins move towards plus ends (outwards from the centrosome), and cytoplasmic dynein towards minus ends (inwards). Myosin II forms the thick filaments of muscle and the contractile ring; myosin V carries cargo along actin cables.

**The stepping cycle.** A motor couples ATP binding, hydrolysis and release to changes in shape. Kinesin-1 has two heads that walk hand over hand, taking one **8 nm step** per ATP, the length of a tubulin dimer. At 100 steps per second it moves at 0.8 μm/s. Its speed depends on ATP like an enzyme’s rate: $v=v_{\max}[\text{ATP}]/(K_m+[\text{ATP}])$.

**Force and efficiency.** Optical traps show kinesin stalls at about 6 pN, so the most work per step is $6\times8=48$ pN·nm. One ATP releases about $50\,000/6.022\times10^{23}$ J ≈ 83 pN·nm in a cell, so kinesin converts up to about 58 % of it into work. Myosin and dynein have similar energetics but different step sizes.

**Why motors?** Diffusion is quick over micrometres but hopeless over long distances. A protein with $D=1$ μm²/s would need $x^2/2D=5\times10^7$ s, about 1.6 years, to diffuse 1 cm; kinesin at 0.8 μm/s covers it in 3.5 hours. Long cells such as neurons depend on motors to supply their far ends.

**Cilia and flagella.** Dynein arms between the outer doublet microtubules of an axoneme slide them past each other; links between doublets turn sliding into bending.`,
    terms: [
      ['Motor protein', 'A protein that uses ATP to move along a cytoskeletal filament.'],
      ['Kinesin', 'A microtubule motor, mostly moving towards plus ends.'],
      ['Dynein', 'A microtubule motor moving towards minus ends, also driving cilia.'],
      ['Myosin', 'An actin-based motor, including the one that drives muscle contraction.'],
      ['Stall force', 'The load at which a motor stops moving.'],
    ],
    math: [
      [r`v=d\times k_{\text{step}}`, 'Speed from step size and stepping rate.'],
      [r`\eta=\frac{F_{\text{stall}}\,d}{\Delta G_{\text{ATP}}/N_A}`, 'Maximum efficiency per step.'],
      [r`t_{\text{diff}}=\frac{x^2}{2D}`, 'Time to diffuse a distance x.'],
    ],
    example: {
      title: 'How efficient is kinesin?',
      q: 'Kinesin stalls at 6 pN with 8 nm steps. One ATP gives 50 kJ/mol. What is its maximum efficiency?',
      a: r`$48$ pN·nm out of $50\,000/6.022\times10^{23}=83$ pN·nm: about 58 %.`,
    },
    pitfall: ['“Motors pull filaments by contracting like springs.”', 'Motors take discrete steps, each coupled to one ATP cycle; contraction of muscle comes from many myosins stepping along actin.'],
    extension: ['Processivity', 'Kinesin-1 takes about a hundred steps before letting go because one head always holds on. Muscle myosin II is not processive: each head binds briefly, but many heads together keep the filament engaged.'],
    checks: [
      { p: 'Kinesin takes 8 nm steps at 100 steps per second. What is its speed, in μm/s? One decimal.', hint: 'd × rate.', num: 0.8, tol: 0.001, why: '800 nm/s.' },
      { p: 'How much energy does one ATP release at 50 kJ/mol, in pN·nm? One decimal.', hint: 'Divide by N_A; 1 pN·nm = 10⁻²¹ J.', num: 83.0, tol: 0.05, why: '8.30 × 10⁻²⁰ J = 83.0 pN·nm.' },
    ],
    qs: [
      nq('application', 'What is kinesin’s maximum efficiency (6 pN stall, 8 nm step, 83.0 pN·nm per ATP), in %? One decimal.', 57.8, 0.1, r`$48/83.03\approx57.8\%$.`, 'Stall force'),
      nq('application', 'How long does kinesin at 0.8 μm/s take to travel 1 cm, in hours? Two decimals.', 3.47, 0.01, r`$10^4/0.8=12\,500$ s.`, 'Kinesin'),
      nq('application', 'How long would diffusion with D = 1 μm²/s take to cover 1 cm (t = x²/2D), in years? Two decimals.', 1.58, 0.01, r`$10^8/2=5\times10^7$ s; ÷ $3.156\times10^7$.`, 'Motor protein'),
      mc('concept', 'Which motor carries cargo towards the minus ends of microtubules?', [
        ['Cytoplasmic dynein', 'Correct.'],
        ['Kinesin-1', 'It moves towards plus ends.'],
        ['Myosin V', 'It walks on actin.'],
        ['Myosin II', 'It walks on actin.'],
      ], 'Dynein is the main minus-end motor.', 'Dynein'),
      mc('transfer', 'Vesicles move from a cell’s centre towards its edge along microtubules. Which motor is likely carrying them?', [
        ['Kinesin', 'Correct.'],
        ['Dynein', 'That moves towards the centre.'],
        ['Myosin II', 'It forms contractile filaments.'],
        ['Actin', 'Actin is a track, not a motor.'],
      ], 'Plus ends point outwards.', 'Kinesin'),
      mc('interpretation', 'Halving the ATP concentration from a high level barely changes kinesin’s speed. What does that suggest?', [
        ['ATP is well above the motor’s K_m, so stepping is saturated', 'Correct.'],
        ['Kinesin does not use ATP', 'It does.'],
        ['Kinesin is at its stall force', 'No load was mentioned.'],
        ['Speed is set by diffusion', 'Motors set it.'],
      ], 'Saturated enzymes are insensitive to substrate.', 'Motor protein'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cbio-u5-5-1',
    title: 'Receptors',
    core: r`**Signals and receptors.** Cells communicate with signalling molecules (ligands). Signals act on the same cell (**autocrine**), on neighbours (**paracrine**), across synapses, or through the blood over long distances (**endocrine**). A **receptor** binds the ligand specifically and changes shape to pass the message on.

**Where receptors sit.** Hydrophilic ligands cannot cross the membrane and bind **cell-surface receptors**: **ion-channel-linked** receptors open a pore; **G-protein-coupled receptors** (GPCRs, seven transmembrane helices) activate G proteins; **enzyme-linked** receptors such as receptor tyrosine kinases phosphorylate themselves and their partners. Small hydrophobic ligands (steroid hormones, thyroid hormone) cross the membrane and bind **intracellular receptors**, which act directly on genes.

**Binding.** Ligand L binds receptor R reversibly, $\mathrm{L}+\mathrm{R}\rightleftharpoons\mathrm{LR}$, with dissociation constant $K_d=k_{\text{off}}/k_{\text{on}}$. The fraction of receptors occupied is
$$\theta=\frac{[\mathrm L]}{K_d+[\mathrm L]}.$$
At $[\mathrm L]=K_d$ half are bound; at $3K_d$, three quarters; 90 % needs $9K_d$. With $k_{\text{on}}=10^7$ M⁻¹ s⁻¹ and $k_{\text{off}}=0.05$ s⁻¹, $K_d=5$ nM. A bound complex lasts on average $1/k_{\text{off}}$; its half-life is $\ln2/k_{\text{off}}$, 69 s for $k_{\text{off}}=0.01$ s⁻¹.

**Specificity and sensitivity.** Low $K_d$ means high affinity: receptors for hormones circulating at nanomolar levels have $K_d$ in the nanomolar range, so they respond across the range of concentrations that matter.`,
    terms: [
      ['Receptor', 'A protein that binds a signalling molecule and transmits its message.'],
      ['Dissociation constant', 'K_d = k_off/k_on, the ligand concentration that occupies half the receptors.'],
      ['G-protein-coupled receptor', 'A seven-helix receptor that activates a G protein.'],
      ['Intracellular receptor', 'A receptor inside the cell for hydrophobic ligands such as steroid hormones.'],
      ['Paracrine signalling', 'Signalling to nearby cells through local diffusion.'],
    ],
    math: [
      [r`\theta=\frac{[\mathrm L]}{K_d+[\mathrm L]}`, 'Fractional occupancy.'],
      [r`K_d=\frac{k_{\text{off}}}{k_{\text{on}}},\qquad t_{1/2}=\frac{\ln2}{k_{\text{off}}}`, 'Affinity and complex lifetime.'],
    ],
    example: {
      title: 'Occupancy',
      q: 'A receptor has K_d = 1 nM. What fraction is bound at 3 nM ligand?',
      a: r`$3/(1+3)=0.75$.`,
    },
    pitfall: ['“A ligand at its K_d saturates the receptor.”', 'At [L] = K_d only half the receptors are occupied; near-saturation needs about ten times K_d.'],
    extension: ['Spare receptors', 'Some cells respond fully when only a small fraction of receptors are bound, because downstream amplification saturates first. Their responses are then more sensitive than binding alone suggests.'],
    checks: [
      { p: 'What fraction of receptors (K_d = 1 nM) are bound at 3 nM? Two decimals.', hint: 'L/(K_d + L).', num: 0.75, tol: 0.001, why: '3/4.' },
      { p: 'What ligand concentration occupies 90 % of receptors with K_d = 1 nM, in nM?', hint: 'θ = 0.9.', num: 9, tol: 0.001, why: '0.9 = L/(1 + L) → L = 9.' },
    ],
    qs: [
      nq('application', 'What is K_d for k_on = 10⁷ M⁻¹ s⁻¹ and k_off = 0.05 s⁻¹, in nM?', 5, 0.01, r`$0.05/10^7=5\times10^{-9}$ M.`, 'Dissociation constant'),
      nq('application', 'What is the half-life of a complex with k_off = 0.01 s⁻¹, in s? One decimal.', 69.3, 0.1, r`$\ln2/0.01\approx69.3$ s.`, 'Dissociation constant'),
      nq('application', 'A cell has 10 000 receptors with K_d = 2 nM. How many are bound at 0.5 nM ligand?', 2000, 1, r`$10\,000\times0.5/2.5=2000$.`, 'Receptor'),
      mc('concept', 'Why do steroid hormones use intracellular receptors?', [
        ['They are hydrophobic and cross the plasma membrane', 'Correct.'],
        ['They are too large to bind surface receptors', 'They are small.'],
        ['They are charged', 'They are not.'],
        ['They act only on the nucleus’s membrane', 'They bind receptors in the cytoplasm or nucleus.'],
      ], 'Lipid-soluble signals pass the bilayer.', 'Intracellular receptor'),
      mc('transfer', 'A signal released by a cell affects only cells within a few cell diameters. What kind of signalling is it?', [
        ['Paracrine', 'Correct.'],
        ['Endocrine', 'That uses the bloodstream.'],
        ['Autocrine only', 'It reaches neighbours.'],
        ['Intracellular', 'It leaves the cell.'],
      ], 'Local diffusion to neighbours.', 'Paracrine signalling'),
      mc('interpretation', 'Receptor A has K_d = 0.1 nM and receptor B has K_d = 10 nM. At 1 nM ligand, which is more occupied?', [
        ['A, because its lower K_d means higher affinity', 'Correct.'],
        ['B, because its K_d is larger', 'Larger K_d means weaker binding.'],
        ['Both equally', 'Occupancy depends on K_d.'],
        ['Neither binds at 1 nM', 'Both bind some.'],
      ], 'θ_A ≈ 0.91, θ_B ≈ 0.09.', 'Dissociation constant'),
    ],
  },
  {
    id: 'cbio-u5-5-2',
    title: 'Second Messengers',
    core: r`**Relaying the signal.** Many surface receptors act through small, diffusible **second messengers**. A GPCR bound to its ligand makes its G protein swap GDP for GTP; the active Gα subunit switches on an enzyme until it hydrolyses its GTP. **Adenylyl cyclase** makes **cyclic AMP** (cAMP), which activates **protein kinase A**; **phospholipase C** cleaves a membrane lipid into **IP₃**, which releases Ca²⁺ from the ER, and **diacylglycerol**, which with Ca²⁺ activates protein kinase C.

**Amplification.** Each step multiplies the signal. If one receptor activates 50 G proteins and each active cyclase makes 1000 cAMP, one ligand yields 50 000 cAMP. In a cell of 1 pL that is $5\times10^4/(6.022\times10^{23}\times10^{-12})\approx83$ nM. Three kinase tiers that each amplify 20-fold multiply it by 8000.

**Calcium.** Cytosolic Ca²⁺ is kept near 100 nM by pumps, against about 1 mM outside and in the ER. Opening channels raises it tenfold or more within milliseconds. Most Ca²⁺ is bound to buffer proteins: if 99 % is buffered, raising free Ca²⁺ by 0.9 μM in a 1 pL cell needs about $0.9\times10^{-6}\times100\times10^{-12}\times N_A\approx5.4\times10^7$ ions. Ca²⁺ acts through binding proteins such as **calmodulin**.

**Switching off.** Signals must end. G proteins hydrolyse their GTP, **phosphodiesterases** destroy cAMP (with a first-order rate of 0.1 s⁻¹ its half-life is about 7 s), pumps clear Ca²⁺ and **phosphatases** remove phosphates. The balance of making and breaking sets how long and how strongly a cell responds.`,
    terms: [
      ['Second messenger', 'A small intracellular molecule, such as cAMP, IP₃ or Ca²⁺, that relays a signal.'],
      ['G protein', 'A GTP-binding switch activated by a GPCR.'],
      ['Cyclic AMP', 'A second messenger made by adenylyl cyclase that activates protein kinase A.'],
      ['Amplification', 'Multiplication of a signal at each step of a pathway.'],
      ['Calmodulin', 'A Ca²⁺-binding protein that relays calcium signals.'],
    ],
    math: [
      [r`c=\frac{n}{N_AV}`, 'Concentration of n molecules.'],
      [r`A_{\text{total}}=\prod_i A_i`, 'Overall amplification of a cascade.'],
      [r`t_{1/2}=\frac{\ln2}{k}`, 'Half-life with first-order removal.'],
    ],
    example: {
      title: 'One ligand, many messengers',
      q: 'One receptor activates 50 G proteins and each cyclase makes 1000 cAMP. What is the cAMP concentration in a 1 pL cell?',
      a: r`$5\times10^4/(6.022\times10^{23}\times10^{-12}\ \text{L})\approx8.3\times10^{-8}$ M = 83 nM.`,
    },
    pitfall: ['“Second messengers carry the signal from outside the cell.”', 'Second messengers are made inside the cell in response to the first messenger, which stays outside.'],
    extension: ['Local signalling', 'cAMP and Ca²⁺ do not spread evenly: anchoring proteins hold kinases and phosphodiesterases together, making local pools that let one messenger send different messages in different places.'],
    checks: [
      { p: 'One receptor activates 50 G proteins; each cyclase makes 1000 cAMP. How many cAMP is that, in thousands?', hint: 'Multiply.', num: 50, tol: 0, why: '50 × 1000 = 50 000.' },
      { p: 'What concentration do 50 000 molecules make in a 1 pL cell, in nM? One decimal.', hint: 'n/(N_A V).', num: 83.0, tol: 0.05, why: '5 × 10⁴/(6.022 × 10¹¹) M ≈ 83.0 nM.' },
    ],
    qs: [
      nq('application', 'Free Ca²⁺ rises 0.9 μM in a 1 pL cell where 99 % of Ca²⁺ is buffered. How many ions entered, in millions? One decimal.', 54.2, 0.1, r`$0.9\times10^{-6}\times100\times10^{-12}\times6.022\times10^{23}\approx5.42\times10^7$.`, 'Second messenger'),
      nq('application', 'Phosphodiesterase removes cAMP at 0.1 s⁻¹. What is cAMP’s half-life, in s? One decimal.', 6.9, 0.05, r`$\ln2/0.1\approx6.93$ s.`, 'Cyclic AMP'),
      nq('application', 'Three kinase tiers each amplify 20-fold. What is the overall amplification?', 8000, 0, r`$20^3=8000$.`, 'Amplification'),
      mc('concept', 'What switches off an active G protein?', [
        ['Its own hydrolysis of GTP to GDP', 'Correct.'],
        ['Binding more ligand', 'That keeps the receptor active.'],
        ['cAMP binding', 'cAMP acts downstream.'],
        ['Phosphorylation by protein kinase A', 'Not the main switch.'],
      ], 'G proteins are timers.', 'G protein'),
      mc('transfer', 'In an experiment, a G protein is altered so that it cannot hydrolyse GTP and stays GTP-bound. What happens to cAMP in the cell?', [
        ['It stays high, because adenylyl cyclase is never switched off', 'Correct.'],
        ['It falls to zero', 'The cyclase stays on.'],
        ['It is unaffected', 'The G protein controls the cyclase.'],
        ['It turns into Ca²⁺', 'No.'],
      ], 'GTP-bound Gα keeps activating its target.', 'G protein'),
      mc('interpretation', 'Inhibiting phosphodiesterase makes a cell’s response to a brief hormone pulse last much longer. What does this show?', [
        ['cAMP breakdown normally ends the signal', 'Correct.'],
        ['The hormone stays bound longer', 'The inhibitor acts inside the cell.'],
        ['cAMP is not involved', 'It clearly is.'],
        ['The receptor is destroyed', 'No.'],
      ], 'Termination is as important as activation.', 'Cyclic AMP'),
    ],
  },
  {
    id: 'cbio-u5-5-3',
    title: 'Signal Integration',
    core: r`**Graded or switch-like.** A simple binding step gives a graded response: going from 10 % to 90 % of the maximum needs an 81-fold rise in signal. **Cooperativity** and multi-step mechanisms sharpen it. The **Hill function**
$$y=\frac{L^n}{K^n+L^n}$$
has a 90 %/10 % ratio of $81^{1/n}$: 9-fold for $n=2$, 3-fold for $n=4$. With $n=2$ and $K=1$ μM, 2 μM gives $4/5=0.8$ of the maximum. A response that rises 4.33-fold from 10 % to 90 % behaves as if $n=\ln81/\ln4.33\approx3$.

**Sources of switches.** Cooperative binding, multisite phosphorylation (a target that needs several phosphates before it acts), enzymes working near saturation in opposition (zero-order ultrasensitivity) and positive feedback all produce steep responses. Positive feedback can even make a response **bistable**: once switched on, it stays on after the signal falls, a cellular memory used in decisions such as entering the cell cycle.

**Combining signals.** Cells receive many signals at once. Pathways converge on shared targets (an **AND** gate needs two inputs together: if each is present with probability 0.8 and 0.6 independently, both are present 48 % of the time) or diverge from one receptor to several outputs. **Scaffold proteins** hold pathway components together, speeding signalling and keeping pathways apart. **Cross-talk**, such as one kinase phosphorylating a component of another pathway, lets signals modify each other.

**Adaptation.** Many systems respond to change rather than level: negative feedback returns them to baseline under constant stimulation, so they stay sensitive to the next change.`,
    terms: [
      ['Hill coefficient', 'The exponent n in the Hill function, a measure of steepness.'],
      ['Ultrasensitivity', 'A response steeper than simple binding.'],
      ['Bistability', 'Two stable states for the same input, often from positive feedback.'],
      ['Scaffold protein', 'A protein that holds several signalling components together.'],
      ['Adaptation', 'Return of a response towards baseline during constant stimulation.'],
    ],
    math: [
      [r`y=\frac{L^n}{K^n+L^n}`, 'Hill function.'],
      [r`\frac{L_{90}}{L_{10}}=81^{1/n}`, 'Steepness of a Hill response.'],
      [r`P(A\wedge B)=P(A)P(B)`, 'An AND gate with independent inputs.'],
    ],
    example: {
      title: 'How steep is a switch?',
      q: 'By what factor must a signal rise to take a Hill response with n = 4 from 10 % to 90 %?',
      a: r`$81^{1/4}=3$.`,
    },
    pitfall: ['“A high Hill coefficient means many ligands bind.”', 'n measures steepness, and is at most the number of binding sites; mechanisms other than binding, such as feedback, can also raise it.'],
    extension: ['Noise and decisions', 'Switch-like responses turn small, noisy differences into all-or-none decisions. Cells balance this against the risk that noise flips the switch by mistake.'],
    checks: [
      { p: 'By what factor must a signal rise to go from 10 % to 90 % of a simple (n = 1) binding response?', hint: '81^(1/n).', num: 81, tol: 0, why: '81.' },
      { p: 'By what factor for n = 4?', hint: '81^(1/4).', num: 3, tol: 0.001, why: '3.' },
    ],
    qs: [
      nq('application', 'A Hill response has n = 2 and K = 1 μM. What fraction of the maximum is reached at 2 μM? One decimal.', 0.8, 0.001, r`$4/(1+4)=0.8$.`, 'Hill coefficient'),
      nq('application', 'Two independent inputs are present with probabilities 0.8 and 0.6. How often does an AND gate fire? Two decimals.', 0.48, 0.001, r`$0.8\times0.6=0.48$.`, 'Scaffold protein'),
      nq('application', 'A response goes from 10 % to 90 % over a 4.33-fold rise in signal. What Hill coefficient does that imply? One decimal.', 3, 0.05, r`$\ln81/\ln4.33\approx3.0$.`, 'Ultrasensitivity'),
      mc('concept', 'Which mechanism can make a response stay on after the signal is removed?', [
        ['Positive feedback creating bistability', 'Correct.'],
        ['Simple non-cooperative binding', 'That reverses when the ligand leaves.'],
        ['Negative feedback', 'That restores baseline.'],
        ['Phosphodiesterase activity', 'That ends signals.'],
      ], 'Positive feedback can lock a switch.', 'Bistability'),
      mc('transfer', 'A target protein becomes active only after six sites are phosphorylated. What kind of response does it give?', [
        ['A steep, switch-like one', 'Correct.'],
        ['A graded, hyperbolic one', 'Multisite requirements steepen it.'],
        ['No response', 'It responds once enough sites are modified.'],
        ['A response that falls as the kinase increases', 'Not in general.'],
      ], 'Multisite phosphorylation produces ultrasensitivity.', 'Ultrasensitivity'),
      mc('interpretation', 'A bacterium’s response to a constant attractant rises and then returns to baseline, yet it still responds to a further increase. What property is this?', [
        ['Adaptation', 'Correct.'],
        ['Bistability', 'Bistable systems stay switched.'],
        ['Cooperativity', 'That sets steepness.'],
        ['Amplification', 'Not the defining feature.'],
      ], 'Adaptation keeps the system sensitive to change.', 'Adaptation'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'cbio-u6-6-1',
    title: 'Cell-Cycle Control',
    core: r`**Phases.** The eukaryotic cell cycle has interphase (**G₁**, growth; **S**, DNA synthesis; **G₂**, preparation) and the **M phase** (mitosis and cytokinesis). Cells that stop dividing enter **G₀**. In a typical human cell in culture the cycle takes about 24 hours, of which M lasts about an hour.

**Estimating phase lengths.** In an asynchronous population, the fraction of cells in a phase reflects how long it lasts. A simple estimate is fraction ≈ duration ÷ cycle length: 1 h of a 24 h cycle gives 4.17 %. Because a growing population has more young cells than old ones, the exact fraction in the last phase of the cycle (duration $t_M$) is
$$f=2^{t_M/T}-1,$$
2.93 % for one hour of 24. Conversely, a mitotic index of 5 % in a 24 h cycle suggests M lasts about 1.2 h by the simple estimate.

**The control system.** Progress is driven by **cyclin-dependent kinases** (Cdks), active only when bound to a **cyclin**. Cyclin levels rise and fall through the cycle: they are made, then destroyed by ubiquitin-mediated proteolysis. A cyclin with a 5-minute half-life falls tenfold in $5\log_2 10\approx16.6$ minutes.

**Checkpoints.** The cycle pauses if conditions are not right. The **G₁ checkpoint** checks size, nutrients, growth signals and DNA damage; the **G₂ checkpoint** checks that DNA has been fully and correctly copied; the **spindle (M) checkpoint** waits until every chromosome is attached to the spindle before anaphase. Proteins such as p53 and Rb act at these points. Exponential growth follows when cells keep cycling: 10⁵ cells with a 24 h cycle become 8 × 10⁵ in 72 h.`,
    terms: [
      ['Cell cycle', 'The ordered series of events by which a cell grows and divides.'],
      ['Checkpoint', 'A control point where the cycle pauses until conditions are met.'],
      ['Cyclin', 'A protein whose rising and falling levels activate Cdks in turn.'],
      ['Cyclin-dependent kinase', 'A kinase active only when bound to a cyclin, driving the cycle forward.'],
      ['Mitotic index', 'The fraction of cells in mitosis.'],
    ],
    math: [
      [r`f\approx\frac{t_{\text{phase}}}{T}`, 'Simple estimate of the fraction in a phase.'],
      [r`f_M=2^{t_M/T}-1`, 'Exact fraction in the last phase for exponential growth.'],
      [r`N(t)=N_0\,2^{t/T}`, 'Exponential growth of a cycling population.'],
    ],
    example: {
      title: 'How long is mitosis?',
      q: '5 % of cells in a culture with a 24 h cycle are in mitosis. Estimate the length of M phase.',
      a: r`Simple estimate: $0.05\times24=1.2$ h = 72 min. Correcting for the age distribution, $24\log_2 1.05\approx1.7$ h.`,
    },
    pitfall: ['“Cdk levels rise and fall through the cycle.”', 'Cdk levels are fairly constant; it is the cyclins that rise and fall, switching Cdks on and off.'],
    extension: ['Irreversible transitions', 'Destroying cyclins makes the cycle a one-way ratchet: once a cyclin is degraded, its Cdk cannot simply switch back on, so the cell cannot slip back a step.'],
    checks: [
      { p: 'By the simple estimate, what percentage of cells are in a 1 h M phase of a 24 h cycle? Two decimals.', hint: '1/24.', num: 4.17, tol: 0.01, why: '4.17 %.' },
      { p: 'With the exponential age correction, what percentage is it? Two decimals.', hint: '2^(1/24) − 1.', num: 2.93, tol: 0.01, why: '2.93 %.' },
    ],
    qs: [
      nq('application', '10⁵ cells divide every 24 h. How many are there after 72 h, in units of 10⁵?', 8, 0, r`$2^3=8$.`, 'Cell cycle'),
      nq('application', 'The mitotic index of a 24 h cycle is 5 %. By the simple estimate, how long is mitosis, in minutes?', 72, 0.5, r`$0.05\times24\times60=72$.`, 'Mitotic index'),
      nq('application', 'A cyclin has a 5-minute half-life after synthesis stops. How long until it falls tenfold, in minutes? One decimal.', 16.6, 0.1, r`$5\log_210\approx16.6$.`, 'Cyclin'),
      mc('concept', 'What makes a Cdk active at the right time?', [
        ['Binding to a cyclin that is present only at that stage', 'Correct.'],
        ['A rise in the Cdk’s own level', 'Cdk levels are steady.'],
        ['DNA damage', 'That stops the cycle.'],
        ['Cytokinesis', 'That ends the cycle.'],
      ], 'Cyclins come and go.', 'Cyclin-dependent kinase'),
      mc('transfer', 'A cell with one chromosome not attached to the spindle stays in metaphase. Which control is acting?', [
        ['The spindle checkpoint', 'Correct.'],
        ['The G₁ checkpoint', 'That acts before S phase.'],
        ['The G₂ checkpoint', 'That acts before mitosis begins.'],
        ['G₀ arrest', 'That is exit from the cycle.'],
      ], 'Anaphase waits for every kinetochore.', 'Checkpoint'),
      mc('interpretation', 'In a growing culture, the share of cells in mitosis is smaller than t_M/T. Why?', [
        ['Growing populations have more young cells than old ones', 'Correct.'],
        ['Mitosis is faster than measured', 'The bias is in the age distribution.'],
        ['Cells skip mitosis', 'They do not.'],
        ['Mitotic cells die', 'Not implied.'],
      ], 'Daughters double the youngest age class.', 'Mitotic index'),
    ],
  },
  {
    id: 'cbio-u6-6-2',
    title: 'Mitosis and Cytokinesis',
    core: r`**Before mitosis.** In S phase each chromosome is copied into two **sister chromatids** held together by cohesin at the centromere. A human cell enters mitosis with 46 chromosomes and 92 chromatids, and its DNA content has doubled from 2C to 4C: about $4\times3.2\times10^9=12.8\times10^9$ base pairs.

**The stages.**
1. **Prophase**: chromosomes condense; the duplicated centrosomes move apart and the spindle starts to form.
2. **Prometaphase**: the nuclear envelope breaks down; spindle microtubules attach to **kinetochores** on each chromatid.
3. **Metaphase**: chromosomes line up at the metaphase plate, each sister attached to opposite poles.
4. **Anaphase**: cohesin is cut, and sisters are pulled to opposite poles as kinetochore microtubules shorten.
5. **Telophase**: nuclear envelopes re-form around the two sets, and chromosomes decondense.

**Cytokinesis.** In animal cells a **contractile ring** of actin and myosin II pinches the cell in two at a cleavage furrow. If the furrow’s circumference shrinks at 5 μm/min, a cell 20 μm across divides in about $\pi\times20/5\approx12.6$ minutes. Plant cells build a **cell plate** from Golgi vesicles between the daughter nuclei.

**Geometry of division.** Splitting a sphere into two equal spheres keeps the volume but not the surface: each daughter has diameter $D/2^{1/3}$ (15.9 μm from 20 μm), and the two together have $2^{1/3}\approx1.26$ times the surface, so about 26 % more membrane is needed.

**Prokaryotes** divide by binary fission: the chromosome is copied from one origin, the copies separate as the cell grows, and a ring of the tubulin-like protein FtsZ constricts the middle.`,
    terms: [
      ['Mitosis', 'Division of the nucleus into two genetically identical nuclei.'],
      ['Sister chromatid', 'One of the two identical copies of a replicated chromosome.'],
      ['Kinetochore', 'The protein structure at the centromere where spindle microtubules attach.'],
      ['Cytokinesis', 'Division of the cytoplasm into two cells.'],
      ['Contractile ring', 'The ring of actin and myosin that divides an animal cell.'],
    ],
    math: [
      [r`d_{\text{daughter}}=\frac{D}{2^{1/3}}`, 'Diameter of each of two equal daughter spheres.'],
      [r`\frac{A_{\text{daughters}}}{A_{\text{parent}}}=2^{1/3}`, 'Total surface after equal division.'],
    ],
    example: {
      title: 'Extra membrane',
      q: 'A spherical cell divides into two equal spheres. By how much must its total surface grow?',
      a: r`$2\times(1/2)^{2/3}=2^{1/3}\approx1.26$: about 26 % more.`,
    },
    pitfall: ['“Chromosome number doubles in S phase.”', 'S phase doubles the DNA and makes sister chromatids, but they count as one chromosome until they separate in anaphase.'],
    extension: ['What pulls chromosomes?', 'Kinetochores hold on to shrinking microtubule ends; the energy comes from GTP hydrolysis stored in the microtubule lattice, so depolymerisation itself can pull chromosomes with motors helping.'],
    checks: [
      { p: 'How many chromatids does a human cell have at metaphase?', hint: '46 chromosomes, each replicated.', num: 92, tol: 0, why: '46 × 2 = 92.' },
      { p: 'A 20 μm spherical cell divides into two equal spheres. What is each daughter’s diameter, in μm? Two decimals.', hint: 'D/2^(1/3).', num: 15.87, tol: 0.01, why: '20/1.26 ≈ 15.87 μm.' },
    ],
    qs: [
      nq('application', 'By what percentage must the total surface grow when a sphere divides into two equal spheres? Nearest whole number.', 26, 0.5, r`$2^{1/3}-1\approx0.26$.`, 'Cytokinesis'),
      nq('application', 'A diploid human cell in G₂ has 4C DNA, with C = 3.2 × 10⁹ bp. How many base pairs is that, in units of 10⁹? One decimal.', 12.8, 0.05, r`$4\times3.2=12.8$.`, 'Sister chromatid'),
      nq('application', 'A 20 μm cell’s furrow circumference shrinks at 5 μm/min. How long does cytokinesis take, in minutes? Two decimals.', 12.57, 0.01, r`$\pi\times20/5\approx12.57$.`, 'Contractile ring'),
      mc('concept', 'What triggers the separation of sister chromatids at anaphase?', [
        ['Cutting of the cohesin that holds them together', 'Correct.'],
        ['Breakdown of the nuclear envelope', 'That happens earlier.'],
        ['Condensation of the chromosomes', 'That happens in prophase.'],
        ['Formation of the cell plate', 'That is plant cytokinesis.'],
      ], 'Separase cleaves cohesin once the spindle checkpoint is satisfied.', 'Sister chromatid'),
      mc('transfer', 'A compound blocks actin–myosin contraction in dividing animal cells. What would you see?', [
        ['Cells with two nuclei, because cytokinesis fails', 'Correct.'],
        ['No mitosis at all', 'Mitosis uses microtubules.'],
        ['Cells with no nucleus', 'Nuclei still form.'],
        ['Faster division', 'Division stalls.'],
      ], 'The contractile ring needs actin and myosin.', 'Contractile ring'),
      mc('interpretation', 'A cell at metaphase has its chromosomes lined up, each sister attached to opposite poles. Why does this arrangement matter?', [
        ['It ensures each daughter receives one copy of every chromosome', 'Correct.'],
        ['It lets DNA replicate', 'Replication is over.'],
        ['It starts cytokinesis', 'That comes later.'],
        ['It breaks down the nuclear envelope', 'That happened in prometaphase.'],
      ], 'Bipolar attachment guarantees equal segregation.', 'Kinetochore'),
    ],
  },
  {
    id: 'cbio-u6-6-3',
    title: 'Apoptosis',
    core: r`**Programmed cell death.** **Apoptosis** is an orderly, energy-requiring way for a cell to die. The cell shrinks, its chromatin condenses, its DNA is cut between nucleosomes into a regular ladder, and it breaks into membrane-bound fragments that neighbouring cells engulf, without spilling its contents. **Necrosis**, by contrast, is accidental death: the cell swells and bursts, and its contents provoke inflammation.

**Why cells die on purpose.** Apoptosis sculpts the body in development: it removes the webbing between fingers and toes, the tadpole’s tail and many of the neurons first made. In adults it removes damaged or unneeded cells and balances division. A tissue stays the same size when division and death match: in a tissue of 10⁹ cells losing 2 % a day, 2 × 10⁷ cells die and must be replaced daily. If division outpaces death by 0.5 % a day, the tissue doubles in $\ln2/0.005\approx139$ days.

**Why it is rarely seen.** Apoptosis is quick: a cell is visibly dying for about an hour before it is cleared. With 10⁷ deaths a day in 10⁹ cells, only $10^7/24\approx4\times10^5$ cells, about 0.04 %, are apoptotic at any moment.

**The machinery.** Death is carried out by **caspases**, proteases made as inactive precursors. **Initiator caspases** activate **executioner caspases**, which cut hundreds of proteins; each step amplifies the last. In the **intrinsic pathway**, internal stress makes mitochondria release cytochrome c, controlled by the Bcl-2 family of proteins. In the **extrinsic pathway**, signals from other cells bind **death receptors** on the surface. Survival signals from neighbouring cells hold apoptosis back, so cells that end up in the wrong place die.`,
    terms: [
      ['Apoptosis', 'Programmed, orderly cell death that leaves no debris to cause inflammation.'],
      ['Necrosis', 'Accidental cell death in which the cell swells and bursts.'],
      ['Caspase', 'A protease that carries out apoptosis by cutting cellular proteins.'],
      ['Intrinsic pathway', 'Apoptosis triggered from inside, through the release of cytochrome c from mitochondria.'],
      ['Death receptor', 'A cell-surface receptor that triggers apoptosis when bound by its ligand.'],
    ],
    math: [
      [r`\frac{dN}{dt}=(b-d)N`, 'Net growth of a tissue with division rate b and death rate d.'],
      [r`N_{\text{visible}}=\text{death rate}\times\text{duration}`, 'Cells seen dying at any moment.'],
    ],
    example: {
      title: 'Turnover in a tissue',
      q: 'A tissue of 10⁹ cells loses 2 % per day by apoptosis. How many cells must divide daily to keep its size?',
      a: r`$0.02\times10^9=2\times10^7$ per day.`,
    },
    pitfall: ['“Apoptosis is a sign of damage.”', 'Apoptosis is part of normal development and tissue upkeep; billions of cells die this way every day in a healthy adult.'],
    extension: ['Caspases as a one-way switch', 'Because active caspases activate more caspases and destroy inhibitors, the pathway behaves like a switch with positive feedback: once past a threshold, the cell is committed.'],
    checks: [
      { p: 'A tissue of 10⁹ cells loses 2 % per day. How many cells die daily, in units of 10⁷?', hint: '0.02 × 10⁹.', num: 2, tol: 0, why: '2 × 10⁷.' },
      { p: 'Division exceeds death by 0.5 % per day (continuous rates). How many days does the tissue take to double? One decimal.', hint: 'ln 2/0.005.', num: 138.6, tol: 0.1, why: '138.6 days.' },
    ],
    qs: [
      nq('application', 'One initiator caspase activates 50 executioners, each of which activates 50 more targets. What is the total amplification?', 2500, 0, r`$50\times50=2500$.`, 'Caspase'),
      nq('application', '10⁷ of 10⁹ cells die each day, each visibly apoptotic for 1 hour. What percentage is apoptotic at any moment? Three decimals.', 0.042, 0.001, r`$10^7/24/10^9\approx0.042\%$.`, 'Apoptosis'),
      nq('application', 'Cells in a tadpole’s tail are removed with a half-life of 2 days. What percentage remains after 6 days? One decimal.', 12.5, 0.05, r`$0.5^3=12.5\%$.`, 'Apoptosis'),
      mc('concept', 'Which feature distinguishes apoptosis from necrosis?', [
        ['The cell breaks into membrane-bound fragments that neighbours engulf', 'Correct.'],
        ['The cell swells and bursts', 'That is necrosis.'],
        ['It provokes inflammation', 'Necrosis does.'],
        ['It needs no energy', 'Apoptosis needs ATP.'],
      ], 'Apoptosis is tidy.', 'Necrosis'),
      mc('transfer', 'A cell loses the survival signals it normally receives from its neighbours. What is likely to happen?', [
        ['It undergoes apoptosis', 'Correct.'],
        ['It divides faster', 'Survival signals do not drive division here.'],
        ['It becomes necrotic', 'Apoptosis is the programmed response.'],
        ['Nothing changes', 'Many cells depend on survival signals.'],
      ], 'Default death removes misplaced cells.', 'Apoptosis'),
      mc('interpretation', 'Mitochondria in a stressed cell release cytochrome c, and caspases become active. Which pathway is this?', [
        ['The intrinsic pathway', 'Correct.'],
        ['The extrinsic pathway', 'That starts at death receptors.'],
        ['Necrosis', 'Necrosis is not caspase-driven.'],
        ['Cytokinesis', 'Unrelated.'],
      ], 'Cytochrome c release marks the intrinsic route.', 'Intrinsic pathway'),
    ],
  },
{
    id: 'cbio-u6-6-4',
    title: 'Cancer and the Cell Cycle',
    core: r`**A disease of the controls.** Cancer is what happens when the machinery of the previous three topics fails: the checkpoints stop holding, the brakes come off, and a cell divides when it should not. Two kinds of gene are involved. A **proto-oncogene** normally drives division, and a single gain-of-function mutation turns it into an **oncogene** that drives it all the time. A **tumour suppressor** normally applies a brake, and it takes loss of both copies before the brake is gone. That asymmetry is why one mutated allele of *RAS* is enough and two damaged alleles of *RB* or *TP53* are needed.

**Counting the doublings.** A tumour of about 1 cm³ weighs roughly a gram and holds about $10^9$ cells. From one cell that is $\log_2 10^9\approx30$ doublings, so most of a tumour's life is invisible: at a doubling time of 100 days it takes $30\times100=3000$ days, about 8.2 years, to reach the size at which it can first be found. Only ten further doublings take it to $10^{12}$ cells, about a kilogram, which is roughly the limit a body tolerates. Growth is slow for a long time and then appears sudden.

**Why tumours grow slower than their cells divide.** Tumour cells often cycle in 2 days, yet the tumour doubles in 100. The difference is the **cell loss factor**: $1-\tfrac{2}{100}=98\,\%$ of the new cells die or leave. A treatment that raises cell loss from 98 % to 99 % halves the growth rate without touching the cell cycle at all.

**Why age matters so much.** If a cancer needs $k$ independent events, its incidence rises roughly as $t^{k-1}$. Incidence rising a hundredfold between 40 and 80 means $2^{k-1}=100$, so $k-1=\log_2 100\approx6.6$ and about seven events are needed. That is the quantitative form of the argument that cancer is a multi-step process, and it is why it is overwhelmingly a disease of later life.

This is cell biology rather than oncology: the aim here is to see the cell cycle through its failures. Nothing here is a statement about any individual's risk or treatment, which is a matter for a clinician.`,
    terms: [
      ['Proto-oncogene', 'A normal gene driving division, which one gain-of-function mutation turns into an oncogene.'],
      ['Oncogene', 'A mutated, overactive form of a proto-oncogene that drives division continuously.'],
      ['Tumour suppressor', 'A gene applying a brake on division; both copies must be lost before the brake is gone.'],
      ['Checkpoint', 'A control point that halts the cycle until a condition is met, such as repaired DNA.'],
      ['Cell loss factor', 'The share of newly made tumour cells that die or leave rather than add to the tumour.'],
    ],
    math: [
      [r`n=\log_2 N`, 'Doublings needed to reach N cells from one.'],
      [r`\phi=1-\frac{T_{\text{pot}}}{T_{\text{d}}}`, 'Cell loss factor from the potential and actual doubling times.'],
    ],
    example: {
      title: 'How long unseen',
      q: 'A tumour doubles every 100 days. How long to reach 10⁹ cells from one?',
      a: r`$30\times100=3000$ days, about 8.2 years.`,
    },
    pitfall: ['“A tumour found today started growing recently.”', 'Thirty of its forty doublings happened before it could be detected at all.'],
    extension: ['Why two hits are hard to see', 'Because a tumour suppressor needs both alleles lost, inherited cancer syndromes are those in which one allele is already missing in every cell, which turns a two-event problem into a one-event problem.'],
    checks: [
      { p: 'How many doublings take one cell to the 10⁹ cells of a 1 cm³ tumour? One decimal.', hint: 'Take a base-2 logarithm.', num: 29.9, tol: 0.1, why: 'log₂10⁹ = 29.9.' },
      { p: 'At a doubling time of 100 days, how many years do 30 doublings take? Two decimals.', hint: '3000 days in years.', num: 8.21, tol: 0.02, why: '3000/365.25 = 8.21 years.' },
    ],
    qs: [
      nq('application', 'How many further doublings take a tumour from 10⁹ to 10¹² cells? Two decimals.', 9.97, 0.02, r`$\log_2 1000=9.97$.`, 'Checkpoint'),
      nq('application', 'Incidence rises a hundredfold between 40 and 80 and goes as t^(k−1). What is k? Two decimals.', 7.64, 0.02, r`$2^{k-1}=100$ gives $k=1+\log_2 100=7.64$.`, 'Tumour suppressor'),
      nq('application', 'Tumour cells cycle in 2 days but the tumour doubles in 100. What percentage of new cells is lost?', 98, 0.5, r`$1-2/100=0.98$.`, 'Cell loss factor'),
      mc('concept', 'Why does one mutated allele turn a proto-oncogene into a driver, while a tumour suppressor needs both alleles lost?', [
        ['An oncogene gains an activity, which one allele can supply; a suppressor loses one, which the other allele still provides', 'Correct.'],
        ['Proto-oncogenes are present in one copy', 'They are present in two, like other genes.'],
        ['Tumour suppressors mutate more slowly', 'The rate is not the point.'],
        ['Only oncogenes are expressed', 'Both kinds are.'],
      ], 'A gain of function is dominant; a loss of function is recessive at the level of the cell.', 'Proto-oncogene'),
      mc('transfer', 'A drug raises the cell loss factor from 98 % to 99 % and leaves the cell cycle untouched. What happens to the tumour?', [
        ['Its doubling time doubles, from 100 to 200 days', 'Correct: the net gain per cycle halves.'],
        ['Nothing, because the cells still divide as fast', 'Growth is the difference between division and loss.'],
        ['It shrinks immediately', 'Loss still does not exceed production.'],
        ['Its cells cycle twice as slowly', 'The cycle is untouched.'],
      ], 'Net growth is production minus loss, so doubling the loss of the net halves the rate.', 'Cell loss factor'),
      mc('interpretation', 'What does the estimate of about seven events imply about screening for a single mutation?', [
        ['A single driver mutation is weak evidence on its own, because several more are needed', 'Correct.'],
        ['One mutation is enough to predict cancer', 'The multi-step estimate says otherwise.'],
        ['Screening cannot work at all', 'It can, but a single marker is a weak one.'],
        ['The seven events must happen in a fixed order', 'The model assumes independence, not order.'],
      ], 'The exponent counts how many independent events the incidence curve implies.', 'Oncogene'),
    ],
  },
];
