import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { arrow, circle } from './mvKit';

const r = String.raw;
const { sin, cos, sqrt, exp, sinh, PI } = Math;
const rad = (d: number) => (d * PI) / 180;

/* Constants (SI unless stated). */
export const HC = 1239.84; // eV·nm
export const H_EVS = 4.135667e-15; // eV·s
export const HBAR = 1.054572e-34;
export const ME = 9.109384e-31;
export const QE = 1.602177e-19;

/** Normalised Planck spectrum shape (peak = 1) at temperature T, λ in nm. */
const planckShape = (T: number) => {
  const f = (l: number) => 1 / (l ** 5 * (exp(1.438777e7 / (l * T)) - 1));
  const peak = f(2.897772e6 / T);
  return curve((l) => f(l) / peak, 100, 2000);
};

/** Electron de Broglie wavelength (nm) after accelerating through V volts. */
export const lamV = (V: number) => (6.62607e-34 / sqrt(2 * ME * QE * V)) * 1e9;

/** Box ground state: probability in [0, x] (x in units of L). */
export const boxCum = (x: number) => x - sin(2 * PI * x) / (2 * PI);

/** Kinetic-energy estimate ħ²/(8mσ²) in eV for σ in nm. */
export const zeroPointEV = (sig: number) => HBAR ** 2 / (8 * ME * (sig * 1e-9) ** 2) / QE;

/** Return probability for (φ1+φ2)/√2 with E2 − E1 = 3 eV, t in fs. */
export const returnP = (t: number) => cos((PI * t * 1e-15 * 3) / H_EVS) ** 2;

/** Box ground energy (eV) for an electron in width L nm. */
export const E1box = (L: number) => (6.62607e-34) ** 2 / (8 * ME * (L * 1e-9) ** 2) / QE;

/** Width after 1 fs of an electron Gaussian packet that starts with σ₀ nm. */
const SPREAD = (HBAR * 1e-15) / (2 * ME) * 1e18; // nm²
export const sigma1fs = (s0: number) => sqrt(s0 * s0 + (SPREAD / s0) ** 2);

/** Exact barrier transmission, electron with E = 1 eV, V₀ = 2 eV, width a nm. */
export const KAPPA1 = sqrt(2 * ME * QE) / HBAR * 1e-9; // nm⁻¹ for V₀ − E = 1 eV
export const barrierT = (a: number) => 1 / (1 + sinh(KAPPA1 * a) ** 2);

