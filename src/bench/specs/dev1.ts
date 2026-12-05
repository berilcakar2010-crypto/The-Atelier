import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;

/** Seconds for a calcium wave at v μm/s to cross a 120 μm egg. */
export const waveTime = (v: number) => 120 / v;
/** Cell diameter (μm) after n cleavages of a 120 μm egg. */
export const cellSize = (n: number) => 120 / 2 ** (n / 3);
/** Percentage chance of at least one live birth over three IVF cycles at per-cycle chance p. */
export const cumBirth = (p: number) => 100 * (1 - (1 - p) ** 3);
/** Arc (μm) travelled by the cortex of a 600 μm-radius egg rotating θ degrees. */
export const cortexArc = (deg: number) => 600 * ((deg * Math.PI) / 180);
/** Percentage of BMP left free by n nM of an inhibitor with K_d = 1 nM. */
export const freeBmp = (n: number) => 100 / (1 + n);
/** Gradient length scale (μm) for D = 10 μm²/s and a half-life of t minutes. */
export const lengthScale = (t: number) => Math.sqrt(10 / (Math.LN2 / (t * 60)));
/** Distance (μm) at which an exponential gradient of length scale λ falls to a tenth. */
export const tenthPoint = (lam: number) => lam * Math.log(10);

export const DEV_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'dev-u1-1-1',
    title: 'Sweep the Egg',
    intro: 'The calcium wave of egg activation crosses a 120 μm sea-urchin egg from the point of sperm entry.',
    rounds: [
      dial({
        prompt: r`Slide the wave speed until the calcium wave crosses the egg in **8 seconds**.`,
        label: 'wave speed', unit: 'μm/s', range: [5, 40], step: 0.01, start: 10,
        value: waveTime, target: 8, tol: 0.05,
        readout: (x) => `crossing time = ${waveTime(x).toFixed(2)} s`,
        reveal: (x) => `You chose ${x.toFixed(2)} μm/s. The answer is 15 μm/s.`,
        why: '120/v = 8 gives v = 15 μm/s, half as fast again as the 10 μm/s a sea-urchin egg manages.',
      }),
      sort('Sort these features by which block to polyspermy they belong to.', ['Fast block (electrical)', 'Slow block (cortical reaction)'], [
        ['The membrane potential jumps to about +20 mV', 0],
        ['It takes effect within seconds', 0],
        ['It decays again within about a minute', 0],
        ['Cortical granules empty their contents', 1],
        ['The vitelline layer lifts into a hard envelope', 1],
        ['It is permanent once complete', 1],
      ], 'The electrical block buys the time the cortical reaction needs to build a permanent barrier.'),
    ],
  },
  {
    id: 'dev-u1-1-2',
    title: 'Cleave It Down',
    intro: 'Cleavage divides a 120 μm egg without growth, so each cell’s diameter falls as 2^(−n/3).',
    rounds: [
      dial({
        prompt: r`Slide the number of cleavages until the cells are **10 μm** across.`,
        label: 'cleavages', range: [1, 20], step: 0.01, start: 5,
        value: cellSize, target: 10, tol: 0.05,
        readout: (x) => `cell diameter = ${cellSize(x).toFixed(2)} μm`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is about 10.75.`,
        why: '120 × 2^(−n/3) = 10 needs n = 3 log₂12 ≈ 10.75, so eleven cleavages take the cells below 10 μm.',
      }),
      order('Put these stages of early development in order.', [
        'Fertilisation and egg activation',
        'The first cleavage furrow',
        'A blastula with a fluid-filled cavity',
        'Invagination at the blastopore',
        'Involution of mesoderm into the interior',
        'Three germ layers in place',
      ], 'Cleavage makes the cells, gastrulation moves them, and only then are the germ layers set.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'dev-u1-1-3',
    title: 'Three Cycles',
    intro: 'Independent IVF cycles compound: over three, the chance of at least one live birth is 1 − (1 − p)³.',
    rounds: [
      dial({
        prompt: r`Slide the per-cycle chance until three cycles give an **80 %** chance of at least one live birth.`,
        label: 'chance per cycle', unit: '', range: [0.05, 0.6], step: 0.0001, start: 0.3,
        value: cumBirth, target: 80, tol: 0.2,
        readout: (x) => `${cumBirth(x).toFixed(1)} % over three cycles`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 0.4152, or 41.5 % per cycle.`,
        why: '1 − (1 − p)³ = 0.8 gives (1 − p)³ = 0.2 and p = 1 − 0.2^(1/3) ≈ 0.415: reaching four chances in five over three cycles still needs better than two in five each time.',
      }),
      order('Put the stages of an IVF cycle in the order they happen.', [
        'Ovarian stimulation matures several follicles',
        'Oocytes are retrieved from the ovary',
        'Fertilisation takes place in culture',
        'Embryos are grown to the blastocyst stage',
        'One blastocyst is transferred to the uterus',
      ], 'Each stage costs some of the starting oocytes, which is why 10 retrieved gives about 3.5 blastocysts and why clinics quote a cumulative rather than a per-cycle rate.'),
    ],
  },
  {
    id: 'dev-u2-2-1',
    title: 'Rotate the Cortex',
    intro: 'The cortex of an amphibian egg of radius 600 μm rotates relative to the inner cytoplasm.',
    rounds: [
      dial({
        prompt: r`Slide the rotation angle until a point on the cortex has moved **400 μm**.`,
        label: 'rotation', unit: '°', range: [5, 60], step: 0.01, start: 30,
        value: cortexArc, target: 400, tol: 1,
        readout: (x) => `arc = ${cortexArc(x).toFixed(1)} μm`,
        reveal: (x) => `You chose ${x.toFixed(2)}°. The answer is about 38.2°.`,
        why: 's = Rθ, so 400 μm on a 600 μm radius is 0.667 rad, about 38.2°: a larger turn than the 30° a Xenopus egg makes.',
      }),
      sort('Sort these factors by when they are supplied to the embryo.', ['Maternal, placed in the egg', 'Zygotic, made by the embryo'], [
        ['Bicoid mRNA at the anterior of a fly egg', 0],
        ['Dorsal determinants in the vegetal cortex', 0],
        ['The ribosomes used in the first cleavages', 0],
        ['Transcripts appearing after the midblastula transition', 1],
        ['Organizer genes switched on at the dorsal lip', 1],
        ['Hox proteins giving segments their identity', 1],
      ], 'The earliest decisions run on what the mother supplied; the embryo’s own genome only takes over later.'),
    ],
  },
  {
    id: 'dev-u2-2-2',
    title: 'Mop Up the BMP',
    intro: 'Noggin binds BMP one to one with K_d = 1 nM, leaving a free share 1/(1 + [Noggin]/K_d).',
    rounds: [
      dial({
        prompt: r`Slide the Noggin concentration until only **20 %** of the BMP is free.`,
        label: 'Noggin', unit: 'nM', range: [0, 20], step: 0.01, start: 1,
        value: freeBmp, target: 20, tol: 0.2,
        readout: (x) => `free BMP = ${freeBmp(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} nM. The answer is 4 nM.`,
        why: '1/(1 + [I]) = 0.2 gives [I] = 4 nM, four times the dissociation constant: inhibition needs inhibitor well above K_d.',
      }),
      order('Put these conditions in order of how much BMP they leave free, least first.', [
        'K_d 1 nM, inhibitor 19 nM',
        'K_d 1 nM, inhibitor 9 nM',
        'K_d 2 nM, inhibitor 6 nM',
        'K_d 5 nM, inhibitor 5 nM',
        'K_d 10 nM, inhibitor 2.5 nM',
      ], 'The free share is 1/(1 + [I]/K_d): 5, 10, 25, 50 and 80 %, so what matters is the ratio of inhibitor to K_d, not either alone.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'dev-u3-3-1',
    title: 'Stretch the Gradient',
    intro: 'A morphogen with D = 10 μm²/s has a steady-state length scale λ = √(D/k).',
    rounds: [
      dial({
        prompt: r`Slide the morphogen’s half-life until the length scale reaches **200 μm**.`,
        label: 'half-life', unit: 'min', range: [1, 120], step: 0.01, start: 20,
        value: lengthScale, target: 200, tol: 0.5,
        readout: (x) => `λ = ${lengthScale(x).toFixed(1)} μm`,
        reveal: (x) => `You chose ${x.toFixed(2)} min. The answer is about 46.2 min.`,
        why: 'λ = √(D/k) with k = ln2/t, so λ grows only as the square root of the half-life: more than doubling it from 20 minutes buys 50 % more reach.',
      }),
      order('Put these morphogens in order of their length scale, shortest first.', [
        'D = 1 μm²/s, half-life 10 min',
        'D = 5 μm²/s, half-life 10 min',
        'D = 10 μm²/s, half-life 20 min',
        'D = 20 μm²/s, half-life 30 min',
        'D = 50 μm²/s, half-life 40 min',
      ], 'λ = √(D/k) gives about 29, 66, 132, 228 and 416 μm: both diffusion and stability count, and each only as a square root.'),
    ],
  },
  {
    id: 'dev-u3-3-2',
    title: 'Plant the Flag',
    intro: 'On an exponential gradient a threshold at a fraction f of the source sits at x = λ ln(1/f).',
    rounds: [
      dial({
        prompt: r`Slide the length scale until the **10 %** boundary falls at **300 μm** from the source.`,
        label: 'λ', unit: 'μm', range: [20, 300], step: 0.01, start: 100,
        value: tenthPoint, target: 300, tol: 1,
        readout: (x) => `10 % boundary at ${tenthPoint(x).toFixed(1)} μm`,
        reveal: (x) => `You chose ${x.toFixed(2)} μm. The answer is about 130.3 μm.`,
        why: 'λ ln10 = 300 gives λ = 130.3 μm: stretching the gradient moves every boundary out in proportion to λ.',
      }),
      sort('Sort these changes by what they do to the width of the first (highest) domain.', ['Widens it', 'Narrows it'], [
        ['A longer length scale λ', 0],
        ['A lower high threshold', 0],
        ['Slower degradation of the morphogen', 0],
        ['A shorter length scale λ', 1],
        ['A higher high threshold', 1],
        ['Faster degradation of the morphogen', 1],
      ], 'The first boundary sits at λ ln(1/f), so anything that lengthens λ or lowers the threshold pushes it further from the source.'),
    ],
  },
];
