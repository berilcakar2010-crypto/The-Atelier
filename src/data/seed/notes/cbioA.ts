import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Cell Biology Units 1–3: cell organisation, membrane dynamics and
 * molecular transport.
 * Constants: R = 8.314 J/(mol K), F = 96 485 C/mol, N_A = 6.022 × 10²³ /mol,
 * k_B = 1.381 × 10⁻²³ J/K, e = 1.602 × 10⁻¹⁹ C, g = 9.81 m/s².
 */
export const cbioA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cbio-u1-1-1',
    title: 'Prokaryotic and Eukaryotic Cells',
    core: r`**Two plans for a cell.** Every cell has a plasma membrane, cytoplasm, ribosomes and DNA. **Prokaryotes** (bacteria and archaea) keep their DNA in a **nucleoid** without a membrane and usually have a cell wall. **Eukaryotes** (protists, fungi, plants and animals) have a nucleus and a set of membrane-bound **organelles**, and a cytoskeleton.

**Size.** A rod-shaped bacterium such as *E. coli* is about 1 μm wide and 2 μm long: treated as a cylinder its volume is $\pi(0.5)^2\times2\approx1.57$ μm³, about 1.6 femtolitres. A spherical animal cell 20 μm across has $\tfrac43\pi(10)^3\approx4190$ μm³, some 2700 times more.

**Counting molecules.** Small volumes make concentrations grainy. One molecule in 1 μm³ (1 fL) is
$$c=\frac{1}{N_AV}=\frac{1}{6.022\times10^{23}\times10^{-15}\ \text{L}}\approx1.66\ \text{nM}.$$
So a protein at 1 nM is present as only one or two copies in a bacterium, while the 20 000 or so ribosomes of a fast-growing *E. coli* are at about 21 μM.

**Packing DNA.** The 4.6 million base-pair *E. coli* chromosome is $4.6\times10^6\times0.34$ nm ≈ 1.56 mm long, nearly 800 times the cell’s length, so it is supercoiled and folded by proteins. Eukaryotes wrap DNA around histones into chromatin inside the nucleus.

**Why compartments?** Diffusion mixes a bacterium in milliseconds, but a large cell needs compartments to keep incompatible reactions apart, concentrate enzymes and their substrates, and move materials in a directed way.`,
    terms: [
      ['Prokaryote', 'A cell without a nucleus or membrane-bound organelles: a bacterium or archaeon.'],
      ['Eukaryote', 'A cell with a nucleus and membrane-bound organelles.'],
      ['Nucleoid', 'The region of a prokaryotic cell that holds its DNA, without a membrane.'],
      ['Concentration', 'Amount of substance per volume; one molecule per femtolitre is about 1.66 nM.'],
      ['Compartmentalisation', 'The division of a cell into membrane-bound spaces with different contents.'],
    ],
    math: [
      [r`V_{\text{cyl}}=\pi r^2L,\qquad V_{\text{sph}}=\tfrac43\pi r^3`, 'Volumes of rods and spheres.'],
      [r`c=\frac{n}{N_AV}`, 'Concentration of n molecules in volume V.'],
    ],
    example: {
      title: 'Ribosomes in a bacterium',
      q: 'An E. coli cell of 1.57 μm³ holds 20 000 ribosomes. What is their concentration?',
      a: r`$20\,000/(6.022\times10^{23}\times1.57\times10^{-15}\ \text{L})\approx2.1\times10^{-5}$ M, about 21 μM.`,
    },
    pitfall: ['“Prokaryotes have no internal organisation.”', 'Bacteria lack membrane-bound organelles but have a cytoskeleton of their own, organised nucleoids and protein-bounded microcompartments.'],
    extension: ['Archaea', 'Archaea look like bacteria but are a separate domain: their membranes use ether-linked lipids, and their machinery for copying and reading DNA resembles that of eukaryotes.'],
    checks: [
      { p: 'What is the volume of a 1 μm × 2 μm cylindrical bacterium, in μm³? Two decimals.', hint: 'πr²L with r = 0.5 μm.', num: 1.57, tol: 0.005, why: 'π × 0.25 × 2 ≈ 1.571 μm³.' },
      { p: 'How many times larger is a 20 μm spherical cell than that bacterium? Nearest whole number.', hint: '(4/3)π10³ ÷ 1.571.', num: 2667, tol: 1, why: '4188.8/1.5708 ≈ 2667.' },
    ],
    qs: [
      nq('application', 'How long is the 4.6 × 10⁶ bp E. coli chromosome at 0.34 nm per base pair, in mm? Two decimals.', 1.56, 0.01, r`$4.6\times10^6\times0.34\times10^{-9}$ m ≈ 1.564 mm.`, 'Nucleoid'),
      nq('application', 'What concentration does one molecule in 1 μm³ correspond to, in nM? Two decimals.', 1.66, 0.01, r`$1/(6.022\times10^{23}\times10^{-15})\approx1.66\times10^{-9}$ M.`, 'Concentration'),
      nq('application', 'What is the concentration of 20 000 ribosomes in a 1.571 μm³ cell, in μM? One decimal.', 21.1, 0.1, r`$20\,000\times1.66/1.571$ nM ≈ 21.1 μM.`, 'Concentration'),
      mc('concept', 'What do all cells, prokaryotic and eukaryotic, have in common?', [
        ['A plasma membrane, ribosomes and DNA', 'Correct.'],
        ['A nucleus', 'Prokaryotes have none.'],
        ['Mitochondria', 'Prokaryotes have none.'],
        ['A cell wall', 'Animal cells have none.'],
      ], 'These are the universal parts of a cell.', 'Prokaryote'),
      mc('transfer', 'A transcription factor is present at 1 nM in a bacterium of about 1 μm³. What does this mean in practice?', [
        ['Each cell has only one or two copies, so chance matters', 'Correct.'],
        ['Each cell has about a million copies', 'That would be about a millimolar.'],
        ['The factor cannot be present at all', 'One or two copies is possible.'],
        ['Its concentration is the same in every cell', 'With so few copies it varies from cell to cell.'],
      ], 'One molecule per femtolitre is about 1.66 nM.', 'Concentration'),
      mc('interpretation', 'Two incompatible reactions, building and breaking down fatty acids, run in the same cell without cancelling out. What best explains this?', [
        ['They are kept in different compartments', 'Correct.'],
        ['They use the same enzyme', 'They use different enzymes.'],
        ['The cell has no DNA for one of them', 'Both are encoded.'],
        ['Diffusion is too slow to mix the cytosol', 'Small molecules mix quickly.'],
      ], 'Compartments separate opposing pathways.', 'Compartmentalisation'),
    ],
  },
  {
    id: 'cbio-u1-1-2',
    title: 'Microscopy and Cell Fractionation',
    core: r`**Resolution.** Two points can be told apart only if they are farther apart than the diffraction limit. By the **Rayleigh criterion**
$$d=\frac{0.61\,\lambda}{\mathrm{NA}},$$
about 218 nm for 500 nm light and an oil-immersion objective of numerical aperture 1.4. The total magnification is the objective’s times the eyepiece’s (40 × 10 = 400); magnifying beyond what the resolution supports adds no detail.

**Kinds of microscopy.** Phase-contrast and differential-interference-contrast microscopes show living, unstained cells. **Fluorescence** microscopy tags molecules with fluorescent proteins or dyes; confocal microscopes reject out-of-focus light to build sharp optical sections. **Electron microscopes** use electrons, whose wavelengths are thousands of times shorter than light’s, to reach nanometre detail in fixed samples.

**Cell fractionation.** To study organelles, cells are broken open and the homogenate is spun in a centrifuge. The force is measured as the **relative centrifugal force**,
$$\text{RCF}=\frac{\omega^2r}{g}\approx1.118\times10^{-5}\,r_{\text{cm}}\,(\text{rpm})^2,$$
about 1000 g at 3000 rpm and 10 cm. In **differential centrifugation** larger, denser particles pellet first: nuclei at about 1000 g, mitochondria near 10 000 g, small membrane vesicles (microsomes) near 100 000 g, and ribosomes and large complexes after hours at higher force.

**Sedimentation.** A particle settles at $v=s\,\omega^2r$, where $s$ is its **sedimentation coefficient** in svedbergs (1 S = 10⁻¹³ s). A 70 S ribosome at 100 000 g moves about $70\times10^{-13}\times9.81\times10^5\approx6.9$ μm/s, so it needs about 24 minutes to fall 1 cm.`,
    terms: [
      ['Resolution', 'The smallest distance at which two points can be distinguished.'],
      ['Numerical aperture', 'A measure of the range of angles a lens collects, NA = n sin θ.'],
      ['Relative centrifugal force', 'Centrifugal acceleration expressed in multiples of g.'],
      ['Differential centrifugation', 'Separating particles by spinning at increasing speeds, so larger ones pellet first.'],
      ['Sedimentation coefficient', 'Sedimentation speed per unit centrifugal acceleration, in svedbergs.'],
    ],
    math: [
      [r`d=\frac{0.61\,\lambda}{\mathrm{NA}}`, 'Rayleigh resolution.'],
      [r`\text{RCF}=1.118\times10^{-5}\,r_{\text{cm}}\,\text{rpm}^2`, 'Relative centrifugal force.'],
      [r`v=s\,\omega^2r`, 'Sedimentation speed.'],
    ],
    example: {
      title: 'Spinning down mitochondria',
      q: 'A rotor has radius 10 cm. What speed gives 10 000 g?',
      a: r`$\text{rpm}=\sqrt{10\,000/(1.118\times10^{-5}\times10)}\approx9460$ rpm.`,
    },
    pitfall: ['“RCF is the same as rpm.”', 'The force grows with the radius and the square of the speed, so the same rpm gives different forces in different rotors; protocols should state g.'],
    extension: ['Density gradients', 'In a sucrose or caesium chloride gradient, particles stop where their density matches the medium, separating organelles of similar size but different density.'],
    checks: [
      { p: 'What is the Rayleigh resolution for 500 nm light with NA 1.4, in nm? Nearest whole number.', hint: '0.61λ/NA.', num: 218, tol: 1, why: '305/1.4 ≈ 217.9 nm.' },
      { p: 'What RCF does 3000 rpm give at a radius of 10 cm? Nearest whole number.', hint: '1.118 × 10⁻⁵ × r × rpm².', num: 1006, tol: 1, why: '1.118 × 10⁻⁵ × 10 × 9 × 10⁶ ≈ 1006 g.' },
    ],
    qs: [
      nq('application', 'What speed gives 100 000 g at a radius of 8 cm, in rpm? Nearest 10.', 33440, 10, r`$\sqrt{10^5/(1.118\times10^{-5}\times8)}\approx33\,440$.`, 'Relative centrifugal force'),
      nq('application', 'What is the total magnification of a 40× objective with a 10× eyepiece?', 400, 0, r`$40\times10=400$.`, 'Resolution'),
      nq('application', 'How long does a 70 S particle take to sediment 1 cm at a constant 100 000 g, in minutes? One decimal.', 24.3, 0.1, r`$v=70\times10^{-13}\times9.81\times10^5$ m/s; $0.01/v\approx1456$ s.`, 'Sedimentation coefficient'),
      mc('concept', 'Why can’t a light microscope show individual ribosomes, however strong its lenses?', [
        ['Its resolution is limited by the wavelength of light to about 200 nm', 'Correct.'],
        ['Ribosomes are transparent', 'Stains or labels could fix that, not the limit.'],
        ['Its magnification is too low', 'Magnification does not add detail beyond the limit.'],
        ['Ribosomes move too fast', 'Fixed ribosomes still cannot be resolved.'],
      ], 'Diffraction sets the limit.', 'Resolution'),
      mc('transfer', 'You want to collect mitochondria free of nuclei. What do you do?', [
        ['Spin at about 1000 g, keep the supernatant, then spin it at about 10 000 g', 'Correct.'],
        ['Spin straight at 100 000 g and keep the pellet', 'Everything would pellet together.'],
        ['Spin at 1000 g and keep the pellet', 'That is mostly nuclei.'],
        ['Use a light microscope to pick them out', 'Far too slow and imprecise.'],
      ], 'Differential centrifugation removes larger particles first.', 'Differential centrifugation'),
      mc('interpretation', 'Two rotors run at the same rpm, one of radius 5 cm and one of 15 cm. How do the forces compare?', [
        ['The larger rotor gives three times the force', 'Correct.'],
        ['They are the same', 'RCF depends on radius.'],
        ['The smaller rotor gives three times the force', 'RCF grows with radius.'],
        ['The larger rotor gives nine times the force', 'Force is linear in radius.'],
      ], 'RCF ∝ r × rpm².', 'Relative centrifugal force'),
    ],
  },
  {
    id: 'cbio-u1-1-3',
    title: 'Organelles',
    core: r`**The nucleus** holds the chromosomes inside a double membrane, the **nuclear envelope**, pierced by nuclear pores. A typical vertebrate cell has a few thousand pores, each passing up to about a thousand molecules a second. A nucleus 6 μm across is $\tfrac43\pi(3)^3\approx113$ μm³, about 2 % of a 5000 μm³ liver cell.

**The endomembrane system.** The **endoplasmic reticulum** (ER) is a continuous network of membrane: the rough ER carries ribosomes that make secreted and membrane proteins; the smooth ER makes lipids and stores Ca²⁺. The **Golgi apparatus** modifies and sorts proteins and lipids and sends them on in vesicles. **Lysosomes** digest material in an acidic interior (pH about 4.5 against 7.2 in the cytosol, so about 500 times the H⁺ concentration). **Peroxisomes** break down fatty acids and toxic peroxides.

**Energy organelles.** **Mitochondria**, bounded by two membranes with a folded inner membrane (cristae), make most of a cell’s ATP; liver cells devote roughly a fifth of their volume to them. **Chloroplasts** capture light in plants and algae.

**Endosymbiosis.** Mitochondria and chloroplasts have their own small circular genomes (human mitochondrial DNA is 16 569 bp), their own ribosomes, and divide by fission: evidence that they descend from bacteria taken up by an ancestral cell. A cell with 1000 mitochondria, each with 5 copies of the genome, carries about 83 million base pairs of mitochondrial DNA.

**Other structures.** Vacuoles store water and solutes in plant cells; the **cytoskeleton** organises and moves organelles; centrosomes organise microtubules.`,
    terms: [
      ['Nuclear envelope', 'The double membrane around the nucleus, crossed by nuclear pores.'],
      ['Endoplasmic reticulum', 'A network of membranes where secreted and membrane proteins and lipids are made.'],
      ['Golgi apparatus', 'Stacks of membranes that modify, sort and ship proteins and lipids.'],
      ['Lysosome', 'An acidic organelle that digests macromolecules.'],
      ['Mitochondrion', 'The double-membrane organelle that makes most of the cell’s ATP.'],
    ],
    math: [
      [r`V=\tfrac{\pi}{6}d^3`, 'Volume of a sphere of diameter d.'],
      [r`\frac{[\mathrm H^+]_1}{[\mathrm H^+]_2}=10^{\,\mathrm{pH}_2-\mathrm{pH}_1}`, 'Ratio of hydrogen-ion concentrations.'],
    ],
    example: {
      title: 'How many mitochondria?',
      q: 'A 5000 μm³ liver cell is 22 % mitochondria by volume, and each mitochondrion is about 0.5 μm³. Roughly how many does it have?',
      a: r`$0.22\times5000/0.5=2200$.`,
    },
    pitfall: ['“The Golgi makes proteins.”', 'Proteins are made by ribosomes, on the rough ER for the secretory pathway; the Golgi modifies and sorts them.'],
    extension: ['Contact sites', 'Organelles touch: the ER forms contact sites with mitochondria, the plasma membrane and other organelles, where lipids and Ca²⁺ pass directly without vesicles.'],
    checks: [
      { p: 'A 5000 μm³ cell is 22 % mitochondria, each 0.5 μm³. How many mitochondria is that?', hint: 'Volume share ÷ volume each.', num: 2200, tol: 0.5, why: '1100/0.5 = 2200.' },
      { p: 'What percentage of a 5000 μm³ cell is a 6 μm nucleus? Two decimals.', hint: '(π/6)6³ ÷ 5000.', num: 2.26, tol: 0.01, why: '113.1/5000 ≈ 2.26 %.' },
    ],
    qs: [
      nq('application', 'How many times higher is [H⁺] in a lysosome at pH 4.5 than in cytosol at pH 7.2? Nearest whole number.', 501, 1, r`$10^{2.7}\approx501$.`, 'Lysosome'),
      nq('application', 'A cell has 1000 mitochondria with 5 genome copies each, of 16 569 bp. How many base pairs is that, in millions? One decimal.', 82.8, 0.1, r`$1000\times5\times16\,569=82.8\times10^6$.`, 'Mitochondrion'),
      nq('application', '3000 nuclear pores each pass 1000 molecules per second. How many molecules cross per minute, in units of 10⁸? One decimal.', 1.8, 0.01, r`$3000\times1000\times60=1.8\times10^8$.`, 'Nuclear envelope'),
      mc('concept', 'Where are proteins destined for secretion made?', [
        ['On ribosomes bound to the rough ER', 'Correct.'],
        ['In the Golgi apparatus', 'The Golgi modifies and sorts them.'],
        ['In lysosomes', 'Lysosomes digest.'],
        ['On free ribosomes in the nucleus', 'Translation happens in the cytoplasm.'],
      ], 'Secretory proteins enter the ER as they are made.', 'Endoplasmic reticulum'),
      mc('transfer', 'Cells that secrete large amounts of protein have an unusually large…', [
        ['Rough ER and Golgi apparatus', 'Correct.'],
        ['Nucleolus only', 'It makes ribosomes, not the whole pathway.'],
        ['Set of peroxisomes', 'They handle fatty acids and peroxides.'],
        ['Central vacuole', 'That is a plant storage organelle.'],
      ], 'Secretion runs through the ER and Golgi.', 'Golgi apparatus'),
      mc('interpretation', 'An antibiotic that blocks bacterial ribosomes also slows protein synthesis inside mitochondria, but not in the cytosol. What does this support?', [
        ['Mitochondria descend from bacteria (endosymbiosis)', 'Correct.'],
        ['Mitochondria make all the cell’s proteins', 'Most are made in the cytosol.'],
        ['Cytosolic ribosomes are bacterial', 'They are not affected.'],
        ['Antibiotics enter only mitochondria', 'Not the point.'],
      ], 'Mitochondrial ribosomes resemble bacterial ones.', 'Mitochondrion'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cbio-u2-2-1',
    title: 'Lipid Bilayers',
    core: r`**Amphipathic lipids.** Phospholipids have a polar head (phosphate with choline, serine, ethanolamine or inositol) and two hydrophobic fatty-acid tails. In water they assemble spontaneously into a **bilayer**, tails inside, because hiding the tails from water raises the entropy of the surrounding water: the **hydrophobic effect**. Bilayers close on themselves into sealed compartments.

**Dimensions.** Each lipid occupies about 0.65 nm² of surface, and the hydrophobic core is about 3 nm thick (about 5 nm with the heads). A spherical cell 10 μm across has $4\pi(5\ \mu\text{m})^2\approx314$ μm² of surface, so its bilayer holds about $2\times314/0.65\times10^{-6}\approx9.7\times10^8$ lipids. A 100 nm vesicle has about 87 000.

**A bilayer is a capacitor.** The thin hydrophobic core separates conducting solutions, so a membrane stores charge. With a core of dielectric constant about 2 and thickness 3 nm,
$$C=\frac{\varepsilon_0\varepsilon_r}{d}\approx0.59\ \mu\text{F/cm}^2,$$
close to the measured value of about 1 μF/cm² for cell membranes.

**History.** In 1925 Gorter and Grendel extracted the lipids of red blood cells and found that, spread as a monolayer, they covered about twice the cells’ surface: the first evidence for a bilayer.

**Asymmetry.** The two leaflets differ: in animal cells phosphatidylserine faces the cytosol, and glycolipids face outwards. Lipids rarely flip from one leaflet to the other on their own; enzymes called flippases move them.`,
    terms: [
      ['Phospholipid bilayer', 'Two layers of phospholipids with their tails facing each other, the basis of every membrane.'],
      ['Amphipathic', 'Having both a hydrophilic and a hydrophobic part.'],
      ['Hydrophobic effect', 'The tendency of non-polar groups to cluster in water, driven by the entropy of water.'],
      ['Membrane capacitance', 'The charge a membrane stores per volt, about 1 μF/cm².'],
      ['Leaflet', 'One of the two layers of a lipid bilayer.'],
    ],
    math: [
      [r`N_{\text{lipid}}=\frac{2A}{a_{\text{lipid}}}`, 'Lipids in a bilayer of area A (a ≈ 0.65 nm² each).'],
      [r`C=\frac{\varepsilon_0\varepsilon_r}{d}`, 'Capacitance per area of a thin dielectric layer.'],
    ],
    example: {
      title: 'Lipids in a cell',
      q: 'How many lipids are in the plasma membrane of a spherical cell 10 μm across?',
      a: r`Area $4\pi(5)^2\approx314$ μm²; $2\times314/(0.65\times10^{-6})\approx9.7\times10^8$.`,
    },
    pitfall: ['“The bilayer is held together by covalent bonds.”', 'No bonds join the lipids; the hydrophobic effect and weak attractions hold the bilayer together, which is why it is fluid and self-sealing.'],
    extension: ['Why a bilayer, not a micelle?', 'Single-tailed lipids are cone-shaped and pack into spherical micelles; two-tailed phospholipids are roughly cylindrical and pack into flat sheets, which close into vesicles.'],
    checks: [
      { p: 'How many lipids are in the bilayer of a 10 μm spherical cell (0.65 nm² each), in units of 10⁸? One decimal.', hint: '2 × 4πr²/a.', num: 9.7, tol: 0.05, why: '628.3 μm²/0.65 × 10⁻⁶ μm² ≈ 9.67 × 10⁸.' },
      { p: 'Lipids from cells with total surface 50 cm² are spread as a monolayer. What area do they cover, in cm²?', hint: 'A bilayer has two leaflets.', num: 100, tol: 0, why: 'Twice the surface: 100 cm².' },
    ],
    qs: [
      nq('application', 'What is the capacitance of a 3 nm core with dielectric constant 2, in μF/cm²? Two decimals.', 0.59, 0.01, r`$8.854\times10^{-12}\times2/3\times10^{-9}=5.9\times10^{-3}$ F/m².`, 'Membrane capacitance'),
      nq('application', 'At 750 g/mol per lipid, what is the mass of 9.67 × 10⁸ lipids, in pg? One decimal.', 1.2, 0.05, r`$9.67\times10^8\times750/6.022\times10^{23}\approx1.2\times10^{-12}$ g.`, 'Phospholipid bilayer'),
      nq('application', 'A 100 nm vesicle has a bilayer 5 nm thick. Counting both leaflets at 0.65 nm² per lipid, how many lipids does it hold, in thousands? Nearest whole number.', 87, 0.5, r`Outer $4\pi(50)^2$ plus inner $4\pi(45)^2$ nm², ÷ 0.65 ≈ 87 500.`, 'Leaflet'),
      mc('concept', 'What drives phospholipids to form a bilayer in water?', [
        ['The hydrophobic effect: hiding the tails from water', 'Correct.'],
        ['Covalent bonds between the heads', 'There are none.'],
        ['ATP hydrolysis', 'Bilayers form spontaneously.'],
        ['Attraction between the tails and water', 'Tails avoid water.'],
      ], 'The entropy of water favours buried tails.', 'Hydrophobic effect'),
      mc('transfer', 'A detergent with one hydrocarbon tail and a large polar head is added to membranes. What happens?', [
        ['It forms micelles and dissolves the membrane into lipid–detergent micelles', 'Correct.'],
        ['It strengthens the bilayer', 'It disrupts it.'],
        ['It forms a second bilayer outside the first', 'Cone-shaped molecules make micelles.'],
        ['Nothing, detergents do not mix with lipids', 'They mix readily.'],
      ], 'Single-tailed amphipathic molecules form micelles.', 'Amphipathic'),
      mc('interpretation', 'Gorter and Grendel found that red-cell lipids, spread as a monolayer, covered twice the cells’ surface. What did they conclude?', [
        ['The membrane is a lipid bilayer', 'Correct.'],
        ['The membrane is a monolayer', 'Then the ratio would be one.'],
        ['Red cells have two membranes', 'They have one plasma membrane.'],
        ['Lipids are only half the membrane', 'Not what the ratio shows.'],
      ], 'Two leaflets give twice the area.', 'Phospholipid bilayer'),
    ],
  },
  {
    id: 'cbio-u2-2-2',
    title: 'Membrane Proteins',
    core: r`**Kinds of membrane protein.** **Integral proteins** are embedded in the bilayer, usually crossing it (transmembrane proteins); they can be removed only with detergents. **Peripheral proteins** attach to integral proteins or to lipid heads and come off with salt or pH changes. Some proteins are tethered by covalently attached lipids.

**Crossing the bilayer.** The commonest transmembrane segment is an **α-helix** of about 20 mostly hydrophobic residues: each residue rises 0.15 nm, so 20 span the 3 nm core. Hydropathy plots average a hydrophobicity scale over a window of about 19 residues; long stretches with a high average mark likely transmembrane helices. Bacterial outer membranes and mitochondria also use **β-barrels**.

**Topology.** Each transmembrane helix switches the side of the membrane. A protein with $n$ helices whose N-terminus is in the cytosol has its C-terminus in the cytosol if $n$ is even and outside if $n$ is odd; with 12 helices it has 6 loops on each side, the first outside.

**Crowding.** Membranes are about half protein by mass. With a 50 kDa protein and 0.75 kDa lipids, that is about 67 lipids per protein. If a quarter of the area is protein and each protein takes 20 nm², there are about 12 500 proteins per μm².

**Functions.** Membrane proteins transport, receive signals, catalyse reactions, join cells together and anchor the cytoskeleton. Carbohydrates attached on the outer face (the glycocalyx) take part in recognition.`,
    terms: [
      ['Integral protein', 'A protein embedded in the bilayer, removable only with detergents.'],
      ['Peripheral protein', 'A protein bound loosely to the membrane surface.'],
      ['Transmembrane helix', 'An α-helix of about 20 hydrophobic residues spanning the bilayer.'],
      ['Hydropathy plot', 'A plot of average hydrophobicity along a sequence, used to find transmembrane segments.'],
      ['Topology', 'Which parts of a membrane protein face each side of the membrane.'],
    ],
    math: [
      [r`L=n\times0.15\ \text{nm}`, 'Length of an α-helix of n residues.'],
      [r`\frac{N_{\text{lipid}}}{N_{\text{protein}}}=\frac{M_{\text{protein}}}{M_{\text{lipid}}}\ \text{(equal masses)}`, 'Lipids per protein when the masses are equal.'],
    ],
    example: {
      title: 'Spanning the core',
      q: 'How many residues does an α-helix need to cross a 3 nm hydrophobic core?',
      a: r`$3/0.15=20$ residues.`,
    },
    pitfall: ['“Peripheral proteins sit inside the bilayer.”', 'Peripheral proteins sit on the surface; only integral proteins enter the hydrophobic core.'],
    extension: ['Charged residues and the positive-inside rule', 'Positively charged residues cluster on the cytosolic side of transmembrane proteins. Moving them can flip a protein’s topology, which shows how strongly they set its orientation.'],
    checks: [
      { p: 'How many residues does an α-helix need to span 3.0 nm?', hint: '0.15 nm per residue.', num: 20, tol: 0, why: '3/0.15 = 20.' },
      { p: 'A membrane is half protein by mass. With 50 kDa proteins and 0.75 kDa lipids, how many lipids are there per protein? Nearest whole number.', hint: '50/0.75.', num: 67, tol: 0.5, why: '66.7 ≈ 67.' },
    ],
    qs: [
      nq('application', 'A 10-residue window has hydropathy values 4.5, 4.5, 4.5, 3.8, 3.8, 3.8, 4.2, 4.2, 1.8 and −0.4. What is the average? Two decimals.', 3.47, 0.01, r`Sum 34.7 ÷ 10.`, 'Hydropathy plot'),
      nq('application', 'A protein has 12 transmembrane helices and its N-terminus in the cytosol. How many of its loops are outside the cell?', 6, 0, r`Loops alternate outside, inside, …: 11 loops, 6 of them outside.`, 'Topology'),
      nq('application', 'A quarter of a membrane’s area is protein, 20 nm² per protein. How many proteins are there per μm²?', 12500, 1, r`$0.25\times10^6/20=12\,500$.`, 'Integral protein'),
      mc('concept', 'Which treatment removes a peripheral protein but not an integral one?', [
        ['A high-salt wash', 'Correct.'],
        ['A detergent', 'Detergents release integral proteins too.'],
        ['Boiling in organic solvent', 'That destroys the whole membrane.'],
        ['Nothing distinguishes them', 'Salt does.'],
      ], 'Peripheral proteins are held by weak ionic bonds.', 'Peripheral protein'),
      mc('transfer', 'A hydropathy plot of a new protein shows seven peaks of about 20 hydrophobic residues. What is a reasonable hypothesis?', [
        ['It has seven transmembrane helices', 'Correct.'],
        ['It is a soluble enzyme', 'Unlikely with so many hydrophobic stretches.'],
        ['It is a peripheral protein', 'Those lack transmembrane segments.'],
        ['It is a β-barrel with seven strands', 'β-strands are shorter and alternate.'],
      ], 'Twenty-residue hydrophobic stretches mark helices.', 'Hydropathy plot'),
      mc('interpretation', 'A protein with an odd number of transmembrane helices has its N-terminus outside the cell. Where is its C-terminus?', [
        ['In the cytosol', 'Correct.'],
        ['Outside the cell', 'That needs an even number.'],
        ['Inside the bilayer', 'Termini lie in solution.'],
        ['It cannot be predicted', 'Each helix switches the side.'],
      ], 'Odd crossings end on the opposite side.', 'Topology'),
    ],
  },
  {
    id: 'cbio-u2-2-3',
    title: 'Membrane Fluidity',
    core: r`**The fluid mosaic.** Lipids and many proteins move sideways in the plane of the membrane. Lateral diffusion is a two-dimensional random walk, with mean-square displacement
$$\langle r^2\rangle=4Dt.$$
A lipid with $D\approx1$ μm²/s wanders about $\sqrt{4\times1\times10}\approx6.3$ μm in 10 s; a membrane protein with $D=0.1$ μm²/s needs about 250 s to move 10 μm. In water, a protein of radius 2 nm would diffuse much faster: the Stokes–Einstein relation $D=k_BT/(6\pi\eta r)$ gives about 109 μm²/s at 298 K.

**Measuring it.** In **fluorescence recovery after photobleaching** (FRAP) a laser bleaches a spot and fluorescence returns as unbleached molecules diffuse in. The speed of recovery gives $D$; the level it recovers to gives the **mobile fraction**: if a spot drops to 20 % and recovers to 80 %, the mobile fraction is $(80-20)/(100-20)=75\%$. Immobile molecules are held by the cytoskeleton or by protein complexes. Cell-fusion experiments (Frye and Edidin, 1970) first showed proteins mixing between fused mouse and human cells.

**What sets fluidity.** Short tails and **unsaturated** tails, whose cis double bonds kink them, pack loosely and keep membranes fluid; long, saturated tails pack tightly. Warming increases fluidity. **Cholesterol** buffers it: it stiffens fluid membranes but stops tight packing at low temperatures. Organisms adjust their lipids to keep fluidity constant as temperature changes (homeoviscous adaptation).

**Temperature dependence.** Diffusion follows an Arrhenius law. With an activation energy of 40 kJ/mol, warming from 27 °C to 37 °C raises $D$ by $e^{(E_a/R)(1/300.15-1/310.15)}\approx1.68$ times.`,
    terms: [
      ['Lateral diffusion', 'Random movement of molecules in the plane of the membrane.'],
      ['Fluidity', 'How freely membrane lipids and proteins move.'],
      ['FRAP', 'Fluorescence recovery after photobleaching, a way to measure diffusion in membranes.'],
      ['Mobile fraction', 'The share of molecules free to diffuse, from the level of FRAP recovery.'],
      ['Cholesterol', 'A sterol that buffers membrane fluidity against temperature changes.'],
    ],
    math: [
      [r`\langle r^2\rangle=4Dt`, 'Two-dimensional diffusion.'],
      [r`D=\frac{k_BT}{6\pi\eta r}`, 'Stokes–Einstein diffusion in a liquid.'],
      [r`\frac{D_2}{D_1}=\exp\Big[\frac{E_a}{R}\Big(\frac1{T_1}-\frac1{T_2}\Big)\Big]`, 'Arrhenius temperature dependence.'],
    ],
    example: {
      title: 'How far in ten seconds?',
      q: 'A lipid has D = 1 μm²/s. What is its root-mean-square displacement in 10 s?',
      a: r`$\sqrt{4\times1\times10}=\sqrt{40}\approx6.3$ μm.`,
    },
    pitfall: ['“Everything in a membrane is free to move.”', 'Many proteins are anchored to the cytoskeleton or held in complexes; FRAP often shows a sizeable immobile fraction.'],
    extension: ['Lipid rafts', 'Cholesterol and sphingolipids may gather into small, short-lived ordered domains that concentrate certain proteins. Their size and lifetime are still debated.'],
    checks: [
      { p: 'What is the RMS lateral displacement in 10 s for D = 1 μm²/s, in μm? Two decimals.', hint: '√(4Dt).', num: 6.32, tol: 0.01, why: '√40 ≈ 6.32.' },
      { p: 'How long does a protein with D = 0.1 μm²/s take to move 10 μm (⟨r²⟩ = 4Dt), in s?', hint: 't = r²/(4D).', num: 250, tol: 0.5, why: '100/0.4 = 250 s.' },
    ],
    qs: [
      nq('application', 'A FRAP spot drops to 20 % and recovers to 80 % of its starting intensity. What is the mobile fraction, in %?', 75, 0.1, r`$(80-20)/(100-20)=0.75$.`, 'Mobile fraction'),
      nq('application', 'With E_a = 40 kJ/mol, by what factor does D rise from 27 °C to 37 °C? Two decimals.', 1.68, 0.01, r`$\exp[(40\,000/8.314)(1/300.15-1/310.15)]\approx1.68$.`, 'Fluidity'),
      nq('application', 'Using Stokes–Einstein, what is D for a 2 nm-radius protein in water (η = 1.0 mPa s) at 298 K, in μm²/s? Nearest whole number.', 109, 1, r`$1.381\times10^{-23}\times298/(6\pi\times10^{-3}\times2\times10^{-9})\approx1.09\times10^{-10}$ m²/s.`, 'Lateral diffusion'),
      mc('concept', 'Why do unsaturated fatty acids make membranes more fluid?', [
        ['Their cis double bonds kink the tails, so they pack loosely', 'Correct.'],
        ['They are longer', 'Length lowers fluidity.'],
        ['They carry charges', 'Tails are uncharged.'],
        ['They bind cholesterol covalently', 'No.'],
      ], 'Kinks prevent tight packing.', 'Fluidity'),
      mc('transfer', 'Bacteria grown in the cold change their membrane lipids. What change would you expect?', [
        ['More unsaturated and shorter fatty acids', 'Correct.'],
        ['Longer, saturated fatty acids', 'That would stiffen the membrane further.'],
        ['No change', 'They adapt.'],
        ['Removal of all phospholipids', 'Impossible.'],
      ], 'Homeoviscous adaptation keeps fluidity constant.', 'Fluidity'),
      mc('interpretation', 'A FRAP experiment recovers to only 40 % of the starting intensity. What does this suggest?', [
        ['Most of the labelled proteins are immobile, held by other structures', 'Correct.'],
        ['The proteins diffuse very fast', 'Speed sets the rate, not the level.'],
        ['The laser was too weak', 'The bleach depth is measured separately.'],
        ['The membrane is a solid', 'Some molecules still move.'],
      ], 'Incomplete recovery means an immobile fraction.', 'Mobile fraction'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cbio-u3-3-1',
    title: 'Channels and Transporters',
    core: r`**Two kinds of protein.** **Channels** form water-filled pores that let ions or water pass when open, down their gradients, at up to 10⁷–10⁸ per second. **Transporters** (carriers) bind their cargo and change shape to move it across, a thousand times more slowly. Transporters that move one solute are **uniporters**; **symporters** move two in the same direction and **antiporters** in opposite directions.

**Ion channels as conductors.** An open channel of conductance $\gamma$ passes a current $i=\gamma(V-E)$, where $V-E$ is the driving force: 20 pS and 60 mV give 1.2 pA, about $1.2\times10^{-12}/1.602\times10^{-19}\approx7.5$ million ions per second. A patch of $N$ channels, each open with probability $P_o$, carries $I=NP_oi$: 1000 channels at $P_o=0.3$ give 360 pA. Channels are **gated** by voltage, ligands or stretch, and are highly **selective**: a K⁺ channel passes K⁺ ten thousand times better than the smaller Na⁺.

**Equilibrium potentials.** Ions flow until the electrical and concentration forces balance at the **Nernst potential**
$$E=\frac{RT}{zF}\ln\frac{[\text{out}]}{[\text{in}]}.$$
For Na⁺ at 145 mM outside and 12 mM inside at 37 °C, $E_{\mathrm{Na}}\approx+66.6$ mV.

**Carriers saturate.** Transporters follow Michaelis–Menten kinetics. A glucose transporter with $K_m=1.5$ mM works at $5/(1.5+5)\approx77\%$ of its maximum at 5 mM glucose. Aquaporins let water cross membranes billions of times a second while excluding protons.`,
    terms: [
      ['Ion channel', 'A membrane protein forming a gated, selective pore for ions.'],
      ['Transporter', 'A membrane protein that binds a solute and changes shape to move it across.'],
      ['Nernst potential', 'The membrane potential at which an ion is at equilibrium.'],
      ['Gating', 'The opening and closing of a channel in response to voltage, ligands or force.'],
      ['Symporter', 'A transporter moving two solutes in the same direction.'],
    ],
    math: [
      [r`i=\gamma\,(V-E),\qquad I=NP_oi`, 'Single-channel and macroscopic currents.'],
      [r`E=\frac{RT}{zF}\ln\frac{[\text{out}]}{[\text{in}]}`, 'Nernst potential.'],
      [r`v=\frac{V_{\max}[S]}{K_m+[S]}`, 'Transporter kinetics.'],
    ],
    example: {
      title: 'One channel',
      q: 'A 20 pS channel opens with a driving force of 60 mV. What current flows, and how many ions per second is that?',
      a: r`$i=20\times10^{-12}\times0.06=1.2$ pA; $1.2\times10^{-12}/1.602\times10^{-19}\approx7.5\times10^6$ ions/s.`,
    },
    pitfall: ['“Channels pump ions.”', 'Channels only let ions flow down their electrochemical gradients; pumps use energy to move them uphill.'],
    extension: ['How K⁺ channels select', 'In the selectivity filter, carbonyl oxygens line up exactly where water would sit around a K⁺ ion, so K⁺ sheds its water cheaply. Na⁺ is too small to touch them all and stays out.'],
    checks: [
      { p: 'What current passes a 20 pS channel with a 60 mV driving force, in pA? One decimal.', hint: 'i = γ(V − E).', num: 1.2, tol: 0.01, why: '20 pS × 60 mV = 1.2 pA.' },
      { p: 'How many monovalent ions per second is 1.2 pA, in millions? One decimal.', hint: 'Divide by e.', num: 7.5, tol: 0.05, why: '1.2 × 10⁻¹²/1.602 × 10⁻¹⁹ ≈ 7.49 × 10⁶.' },
    ],
    qs: [
      nq('application', 'What is E_Na for 145 mM outside and 12 mM inside at 37 °C, in mV? One decimal.', 66.6, 0.1, r`$(RT/F)\ln(145/12)\approx26.7\times2.49\approx66.6$ mV at 310.15 K.`, 'Nernst potential'),
      nq('application', 'A transporter has K_m = 1.5 mM. What fraction of V_max does it reach at 5 mM? Two decimals.', 0.77, 0.01, r`$5/6.5\approx0.77$.`, 'Transporter'),
      nq('application', '1000 channels each pass 1.2 pA when open, with open probability 0.3. What is the total current, in pA?', 360, 0.5, r`$1000\times0.3\times1.2=360$ pA.`, 'Gating'),
      mc('concept', 'What distinguishes a channel from a transporter?', [
        ['A channel forms an open pore; a transporter binds its cargo and changes shape', 'Correct.'],
        ['Channels use ATP', 'They do not.'],
        ['Transporters are always faster', 'Channels are far faster.'],
        ['Only transporters are selective', 'Channels are highly selective.'],
      ], 'Pores versus alternating access.', 'Ion channel'),
      mc('transfer', 'An intestinal cell takes up glucose together with Na⁺ through one protein. What kind of transporter is it?', [
        ['A symporter', 'Correct.'],
        ['An antiporter', 'They move the same way.'],
        ['A uniporter', 'Two solutes move.'],
        ['An ion channel', 'It binds and carries glucose.'],
      ], 'Two solutes in one direction.', 'Symporter'),
      mc('interpretation', 'Uptake of a sugar levels off as its concentration rises, but uptake of a gas does not. What does this suggest?', [
        ['The sugar crosses by a saturable transporter; the gas diffuses through the bilayer', 'Correct.'],
        ['The gas uses a transporter', 'It would saturate.'],
        ['The sugar diffuses freely', 'Free diffusion does not saturate.'],
        ['Both use channels', 'Not indicated.'],
      ], 'Saturation is the signature of a carrier.', 'Transporter'),
    ],
  },
  {
    id: 'cbio-u3-3-2',
    title: 'Active Transport and Pumps',
    core: r`**Electrochemical gradients.** The free energy to move one mole of an ion of charge $z$ from side 1 to side 2 is
$$\Delta G=RT\ln\frac{c_2}{c_1}+zF(V_2-V_1).$$
Pushing Ca²⁺ out of a cell, from 0.1 μM inside to 1 mM outside, across a membrane at −70 mV (inside negative) costs $RT\ln10^4+2F(0.07)\approx23.7+13.5=37.2$ kJ/mol at 310 K. ATP hydrolysis in cells releases about 50 kJ/mol, enough for one Ca²⁺ per ATP but not two.

**Primary active transport.** **P-type pumps** such as the Na⁺/K⁺-ATPase and Ca²⁺ pumps phosphorylate themselves as they work. The Na⁺/K⁺ pump moves 3 Na⁺ out and 2 K⁺ in per ATP, so it is **electrogenic**: each cycle exports one net charge. A million pumps cycling 100 times a second carry $10^8e\approx16$ pA and use $10^8$ ATP per second, about 0.6 pmol an hour. **V-type pumps** acidify lysosomes and vacuoles, and **ABC transporters** move many substrates using ATP.

**Secondary active transport.** A gradient made by a pump can drive another solute uphill. Each Na⁺ entering a cell at 145 mM outside, 12 mM inside and −70 mV releases $RT\ln(145/12)+F(0.07)\approx13.2$ kJ/mol. A symporter that couples 2 Na⁺ to each glucose can therefore concentrate glucose up to $e^{2\times13.2/RT}\approx2.8\times10^4$ times.

**Why gradients matter.** Ion gradients store energy that cells spend on uptake of nutrients, removal of Ca²⁺, control of volume and electrical signalling. Moving K⁺ inward, from 5 mM to 140 mM, against its concentration gradient but helped by the −70 mV potential, costs only about 1.8 kJ/mol.`,
    terms: [
      ['Electrochemical gradient', 'The combined concentration and electrical driving force on an ion.'],
      ['Primary active transport', 'Transport powered directly by ATP hydrolysis.'],
      ['Secondary active transport', 'Transport powered by the gradient of another solute, usually Na⁺ or H⁺.'],
      ['Sodium–potassium pump', 'The P-type ATPase that moves 3 Na⁺ out and 2 K⁺ in per ATP.'],
      ['Electrogenic', 'Moving net charge across a membrane.'],
    ],
    math: [
      [r`\Delta G=RT\ln\frac{c_2}{c_1}+zF(V_2-V_1)`, 'Free energy of moving an ion from side 1 to side 2.'],
      [r`\frac{c_{\text{in}}}{c_{\text{out}}}\Big|_{\max}=e^{\,n|\Delta G_{\mathrm{Na}}|/RT}`, 'Maximum accumulation by an n:1 sodium symporter.'],
    ],
    example: {
      title: 'Pumping calcium',
      q: 'What does it cost to move Ca²⁺ from 0.1 μM inside to 1 mM outside across −70 mV at 310 K?',
      a: r`$RT\ln10^4=23.7$ kJ/mol plus $2F\times0.07=13.5$ kJ/mol: about 37.2 kJ/mol.`,
    },
    pitfall: ['“Secondary active transport does not use ATP.”', 'It uses no ATP directly, but the Na⁺ gradient it spends was built by ATP-driven pumps.'],
    extension: ['Pumps run backwards', 'If the gradients are steep enough and ATP is low, ATP synthase-like pumps can run in reverse. ATP synthase itself is such a pump running backwards, making ATP from a proton gradient.'],
    checks: [
      { p: 'What is ΔG to move Ca²⁺ out from 0.1 μM to 1 mM across −70 mV at 310 K, in kJ/mol? One decimal.', hint: 'RT ln 10⁴ + 2F(0.07).', num: 37.2, tol: 0.1, why: '23.74 + 13.51 ≈ 37.2 kJ/mol.' },
      { p: 'A million Na⁺/K⁺ pumps each cycle 100 times a second. What net current do they carry, in pA? One decimal.', hint: 'One net charge per cycle.', num: 16.0, tol: 0.05, why: '10⁸ × 1.602 × 10⁻¹⁹ C/s = 16.0 pA.' },
    ],
    qs: [
      nq('application', 'What is ΔG to move K⁺ inward from 5 mM to 140 mM across −70 mV (inside negative) at 310 K, in kJ/mol? Two decimals.', 1.83, 0.01, r`$RT\ln28-F\times0.07\approx8.59-6.75=1.83$.`, 'Electrochemical gradient'),
      nq('application', '10⁸ ATP are used per second. How many is that per hour, in pmol? Two decimals.', 0.6, 0.01, r`$10^8\times3600/6.022\times10^{23}\approx0.60$ pmol.`, 'Sodium–potassium pump'),
      nq('application', 'Each Na⁺ entering (145 out, 12 in, −70 mV, 310 K) releases about 13.2 kJ/mol. How far can a 2 Na⁺ : 1 glucose symporter concentrate glucose, in thousands? One decimal.', 27.6, 0.1, r`$\exp(2\times13\,177/(8.314\times310))\approx27\,600$.`, 'Secondary active transport'),
      mc('concept', 'Why is the Na⁺/K⁺ pump called electrogenic?', [
        ['It moves 3 positive charges out and 2 in each cycle, a net charge', 'Correct.'],
        ['It makes electricity from ATP like a battery', 'Loosely, but the point is net charge.'],
        ['It is opened by voltage', 'It is a pump, not a gated channel.'],
        ['It moves electrons', 'It moves ions.'],
      ], 'Unequal exchange moves net charge.', 'Electrogenic'),
      mc('transfer', 'An experiment blocks the Na⁺/K⁺ pump. What happens to Na⁺-coupled glucose uptake over time?', [
        ['It slows, as the Na⁺ gradient runs down', 'Correct.'],
        ['It speeds up', 'The driving gradient shrinks.'],
        ['It is unaffected because it uses no ATP', 'It depends on the pump’s gradient.'],
        ['Glucose starts to be pumped out actively', 'Not by itself.'],
      ], 'Secondary transport depends on primary pumps.', 'Secondary active transport'),
      mc('interpretation', 'A cell accumulates a solute from 1 mM outside to 10 mM inside. Removing Na⁺ from the medium stops the uptake even though ATP stays normal. What powered it?', [
        ['The Na⁺ gradient (secondary active transport)', 'Correct.'],
        ['ATP directly', 'ATP was normal, yet uptake stopped.'],
        ['Simple diffusion', 'Diffusion cannot go uphill.'],
        ['A channel', 'Channels move solutes downhill.'],
      ], 'Coupling to an ion gradient drives uphill transport.', 'Secondary active transport'),
    ],
  },
  {
    id: 'cbio-u3-3-3',
    title: 'Vesicular Traffic',
    core: r`**The secretory pathway.** Proteins made on the rough ER fold there, then leave in **COPII**-coated vesicles for the Golgi apparatus. They pass from the *cis* to the *trans* face, where they are sorted into vesicles bound for the plasma membrane, secretory granules or lysosomes. **COPI** vesicles carry escaped ER proteins back. **Clathrin**-coated vesicles carry cargo from the plasma membrane and trans-Golgi.

**Targeting.** Vesicles find the right membrane with **Rab** GTPases, which mark each compartment, and tether proteins that catch them. **SNARE** proteins on the vesicle (v-SNAREs) and target (t-SNAREs) zip together into a bundle that pulls the two membranes into fusion. Sorting signals in the proteins themselves (for example the KDEL sequence that returns ER proteins, or mannose-6-phosphate on lysosomal enzymes) decide where they go.

**Vesicle geometry.** A vesicle of diameter $d$ has a membrane area $\pi d^2$ and a volume $\pi d^3/6$. A 50 nm vesicle carries about 7850 nm² of membrane; about 127 of them deliver 1 μm². Its volume of 65 000 nm³ holds about 3900 molecules of a cargo at 100 mM. Doubling the diameter quadruples the membrane and multiplies the volume by eight.

**Membrane flow.** A secretory cell releasing 1000 such vesicles a minute adds about 470 μm² of membrane an hour, more than its whole surface. Balance is kept by retrieving membrane by endocytosis.`,
    terms: [
      ['Vesicle', 'A small membrane-bound sac that carries cargo between compartments.'],
      ['Coat protein', 'A protein (COPII, COPI, clathrin) that bends membrane and selects cargo into a vesicle.'],
      ['SNARE', 'A membrane protein whose pairing with a partner drives vesicle fusion.'],
      ['Rab GTPase', 'A small GTP-binding protein that marks compartments and helps target vesicles.'],
      ['Secretory pathway', 'The route from the ER through the Golgi to the cell surface.'],
    ],
    math: [
      [r`A=\pi d^2,\qquad V=\frac{\pi d^3}{6}`, 'Area and volume of a vesicle of diameter d.'],
      [r`n=cVN_A`, 'Molecules of cargo at concentration c.'],
    ],
    example: {
      title: 'Delivering membrane',
      q: 'How many 50 nm vesicles deliver 1 μm² of membrane?',
      a: r`Each has $\pi\times50^2\approx7854$ nm²; $10^6/7854\approx127$.`,
    },
    pitfall: ['“Vesicles are just bubbles that drift.”', 'Coats select cargo and bend the membrane, motors carry vesicles along the cytoskeleton, and Rabs and SNAREs decide where they fuse.'],
    extension: ['Cisternal maturation', 'Golgi stacks may not be fixed stations: in the maturation model, each cisterna forms at the cis face and matures into a trans cisterna, while COPI vesicles return resident enzymes backwards.'],
    checks: [
      { p: 'What is the membrane area of a 50 nm vesicle, in nm²? Nearest whole number.', hint: 'πd².', num: 7854, tol: 1, why: 'π × 2500 ≈ 7854 nm².' },
      { p: 'How many cargo molecules at 100 mM fit in a 50 nm vesicle? Nearest 10.', hint: 'c × (π/6)d³ × N_A.', num: 3940, tol: 5, why: '0.1 × 6.545 × 10⁻²⁰ L × 6.022 × 10²³ ≈ 3941.' },
    ],
    qs: [
      nq('application', 'How many 50 nm vesicles deliver 1 μm² of membrane? Nearest whole number.', 127, 0.5, r`$10^6/7854\approx127.3$.`, 'Vesicle'),
      nq('application', 'A cell fuses 1000 vesicles of 50 nm per minute. How much membrane does it add per hour, in μm²? Nearest whole number.', 471, 1, r`$60\,000\times7854\times10^{-6}\approx471$.`, 'Secretory pathway'),
      nq('application', 'By what factor does membrane area grow from a 50 nm to a 100 nm vesicle?', 4, 0, r`$(100/50)^2=4$.`, 'Coat protein'),
      mc('concept', 'What do SNARE proteins do?', [
        ['Zip vesicle and target membranes together to drive fusion', 'Correct.'],
        ['Coat vesicles as they bud', 'Coats do that.'],
        ['Carry vesicles along microtubules', 'Motors do that.'],
        ['Fold proteins in the ER', 'Chaperones do that.'],
      ], 'Pairing of v- and t-SNAREs pulls membranes into fusion.', 'SNARE'),
      mc('transfer', 'An ER-resident protein loses its KDEL sequence. Where does it end up?', [
        ['It is secreted, because it is no longer returned to the ER', 'Correct.'],
        ['It stays in the ER regardless', 'Without the signal it escapes.'],
        ['It goes to the nucleus', 'No nuclear signal.'],
        ['It is degraded immediately', 'Not necessarily.'],
      ], 'KDEL is a retrieval signal.', 'Secretory pathway'),
      mc('interpretation', 'A secretory cell adds more membrane per hour than its whole surface, yet its size stays constant. What does this imply?', [
        ['Membrane is retrieved by endocytosis at a matching rate', 'Correct.'],
        ['The added membrane dissolves', 'Membranes do not dissolve.'],
        ['The vesicles never fuse', 'Secretion requires fusion.'],
        ['The cell shrinks its nucleus', 'Irrelevant.'],
      ], 'Exocytosis and endocytosis balance.', 'Vesicle'),
    ],
  },
  {
    id: 'cbio-u3-3-4',
    title: 'Endocytosis and Exocytosis',
    core: r`**Taking things in.** In **endocytosis** the plasma membrane folds in and pinches off a vesicle. **Phagocytosis** engulfs large particles such as bacteria or dead cells; **pinocytosis** takes in fluid; **receptor-mediated endocytosis** concentrates specific ligands, which bind receptors gathered in clathrin-coated pits. Cholesterol enters cells this way, carried by LDL particles bound to LDL receptors. Receptors are often recycled back to the surface from endosomes, while ligands go on to lysosomes.

**Sending things out.** In **exocytosis** vesicles fuse with the plasma membrane, releasing their contents and adding their membrane to the surface. **Constitutive** secretion runs all the time; **regulated** secretion waits for a signal, usually a rise in Ca²⁺, as in the release of neurotransmitters or hormones.

**Counting fusions electrically.** Because membrane has a capacitance of about 1 μF/cm², the cell’s total capacitance tracks its surface area. A 10 μm spherical cell has about 3.14 pF. Each 100 nm vesicle that fuses adds $\pi(100\ \text{nm})^2\times1\ \mu\text{F/cm}^2\approx0.31$ fF, so a rise of 1 pF means about 3200 fusions. Steps of single fusions can be resolved in large vesicles.

**Turnover.** Cells recycle their membrane fast: a macrophage can internalise about 3 % of its surface each minute, the equivalent of its whole surface in about half an hour. With 50 000 receptors each cycling every 10 minutes, a cell takes up 5000 ligand particles a minute.`,
    terms: [
      ['Endocytosis', 'Uptake of material by folding the plasma membrane into a vesicle.'],
      ['Exocytosis', 'Release of vesicle contents by fusion with the plasma membrane.'],
      ['Phagocytosis', 'Endocytosis of large particles.'],
      ['Receptor-mediated endocytosis', 'Uptake of specific ligands bound to receptors in coated pits.'],
      ['Regulated secretion', 'Exocytosis triggered by a signal, usually a rise in Ca²⁺.'],
    ],
    math: [
      [r`C=c_mA,\quad c_m\approx1\ \mu\text{F/cm}^2`, 'Membrane capacitance from area.'],
      [r`\Delta C_{\text{vesicle}}=c_m\,\pi d^2`, 'Capacitance added by one fusing vesicle.'],
    ],
    example: {
      title: 'Counting fusions',
      q: 'Capacitance rises by 1 pF during secretion. How many 100 nm vesicles fused?',
      a: r`Each adds $\pi(10^{-5}\ \text{cm})^2\times10^{-6}$ F ≈ 0.314 fF; $1000/0.314\approx3183$.`,
    },
    pitfall: ['“Endocytosis destroys the membrane it takes in.”', 'Much of the internalised membrane and many receptors are recycled to the surface within minutes.'],
    extension: ['Kiss-and-run', 'Some vesicles open a narrow fusion pore, release part of their contents and close again without fully merging, which can be seen as brief, reversible capacitance steps.'],
    checks: [
      { p: 'What capacitance does one 100 nm vesicle add (1 μF/cm²), in fF? Two decimals.', hint: 'c_m × πd².', num: 0.31, tol: 0.005, why: 'π × 10⁻¹⁰ cm² × 10⁻⁶ F/cm² ≈ 0.314 fF.' },
      { p: 'What is the capacitance of a 10 μm spherical cell, in pF? Two decimals.', hint: 'c_m × πd².', num: 3.14, tol: 0.01, why: 'π × (10⁻³ cm)² × 10⁻⁶ F ≈ 3.14 pF.' },
    ],
    qs: [
      nq('application', 'A cell internalises 3 % of its surface per minute. How long to internalise the equivalent of its whole surface, in minutes? One decimal.', 33.3, 0.1, r`$100/3\approx33.3$.`, 'Endocytosis'),
      nq('application', '50 000 receptors each internalise one ligand particle every 10 minutes. How many particles enter per minute?', 5000, 0, r`$50\,000/10=5000$.`, 'Receptor-mediated endocytosis'),
      nq('application', 'Capacitance rises by 1 pF. How many 100 nm vesicles fused? Nearest whole number.', 3183, 1, r`$1/(3.1416\times10^{-4})\approx3183$.`, 'Exocytosis'),
      mc('concept', 'What usually triggers regulated exocytosis?', [
        ['A rise in cytosolic Ca²⁺', 'Correct.'],
        ['A fall in ATP', 'No.'],
        ['Loss of membrane', 'No.'],
        ['Binding of LDL', 'That triggers endocytosis.'],
      ], 'Ca²⁺ sensors trigger SNARE-driven fusion.', 'Regulated secretion'),
      mc('transfer', 'A white blood cell engulfs a bacterium. Which process is this?', [
        ['Phagocytosis', 'Correct.'],
        ['Pinocytosis', 'That takes in fluid.'],
        ['Exocytosis', 'That releases material.'],
        ['Receptor-mediated endocytosis of a small ligand', 'The particle is large.'],
      ], 'Cell eating.', 'Phagocytosis'),
      mc('interpretation', 'During stimulation, a cell’s capacitance rises in steps of about 0.3 fF. What is the best interpretation?', [
        ['Single vesicles about 100 nm across are fusing', 'Correct.'],
        ['Channels are opening', 'Channels change conductance, not capacitance.'],
        ['The cell is shrinking', 'Capacitance would fall.'],
        ['Endocytosis is occurring', 'That would lower capacitance.'],
      ], 'Each fusion adds the vesicle’s membrane.', 'Exocytosis'),
    ],
  },
];