/** Quantum Mechanics benches, units 1–4. */
export const QM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'qm-u1-1-1',
    title: 'Colour of a Star',
    intro: 'Heat a blackbody until its spectrum peaks in the green, then sort photons by energy.',
    rounds: [
      dial({
        prompt: r`Set the temperature of a blackbody so its spectrum peaks at **500 nm**, like the Sun.`,
        label: 'T', unit: ' K', range: [3000, 9000], step: 5, start: 8000,
        value: (T) => 2.898e6 / T, target: 500, tol: 4,
        readout: (T) => `peak at ${fmt(2.898e6 / T, 1)} nm`,
        reveal: (T) => `You chose ${fmt(T, 0)} K. Wien’s law: T = 2.898 × 10⁻³ / 500 × 10⁻⁹ ≈ 5796 K.`,
        plot: { x: [100, 2000], y: [0, 1.1], xLabel: 'λ (nm)', yLabel: 'intensity (peak = 1)', series: (T) => [planckShape(T)], dots: (T) => [[2.898e6 / T, 1]] },
        why: r`Hotter bodies peak at shorter wavelengths, $\lambda_{\max}T=2.898\times10^{-3}$ m·K. The curves come from Planck’s formula, which needs quantised oscillator energies $nhf$.`,
      }),
      sort('Is each photon’s energy above or below 2 eV? (Use E ≈ 1240/λ.)', ['More than 2 eV', 'Less than 2 eV'], [
        ['400 nm violet', 0],
        ['700 nm red', 1],
        ['550 nm green', 0],
        ['1000 nm infrared', 1],
        ['300 nm ultraviolet', 0],
        ['10 μm thermal infrared', 1],
      ], r`$E=1240/\lambda$ eV with λ in nm: 2 eV corresponds to 620 nm.`),
      pick('Pick every true statement about photons.', [
        ['A photon’s energy depends only on its frequency', true],
        ['A brighter beam of the same colour has more energetic photons', false],
        ['Photons carry momentum h/λ', true],
        ['Planck introduced quanta to explain the blackbody spectrum', true],
        ['Classical physics predicted the correct ultraviolet spectrum', false],
      ], 'Brightness counts photons; colour sets the energy of each.'),
    ],
  },
  {
    id: 'qm-u1-1-2',
    title: 'Stopping the Electrons',
    intro: 'Choose a lamp colour that gives a 1 V stopping voltage, then decide what changes the electrons’ energy.',
    rounds: [
      dial({
        prompt: r`Light falls on a metal with $\phi=2.3$ eV. Choose the wavelength so the stopping voltage is **1.00 V**.`,
        label: 'λ', unit: ' nm', range: [250, 600], step: 0.5, start: 550,
        value: (l) => HC / l - 2.3, target: 1, tol: 0.02,
        readout: (l) => (HC / l - 2.3 > 0 ? `stopping voltage = ${fmt(HC / l - 2.3, 3)} V` : 'no electrons: photon energy below the work function'),
        reveal: (l) => `You chose ${fmt(l, 1)} nm. Exactly: hc/λ = 3.3 eV gives λ = 1239.84/3.3 ≈ 375.7 nm.`,
        plot: { x: [4, 12], y: [0, 3], xLabel: 'f (10¹⁴ Hz)', yLabel: 'K_max (eV)', series: () => [curve((f) => Math.max(0.4135667 * f - 2.3, 0), 4, 12)], dots: (l) => [[2997.9 / l, Math.max(HC / l - 2.3, 0)]], guides: [1] },
        why: r`$eV_s=K_{\max}=hf-\phi$. The line has slope $h$ (in eV per Hz) and starts at the threshold $f_0=\phi/h$.`,
      }),
      sort('Does each change alter the maximum kinetic energy of the electrons?', ['Changes K_max', 'Does not'], [
        ['Doubling the light intensity', 1],
        ['Switching to shorter-wavelength light', 0],
        ['Using a metal with a smaller work function', 0],
        ['Illuminating a larger area', 1],
        ['Switching to longer-wavelength light (still above threshold)', 0],
      ], r`$K_{\max}=hf-\phi$ depends on the photon and the metal only.`),
      match('Match each quantity to its meaning.', [
        [r`$\phi$`, 'Minimum energy to free an electron'],
        [r`$f_0=\phi/h$`, 'Threshold frequency'],
        [r`$eV_s$`, 'Maximum kinetic energy of emitted electrons'],
        [r`$h/e$`, 'Slope of stopping voltage against frequency'],
      ], 'Einstein’s photoelectric equation in pieces.'),
    ],
  },
  {
    id: 'qm-u1-1-3',
    title: 'Tuning an Electron Wave',
    intro: 'Accelerate electrons until their wavelength matches atomic spacings, then rank particles by wavelength.',
    rounds: [
      dial({
        prompt: r`Choose the accelerating voltage so the electrons have a de Broglie wavelength of **0.100 nm**.`,
        label: 'V', unit: ' V', range: [10, 400], step: 0.5, start: 50,
        value: lamV, target: 0.1, tol: 0.001,
        readout: (V) => `λ = ${fmt(lamV(V), 4)} nm`,
        reveal: (V) => `You chose ${fmt(V, 1)} V. Exactly: V = h²/(2mₑeλ²) ≈ 150.4 V.`,
        plot: { x: [10, 400], y: [0, 0.4], xLabel: 'V (volts)', yLabel: 'λ (nm)', series: () => [curve(lamV, 10, 400)], dots: (V) => [[V, lamV(V)]], guides: [0.1] },
        why: r`$\lambda=h/p$ with $p=\sqrt{2m_eeV}$, so $\lambda\approx1.226/\sqrt V$ nm. At about 150 V the wavelength matches crystal spacings, which is why electrons diffract.`,
      }),
      order('Order from the longest to the shortest de Broglie wavelength.', [
        'An electron with 1 eV of kinetic energy',
        'A thermal neutron (0.025 eV)',
        'An electron with 100 eV',
        'An electron with 1 keV',
        'A thrown baseball',
      ], r`$\lambda=h/\sqrt{2mK}$: about 1.23 nm, 0.18 nm, 0.12 nm, 0.039 nm and $10^{-34}$ m.`),
      pick('Pick every true statement.', [
        ['Davisson and Germer saw electrons diffract from a nickel crystal', true],
        ['At the same speed, a proton has a longer wavelength than an electron', false],
        [r`Bohr’s rule $L=n\hbar$ follows from fitting $n$ wavelengths around an orbit`, true],
        ['Everyday objects have wavelengths far too small to observe', true],
        ['de Broglie waves are ripples in the particle’s trajectory', false],
      ], 'Matter waves are probability-amplitude waves with λ = h/p.'),
    ],
  },
  {
    id: 'qm-u1-1-4',
    title: 'Two Slits',
    intro: 'Space the slits to set the fringe width, then decide what keeps or destroys the fringes.',
    rounds: [
      dial({
        prompt: r`Light of 600 nm reaches a screen 1.0 m away. Set the slit separation so bright fringes are **3.0 mm** apart.`,
        label: 'd', unit: ' μm', range: [50, 500], step: 1, start: 400,
        value: (d) => 600 / d, target: 3, tol: 0.03,
        readout: (d) => `fringe spacing = ${fmt(600 / d, 3)} mm`,
        reveal: (d) => `You chose ${fmt(d, 0)} μm. Exactly: d = λL/Δy = 600 × 10⁻⁹ · 1 / 3 × 10⁻³ = 200 μm.`,
        plot: { x: [-10, 10], y: [0, 1.1], xLabel: 'y on screen (mm)', yLabel: 'intensity', series: (d) => [curve((y) => cos((PI * y * d) / 600) ** 2, -10, 10, 400)] },
        why: r`Bright fringes sit where the path difference $d\sin\theta\approx dy/L$ is a whole number of wavelengths, so $\Delta y=\lambda L/d$.`,
      }),
      order('Put the single-electron experiment in order.', [
        'Fire electrons so rarely that only one is in the apparatus at a time',
        'Each electron arrives as a single dot at a random place',
        'After hundreds of electrons the dots look scattered',
        'After many thousands, bright and dark fringes appear',
      ], 'Each detection is local; the probability of where it lands shows interference.'),
      sort('Do these setups keep the fringes or destroy them?', ['Fringes remain', 'Fringes vanish'], [
        ['Both slits open, no detectors', 0],
        ['A light beside the slits records which slit each electron used', 1],
        ['Only one slit open', 1],
        ['Electrons sent one at a time with both slits open', 0],
        ['A detector at one slit that clicks for every electron passing it', 1],
      ], 'Readable which-path information removes the interference term.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'qm-u2-2-1',
    title: 'Where Is the Particle?',
    intro: 'Slide a boundary along a box until a quarter of the probability lies to its left, then match the language of amplitudes.',
    rounds: [
      dial({
        prompt: r`A particle is in the box ground state $\sqrt{2/L}\sin(\pi x/L)$. Move the boundary $x$ so that the probability of finding it to the left is **0.25**.`,
        label: 'x', unit: ' L', range: [0, 1], step: 0.001, start: 0.6,
        value: boxCum, target: 0.25, tol: 0.006,
        readout: (x) => `P(0 < x′ < ${fmt(x, 3)}L) = ${fmt(boxCum(x), 4)}`,
        reveal: (x) => `You chose x = ${fmt(x, 3)}L. Solving x − sin(2πx)/2π = 0.25 gives x ≈ 0.3677L, not L/4: the particle avoids the walls.`,
        plot: { x: [0, 1], y: [0, 2.2], xLabel: 'x / L', yLabel: '|ψ|² · L', series: (x) => [curve((u) => 2 * sin(PI * u) ** 2, 0, 1), [[x, 0], [x, 2 * sin(PI * x) ** 2]]] },
        why: r`Probabilities are areas under $|\psi|^2$. The density is small near the walls, so the first quarter of the probability needs more than a quarter of the box.`,
      }),
      match('Match each phrase to its meaning.', [
        [r`$|\psi(x)|^2$`, 'Probability per unit length'],
        [r`$\int_a^b|\psi|^2dx$`, 'Probability of finding the particle between a and b'],
        [r`$e^{i\alpha}\psi$`, 'The same physical state'],
        [r`$c_1\psi_1+c_2\psi_2$`, 'A superposition'],
      ], 'Born’s rule and superposition.'),
      pick('Pick every true statement.', [
        ['ψ itself can be negative or complex', true],
        ['The probability of finding the particle at exactly one point is |ψ|²', false],
        ['A global phase changes no prediction', true],
        ['Relative phases in a superposition can change predictions', true],
        ['Before measurement the particle certainly has a hidden definite position', false],
      ], 'Densities, not point probabilities; global phases do nothing; relative phases do.'),
    ],
  },
  {
    id: 'qm-u2-2-2',
    title: 'Normalise It',
    intro: 'Scale a trial wave function until the total probability is one, then sort functions that can and cannot be normalised.',
    rounds: [
      dial({
        prompt: r`$\psi=A\,x(1-x)$ on $0\le x\le1$. Choose $A$ so that $\int_0^1|\psi|^2dx=1$.`,
        label: 'A', range: [1, 10], step: 0.005, start: 8,
        value: (A) => (A * A) / 30, target: 1, tol: 0.01,
        readout: (A) => `∫|ψ|² dx = ${fmt((A * A) / 30, 4)}`,
        reveal: (A) => `You chose A = ${fmt(A, 3)}. Since ∫x²(1−x)² dx = 1/30, A = √30 ≈ 5.477.`,
        plot: { x: [0, 1], y: [0, 2.6], xLabel: 'x', yLabel: 'ψ(x)', series: (A) => [curve((x) => A * x * (1 - x), 0, 1)] },
        why: r`Scaling $\psi$ by $A$ scales the total probability by $A^2$; divide by $\sqrt N$ where $N$ is the integral.`,
      }),
      sort('Can each function be normalised on the whole real line?', ['Normalisable', 'Not normalisable'], [
        [r`$e^{-x^2}$`, 0],
        [r`$e^{ikx}$`, 1],
        [r`$1/(1+x^2)$`, 0],
        ['A constant', 1],
        [r`$\sin x$`, 1],
        [r`$x\,e^{-|x|}$`, 0],
      ], r`Only square-integrable functions qualify: $\int|\psi|^2dx$ must be finite.`),
      order('Put the steps for normalising a trial function in order.', [
        'Write down the trial function with an unknown constant',
        'Compute ∫|ψ|² dx',
        'Set |A|² times that integral equal to 1',
        'Take A real and positive by convention',
      ], 'Normalisation fixes only |A|.'),
    ],
  },
  {
    id: 'qm-u2-2-3',
    title: 'Averaging Energies',
    intro: 'Mix two energy states until the average energy hits a target, then match operators to observables.',
    rounds: [
      dial({
        prompt: r`A state is $\sqrt p\,\phi_1+\sqrt{1-p}\,\phi_2$ with $E_1=1$ eV and $E_2=4$ eV. Choose $p$ so that $\langle E\rangle=3.1$ eV.`,
        label: 'p', range: [0, 1], step: 0.005, start: 0.9,
        value: (p) => p + 4 * (1 - p), target: 3.1, tol: 0.02,
        readout: (p) => `⟨E⟩ = ${fmt(p + 4 * (1 - p), 3)} eV`,
        reveal: (p) => `You chose p = ${fmt(p, 3)}. Exactly: p + 4(1 − p) = 3.1 gives p = 0.3.`,
        plot: { x: [0, 1], y: [0, 4.5], xLabel: 'p = |c₁|²', yLabel: '⟨E⟩ (eV)', series: () => [curve((p) => p + 4 * (1 - p), 0, 1)], dots: (p) => [[p, p + 4 * (1 - p)]], guides: [3.1] },
        why: r`$\langle E\rangle=\sum|c_n|^2E_n$. No single measurement gives 3.1 eV; only 1 or 4 eV.`,
      }),
      match('Match each observable to its operator.', [
        ['Position', r`Multiply by $x$`],
        ['Momentum', r`$-i\hbar\,d/dx$`],
        ['Kinetic energy', r`$-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}$`],
        ['Energy', r`$-\frac{\hbar^2}{2m}\frac{d^2}{dx^2}+V(x)$`],
      ], r`$\langle Q\rangle=\int\psi^*\hat Q\psi\,dx$.`),
      pick('Pick every true statement.', [
        ['For a real wave function ⟨p⟩ = 0', true],
        ['The expectation value is always a possible measurement result', false],
        [r`Multiplying $\psi$ by $e^{ik_0x}$ adds $\hbar k_0$ to $\langle p\rangle$`, true],
        ['Ehrenfest’s theorem says averages follow roughly classical laws', true],
        ['⟨x⟩ is the most probable position', false],
      ], 'Averages over many runs; eigenvalues for single runs.'),
    ],
  },
  {
    id: 'qm-u2-2-4',
    title: 'Squeeze an Electron',
    intro: 'Confine an electron until the uncertainty principle forces 1 eV of kinetic energy, then separate real uncertainty from instrument error.',
    rounds: [
      dial({
        prompt: r`An electron is confined to a spread $\sigma_x$. Its minimum kinetic energy is about $\sigma_p^2/2m_e$ with $\sigma_p=\hbar/2\sigma_x$. Choose $\sigma_x$ so this is **1.0 eV**.`,
        label: 'σₓ', unit: ' nm', range: [0.03, 0.5], step: 0.0005, start: 0.3,
        value: zeroPointEV, target: 1, tol: 0.03,
        readout: (s) => `kinetic energy ≈ ${fmt(zeroPointEV(s), 3)} eV`,
        reveal: (s) => `You chose ${fmt(s, 4)} nm. Exactly: σₓ = ħ/√(8mₑ · 1 eV) ≈ 0.0976 nm, about the size of an atom.`,
        plot: { x: [0.03, 0.5], y: [0, 5], xLabel: 'σₓ (nm)', yLabel: 'kinetic energy (eV)', series: () => [curve(zeroPointEV, 0.045, 0.5)], dots: (s) => [[s, Math.min(zeroPointEV(s), 5)]], guides: [1] },
        why: r`Squeezing raises the momentum spread, so energy grows like $1/\sigma_x^2$. Atom-sized confinement gives electron energies of order eV, which is why atoms have the size they do.`,
      }),
      sort('Is each statement about the uncertainty principle right or wrong?', ['Right', 'Wrong'], [
        ['No state has σₓσₚ below ħ/2', 0],
        ['Better instruments could beat the bound', 1],
        ['A Gaussian packet reaches the bound exactly', 0],
        ['It only applies to electrons', 1],
        ['Short-lived states have broad spectral lines', 0],
      ], 'The bound is a property of states, from Fourier analysis.'),
      match('Match each pair to its trade-off.', [
        ['Position and momentum', r`$\sigma_x\sigma_p\ge\hbar/2$`],
        ['Lifetime and energy', r`$\Delta E\,\Delta t\gtrsim\hbar/2$`],
        ['Pulse length and bandwidth', r`$\Delta f\sim1/\Delta t$`],
        ['Box width and ground energy', r`$E_1\propto1/L^2$`],
      ], 'Narrow in one variable means wide in the conjugate one.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'qm-u3-3-1',
    title: 'Sloshing States',
    intro: 'Let a two-level superposition evolve until it is orthogonal to where it started, then separate time-dependent and time-independent ideas.',
    rounds: [
      dial({
        prompt: r`$\psi(0)=\frac1{\sqrt2}(\phi_1+\phi_2)$ with $E_2-E_1=3$ eV. Run the clock until the probability of still being in $\psi(0)$ first falls to **zero**.`,
        label: 't', unit: ' fs', range: [0.1, 1.2], step: 0.001, start: 1.1,
        value: returnP, target: 0, tol: 0.01,
        readout: (t) => `|⟨ψ(0)|ψ(t)⟩|² = ${fmt(returnP(t), 4)}`,
        reveal: (t) => `You chose ${fmt(t, 3)} fs. The overlap is cos²(ΔE t/2ħ), zero first at t = h/(2ΔE) ≈ 0.689 fs.`,
        plot: { x: [0, 1.4], y: [0, 1.05], xLabel: 't (fs)', yLabel: 'return probability', series: () => [curve(returnP, 0, 1.4, 300)], dots: (t) => [[t, returnP(t)]] },
        why: r`Each part picks up its own phase $e^{-iE_nt/\hbar}$. When the relative phase reaches $\pi$, the state is orthogonal to its start; at $2\pi$ (1.38 fs) it returns.`,
      }),
      order('Put the separation-of-variables method in order.', [
        r`Guess $\psi=\phi(x)T(t)$`,
        r`Divide the Schrödinger equation by $\phi T$`,
        r`Set both sides equal to a constant $E$`,
        r`Solve $T=e^{-iEt/\hbar}$ and the eigen-equation $\hat H\phi=E\phi$`,
        r`Build the general solution as $\sum c_n\phi_ne^{-iE_nt/\hbar}$`,
      ], 'Stationary states are the building blocks of every solution.'),
      pick('Pick every true statement about stationary states.', [
        ['|ψ|² does not change in time', true],
        ['The particle is at rest', false],
        ['Every expectation value is constant', true],
        ['A superposition of two of them is also stationary', false],
        ['Their time dependence is a single overall phase', true],
      ], 'Only single-energy states are stationary.'),
    ],
  },
  {
    id: 'qm-u3-3-2',
    title: 'Paint with a Box',
    intro: 'Size a box so its electron emits orange light, then match each state to its features.',
    rounds: [
      dial({
        prompt: r`An electron in an infinite well drops from $n=2$ to $n=1$. Choose the width so the photon has wavelength **600 nm**.`,
        label: 'L', unit: ' nm', range: [0.4, 1.2], step: 0.0005, start: 1,
        value: (L) => HC / (3 * E1box(L)), target: 600, tol: 3,
        readout: (L) => `E₁ = ${fmt(E1box(L), 3)} eV, photon λ = ${fmt(HC / (3 * E1box(L)), 1)} nm`,
        reveal: (L) => `You chose ${fmt(L, 4)} nm. Exactly: 3h²/(8mₑL²) = 1239.84/600 eV gives L ≈ 0.739 nm.`,
        plot: { x: [0.4, 1.2], y: [0, 1600], xLabel: 'L (nm)', yLabel: 'λ (nm)', series: () => [curve((L) => HC / (3 * E1box(L)), 0.4, 1.2)], dots: (L) => [[L, HC / (3 * E1box(L))]], guides: [600] },
        why: r`$E_n=n^2h^2/8mL^2$, so $\Delta E_{21}=3E_1\propto1/L^2$ and $\lambda\propto L^2$: bigger boxes glow redder, as quantum dots do.`,
      }),
      match('Match each state of the infinite well to a feature.', [
        ['n = 1', 'No interior nodes; energy E₁'],
        ['n = 2', 'One node at the centre; energy 4E₁'],
        ['n = 3', 'Two nodes; energy 9E₁'],
        ['Large n', 'Density averages to 1/L: classical limit'],
      ], r`$\phi_n$ has $n-1$ nodes and $E_n=n^2E_1$.`),
      pick('Pick every true statement.', [
        ['The lowest energy is not zero', true],
        ['The ground-state density peaks at the walls', false],
        ['The states are orthonormal', true],
        ['Heavier particles have more widely spaced levels', false],
        ['Any reasonable starting shape is a sum of the φₙ', true],
      ], 'Boundary conditions give quantisation and a complete orthonormal set.'),
    ],
  },
  {
    id: 'qm-u3-3-3',
    title: 'Ladder of an Oscillator',
    intro: 'Tune a molecular vibration to absorb at 4 μm, then climb the ladder with raising and lowering operators.',
    rounds: [
      dial({
        prompt: r`Choose $\hbar\omega$ so the $1\to0$ transition of an oscillator has wavelength **4.00 μm**.`,
        label: 'ħω', unit: ' eV', range: [0.1, 0.6], step: 0.0005, start: 0.5,
        value: (w) => 1.23984 / w, target: 4, tol: 0.04,
        readout: (w) => `λ = ${fmt(1.23984 / w, 3)} μm`,
        reveal: (w) => `You chose ${fmt(w, 4)} eV. Exactly: ħω = 1.23984/4 ≈ 0.310 eV.`,
        plot: { x: [-3, 3], y: [0, 3], xLabel: 'x (arbitrary units)', yLabel: 'E (eV)', series: (w) => [curve((x) => 0.5 * x * x, -2.45, 2.45), ...[0, 1, 2, 3, 4].map((n) => { const E = (n + 0.5) * w; const xt = sqrt(2 * E); return [[-xt, E], [xt, E]] as [number, number][]; })] },
        why: r`Levels are $(n+\frac12)\hbar\omega$, equally spaced, so every one-step transition has the same energy $\hbar\omega$.`,
      }),
      match('Match each operation to its result.', [
        [r`$\hat a^\dagger|n\rangle$`, r`$\sqrt{n+1}\,|n+1\rangle$`],
        [r`$\hat a|n\rangle$`, r`$\sqrt n\,|n-1\rangle$`],
        [r`$\hat a|0\rangle$`, '0'],
        [r`$\hat a^\dagger\hat a|n\rangle$`, r`$n|n\rangle$`],
      ], r`$[\hat a,\hat a^\dagger]=1$ and $\hat H=\hbar\omega(\hat a^\dagger\hat a+\frac12)$.`),
      sort('Which system has each property?', ['Harmonic oscillator', 'Infinite square well'], [
        ['Equally spaced levels', 0],
        ['Levels grow as n²', 1],
        ['Ground state is a Gaussian', 0],
        ['Ground state is a half sine wave', 1],
        ['Ground energy is ½ħω', 0],
        ['The wave function is exactly zero outside a region', 1],
      ], 'Smooth parabola versus hard walls.'),
    ],
  },
  {
    id: 'qm-u3-3-4',
    title: 'The Least Spreading Packet',
    intro: 'Choose a starting width that keeps an electron packet as narrow as possible after a femtosecond, then compare phase and group velocity.',
    rounds: [
      dial({
        prompt: r`A free electron packet starts with width $\sigma_0$. Choose $\sigma_0$ to make its width after **1 fs** as small as possible.`,
        label: 'σ₀', unit: ' nm', range: [0.05, 1], step: 0.001, start: 0.8,
        value: sigma1fs, target: sqrt(2 * SPREAD), tol: 0.004,
        readout: (s) => `width after 1 fs = ${fmt(sigma1fs(s), 4)} nm`,
        reveal: (s) => `You chose ${fmt(s, 3)} nm. σ(t)² = σ₀² + (ħt/2mσ₀)² is smallest when σ₀² = ħt/2m, σ₀ ≈ 0.241 nm, giving σ ≈ 0.340 nm.`,
        plot: { x: [0.05, 1], y: [0, 1.2], xLabel: 'σ₀ (nm)', yLabel: 'σ after 1 fs (nm)', series: () => [curve(sigma1fs, 0.05, 1)], dots: (s) => [[s, Math.min(sigma1fs(s), 1.2)]] },
        why: r`Narrow packets contain a wide spread of momenta and so spread fast; wide packets start wide. The best compromise is $\sigma_0=\sqrt{\hbar t/2m}$.`,
      }),
      sort('Phase velocity or group velocity?', ['Phase velocity', 'Group velocity'], [
        [r`$\omega/k=\hbar k/2m$`, 0],
        [r`$d\omega/dk=\hbar k/m$`, 1],
        ['Speed of the probability envelope', 1],
        ['Speed of individual crests', 0],
        ['Equals the classical speed p/m', 1],
      ], r`For $\omega=\hbar k^2/2m$, $v_g=2v_p$.`),
      pick('Pick every true statement about wave packets.', [
        ['Plane waves cannot be normalised', true],
        ['A free packet keeps its shape forever', false],
        ['The momentum amplitudes are the Fourier transform of ψ(x)', true],
        ['Heavier particles spread more slowly', true],
        ['Spreading means probability is lost', false],
      ], 'Dispersion spreads packets; the norm is conserved.'),
    ],
  },
  {
    id: 'qm-u3-3-5',
    title: 'Through the Wall',
    intro: 'Thicken a barrier until only 1% of electrons get through, then match tunnelling to the technologies that use it.',
    rounds: [
      dial({
        prompt: r`Electrons with $E=1$ eV meet a barrier 2 eV high. Choose its width so the transmission is **1%**.`,
        label: 'a', unit: ' nm', range: [0.1, 1.2], step: 0.0005, start: 0.3,
        value: barrierT, target: 0.01, tol: 0.0008,
        readout: (a) => `T = ${fmt(barrierT(a) * 100, 3)}%`,
        reveal: (a) => `You chose ${fmt(a, 4)} nm. Exactly: sinh²(κa) = 99 with κ ≈ 5.12 nm⁻¹ gives a ≈ 0.584 nm.`,
        plot: { x: [0.1, 1.2], y: [0, 0.3], xLabel: 'a (nm)', yLabel: 'T', series: () => [curve(barrierT, 0.1, 1.2)], dots: (a) => [[a, barrierT(a)]], guides: [0.01] },
        why: r`Inside the barrier the wave decays as $e^{-\kappa x}$, so $T$ falls roughly as $e^{-2\kappa a}$: each extra 0.1 nm costs a factor of about 2.8 here.`,
      }),
      match('Match each device or process to how tunnelling enters.', [
        ['Scanning tunnelling microscope', 'Current falls exponentially with the tip–surface gap'],
        ['Alpha decay', 'An alpha particle escapes through the nuclear Coulomb barrier'],
        ['Flash memory', 'Electrons cross a thin oxide to store or erase charge'],
        ['Fusion in the Sun', 'Protons get close enough despite their repulsion'],
      ], 'Exponential sensitivity everywhere.'),
      pick('Pick every true statement.', [
        ['Tunnelling probability falls exponentially with barrier width', true],
        ['A tunnelling particle temporarily borrows energy', false],
        ['Particles with E > V₀ can still reflect from a step', true],
        ['Heavier particles tunnel more easily', false],
        ['Classically, no particle with E < V₀ crosses', true],
      ], r`$\kappa=\sqrt{2m(V_0-E)}/\hbar$ grows with mass.`),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'qm-u4-4-1',
    title: 'Overlaps',
    intro: 'Rotate one state against another until their overlap probability is a quarter, then translate Dirac notation.',
    rounds: [
      dial({
        prompt: r`$|\psi\rangle=\binom10$ and $|\phi\rangle=\binom{\cos\theta}{\sin\theta}$. Turn $\theta$ until $|\langle\phi|\psi\rangle|^2=0.25$.`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.1, start: 20,
        value: (t) => cos(rad(t)) ** 2, target: 0.25, tol: 0.008,
        readout: (t) => `|⟨φ|ψ⟩|² = ${fmt(cos(rad(t)) ** 2, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 1)}°. cos²θ = 1/4 gives θ = 60°.`,
        plot: { x: [-1.3, 1.3], y: [-1.3, 1.3], xLabel: 'component 1', yLabel: 'component 2', series: (t) => [circle(1), arrow([0, 0], [1, 0]), arrow([0, 0], [cos(rad(t)), sin(rad(t))])] },
        why: r`For real unit vectors the overlap is the cosine of the angle between them. Orthogonal states (90°) are perfectly distinguishable.`,
      }),
      match('Match the notation to its meaning.', [
        [r`$|\psi\rangle$`, 'A state vector (column)'],
        [r`$\langle\phi|$`, 'Conjugate transpose (row)'],
        [r`$\langle\phi|\psi\rangle$`, 'A complex number, the overlap'],
        [r`$\sum_n|n\rangle\langle n|$`, 'The identity operator'],
      ], 'Bras, kets and completeness.'),
      pick('Pick every true statement.', [
        [r`$\langle\phi|\psi\rangle=\langle\psi|\phi\rangle^*$`, true],
        [r`$\langle\psi|\psi\rangle$ can be negative`, false],
        [r`Components in a basis are $c_n=\langle n|\psi\rangle$`, true],
        ['The bra carries complex conjugates', true],
        ['Orthogonal states have overlap 1', false],
      ], 'The inner product is conjugate-symmetric and positive.'),
    ],
  },
  {
    id: 'qm-u4-4-2',
    title: 'Split the Eigenvalues',
    intro: 'Add coupling to an observable until its eigenvalues are 4 apart, then decide which operators are Hermitian.',
    rounds: [
      dial({
        prompt: r`$Q=\begin{pmatrix}1&b\\b&3\end{pmatrix}$. Choose $b$ so the two eigenvalues differ by **4**.`,
        label: 'b', range: [0, 3], step: 0.005, start: 0.5,
        value: (b) => 2 * sqrt(1 + b * b), target: 4, tol: 0.03,
        readout: (b) => `eigenvalues ${fmt(2 - sqrt(1 + b * b), 3)} and ${fmt(2 + sqrt(1 + b * b), 3)}`,
        reveal: (b) => `You chose b = ${fmt(b, 3)}. The gap is 2√(1 + b²) = 4, so b = √3 ≈ 1.732.`,
        plot: { x: [0, 3], y: [-2, 6], xLabel: 'b', yLabel: 'eigenvalue', series: () => [curve((b) => 2 + sqrt(1 + b * b), 0, 3), curve((b) => 2 - sqrt(1 + b * b), 0, 3)], dots: (b) => [[b, 2 + sqrt(1 + b * b)], [b, 2 - sqrt(1 + b * b)]] },
        why: r`Off-diagonal coupling pushes eigenvalues apart (level repulsion). They stay real because $Q$ is Hermitian.`,
      }),
      sort('Is each operator Hermitian?', ['Hermitian', 'Not Hermitian'], [
        [r`$\begin{pmatrix}1&i\\-i&2\end{pmatrix}$`, 0],
        [r`$\begin{pmatrix}1&i\\i&2\end{pmatrix}$`, 1],
        [r`$\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$`, 0],
        [r`$d/dx$`, 1],
        [r`$-i\hbar\,d/dx$`, 0],
        [r`$\begin{pmatrix}0&1\\0&0\end{pmatrix}$`, 1],
      ], r`Hermitian means equal to its conjugate transpose; $d/dx$ is anti-Hermitian.`),
      pick('Pick every property Hermitian operators always have.', [
        ['Real eigenvalues', true],
        ['Orthogonal eigenvectors for distinct eigenvalues', true],
        ['All entries real', false],
        ['Real expectation values', true],
        ['They commute with every other Hermitian operator', false],
      ], 'What an observable needs.'),
    ],
  },
  {
    id: 'qm-u4-4-3',
    title: 'Uncertainty from Commutators',
    intro: 'Tilt a spin until the Robertson bound reaches one half, then match famous commutators.',
    rounds: [
      dial({
        prompt: r`A spin-½ state points at angle $\theta$ from $z$ in the $xz$-plane. The bound is $\sigma_{\sigma_x}\sigma_{\sigma_y}\ge|\langle\sigma_z\rangle|=\cos\theta$. Tilt it until the bound equals **0.5**.`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.1, start: 10,
        value: (t) => cos(rad(t)), target: 0.5, tol: 0.008,
        readout: (t) => `bound |⟨σ_z⟩| = ${fmt(cos(rad(t)), 4)}; actual product σ(σₓ)σ(σ_y) = ${fmt(cos(rad(t)), 4)}`,
        reveal: (t) => `You chose ${fmt(t, 1)}°. cos θ = 0.5 at θ = 60°. For states in the xz-plane the product equals the bound exactly: they are minimum-uncertainty states.`,
        plot: { x: [0, 90], y: [0, 1.05], xLabel: 'θ (°)', yLabel: 'bound', series: () => [curve((t) => cos(rad(t)), 0, 90)], dots: (t) => [[t, cos(rad(t))]], guides: [0.5] },
        why: r`$[\sigma_x,\sigma_y]=2i\sigma_z$, so $\sigma_A\sigma_B\ge\frac12|\langle[A,B]\rangle|=|\langle\sigma_z\rangle|$. A spin along $x$ ($\theta=90^\circ$) has a zero bound: it is sharp in $\sigma_x$.`,
      }),
      match('Match each commutator to its value.', [
        [r`$[\hat x,\hat p]$`, r`$i\hbar$`],
        [r`$[\hat L_x,\hat L_y]$`, r`$i\hbar\hat L_z$`],
        [r`$[\sigma_x,\sigma_y]$`, r`$2i\sigma_z$`],
        [r`$[\hat x^2,\hat p]$`, r`$2i\hbar\hat x$`],
      ], 'The algebra behind every uncertainty relation.'),
      pick('Pick every true statement.', [
        ['If [H, Q] = 0, ⟨Q⟩ is conserved', true],
        ['[A, B] = −[B, A]', true],
        ['Hermitian operators always commute', false],
        ['The classical Poisson bracket {x, p} = 1 becomes [x, p] = iħ', true],
        ['Commuting observables obey a non-zero uncertainty bound', false],
      ], 'Commutators measure incompatibility and generate conservation laws.'),
    ],
  },
  {
    id: 'qm-u4-4-4',
    title: 'Loaded Measurement',
    intro: 'Rotate a state so that an observable gives 3 three times out of four, then decide which results are possible at all.',
    rounds: [
      dial({
        prompt: r`$Q=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ has eigenvalues 3 and $-1$. For $|\psi\rangle=\binom{\cos\theta}{\sin\theta}$, set $\theta$ so the result 3 has probability **0.75**.`,
        label: 'θ', unit: '°', range: [0, 45], step: 0.05, start: 40,
        value: (t) => (1 + sin(2 * rad(t))) / 2, target: 0.75, tol: 0.006,
        readout: (t) => `P(3) = ${fmt((1 + sin(2 * rad(t))) / 2, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 2)}°. P(3) = (cos θ + sin θ)²/2 = (1 + sin 2θ)/2 = 0.75 gives θ = 15°.`,
        plot: { x: [0, 45], y: [0.4, 1.02], xLabel: 'θ (°)', yLabel: 'P(result 3)', series: () => [curve((t) => (1 + sin(2 * rad(t))) / 2, 0, 45)], dots: (t) => [[t, (1 + sin(2 * rad(t))) / 2]], guides: [0.75] },
        why: r`$P(3)=|\langle v_3|\psi\rangle|^2$ with $|v_3\rangle=\frac1{\sqrt2}\binom11$. At 45° the state is the eigenvector and 3 is certain.`,
      }),
      sort(r`For $Q$ above (eigenvalues 3 and $-1$), can a single measurement give this number?`, ['Possible result', 'Impossible'], [
        ['3', 0],
        ['−1', 0],
        ['1 (the average for the state (1, 0))', 1],
        ['2', 1],
        ['0', 1],
      ], 'Only eigenvalues come out of single measurements.'),
      order('Put the measurement rules in order.', [
        'Find the eigenvalues and eigenvectors of the observable',
        'Expand the state in that eigenbasis',
        'Each eigenvalue occurs with probability |⟨n|ψ⟩|²',
        'After the result, the state is the corresponding eigenstate',
      ], 'Eigenvalues, Born probabilities, projection.'),
    ],
  },
  {
    id: 'qm-u4-4-5',
    title: 'Measure, Disturb, Measure',
    intro: 'Tilt a middle analyser until a repeated measurement survives 62.5% of the time, then sort compatible pairs.',
    rounds: [
      dial({
        prompt: r`A spin is prepared $+z$, measured along an axis at angle $\theta$, then measured along $z$ again. Choose $\theta$ so the final result is $+z$ with probability **0.625**.`,
        label: 'θ', unit: '°', range: [0, 90], step: 0.1, start: 20,
        value: (t) => 1 - sin(rad(t)) ** 2 / 2, target: 0.625, tol: 0.006,
        readout: (t) => `P(+z at the end) = ${fmt(1 - sin(rad(t)) ** 2 / 2, 4)}`,
        reveal: (t) => `You chose ${fmt(t, 1)}°. P = cos⁴(θ/2) + sin⁴(θ/2) = 1 − ½sin²θ = 0.625 gives θ = 60°.`,
        plot: { x: [0, 90], y: [0.45, 1.02], xLabel: 'θ (°)', yLabel: 'P(+z again)', series: () => [curve((t) => 1 - sin(rad(t)) ** 2 / 2, 0, 90)], dots: (t) => [[t, 1 - sin(rad(t)) ** 2 / 2]], guides: [0.625] },
        why: r`Spin components along different axes do not commute, so the middle measurement disturbs $S_z$. At 90° the memory is wiped completely (probability 1/2).`,
      }),
      sort('Are these observables compatible (commuting)?', ['Compatible', 'Incompatible'], [
        [r`$\hat L^2$ and $\hat L_z$`, 0],
        [r`$\hat x$ and $\hat p$`, 1],
        [r`$\hat L_x$ and $\hat L_z$`, 1],
        [r`$\hat x$ and $\hat y$`, 0],
        [r`$\hat H$ and $\hat L_z$ for a central potential`, 0],
        [r`$\hat S_z$ and $\hat S_x$ of one electron`, 1],
      ], 'Commuting observables share an eigenbasis.'),
      match('Match each system to a complete set of commuting observables.', [
        ['Free particle in 1D', r`$\hat p$`],
        ['Hydrogen without spin', r`$\hat H,\hat L^2,\hat L_z$`],
        ['Hydrogen with electron spin', r`$\hat H,\hat L^2,\hat L_z,\hat S_z$`],
        ['A single spin-½', r`$\hat S_z$`],
      ], 'Joint eigenvalues that label states uniquely.'),
    ],
  },
];

