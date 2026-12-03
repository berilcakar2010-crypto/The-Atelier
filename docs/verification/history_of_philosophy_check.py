#!/usr/bin/env python3
"""Independent verification of the History of Philosophy course.

1. dump_hp_notes.ts exports the note specs and the lab-game data (birth and
   death years, chronology rounds, year dials) as JSON through vite-node, so
   the script sees exactly what the app shows.
2. PEOPLE and EVENTS list every date that a numeric answer or a lab game
   depends on, with the page it was checked against on 2026-12-03 and how:
     V  = read in the page's own text;
     S  = read in a model-made summary of the page (the fetch cut the text
          short), see docs/verification/history-of-philosophy.md.
   Values given inside a question ("suppose", "if", a definition, a count
   taken from the text being studied) are marked G in MANUAL's labels. They
   are not historical claims.
3. MANUAL recomputes every numeric answer (2 guided steps and 3 numeric
   questions per topic). BCE years are negative; there is no year 0, so a
   span from a BCE to b CE is a + b - 1.
4. Every chronology round must follow the checked birth years, every year
   dial must match them, every other dial is recomputed on its grid, and the
   three experiments are re-simulated with NumPy.
5. The script fails if any numeric answer is not covered, if a date used is
   not marked V or S, or if it does not find exactly 51 topics.

Run: python3 docs/verification/history_of_philosophy_check.py
Set HP_QUIET=1 to print only failures. Needs Node and Python 3.10+ with NumPy.
"""
import json
import math
import os
import subprocess
import sys
from math import comb

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

W = 'Timeline_of_Western_philosophers'
E = 'Timeline_of_Eastern_philosophers'
I = 'Islamic_philosophy'
SEPI = 'SEP language-india/chronology'
# Pages already used for the World History course (see world_history_check.py).
ENL = 'Age_of_Enlightenment'
FR = 'Timeline_of_French_history'
MA = 'Middle_Ages'
TMA = 'Timeline_of_the_Middle_Ages'
EMP = 'Early_modern_period'
TAH = 'Timeline_of_ancient_history'
C19 = '19th_century'
K20 = 'Key_events_of_the_20th_century'

# name: (born, died, page, how). Negative = BCE. None = not used.
PEOPLE = {
    'Thales': (-624, -546, W, 'V'), 'Pythagoras': (-580, -500, W, 'V'), 'Heraclitus': (-535, -475, W, 'V'),
    'Parmenides': (-515, -450, W, 'V'), 'Zeno of Elea': (-490, -430, W, 'V'), 'Democritus': (-450, -370, W, 'V'),
    'Protagoras': (-481, -420, W, 'V'), 'Socrates': (-470, -399, W, 'V'), 'Plato': (-427, -347, W, 'V'),
    'Aristotle': (-384, -322, W, 'V'), 'Epicurus': (-341, -270, W, 'V'), 'Zeno of Citium': (-333, -264, W, 'V'),
    'Pyrrho': (-360, -270, W, 'V'),
    'Mahāvīra': (-599, -527, E, 'V'), 'Nāgārjuna': (150, 250, E, 'V'), 'Śaṅkara': (788, 820, E, 'V'),
    'Rāmānuja': (1017, 1137, E, 'V'), 'Madhva': (1238, 1317, E, 'V'),
    'Confucius': (-551, -479, E, 'V'), 'Mencius': (-372, -289, E, 'V'), 'Mozi': (-470, -390, E, 'V'),
    'Han Fei': (None, -233, E, 'V'), 'Xunzi': (-310, -237, E, 'V'), 'Zhu Xi': (1130, 1200, E, 'V'),
    'Wang Yangming': (1472, 1529, E, 'V'),
    # Islamic_philosophy gives al-Kindī 805–873 and al-Fārābī 873–950; the Western timeline gives 801 and 870
    # for the births. Only the deaths and the order of births are used, which agree on both pages.
    'al-Kindī': (805, 873, I, 'V'), 'al-Fārābī': (873, 950, I, 'V'), 'Ibn Sīnā': (980, 1037, I + ', ' + W, 'V'),
    'al-Ghazālī': (1058, 1111, I + ', ' + W, 'V'), 'Ibn Rushd': (1126, 1198, I + ', ' + W, 'V'),
    'Ibn Khaldūn': (1332, 1406, W, 'V'),
    'Augustine': (354, 430, W, 'V'), 'Boethius': (480, 524, W, 'V'), 'Anselm': (1034, 1109, W, 'V'),
    'Aquinas': (None, 1274, W, 'V'), 'Ockham': (1288, 1348, W, 'V'),
    'Descartes': (1596, 1650, W, 'V'), 'Spinoza': (1632, 1677, W, 'V'), 'Leibniz': (1646, 1716, W, 'V'),
    'Locke': (1632, 1704, W, 'V'), 'Berkeley': (1685, 1753, W, 'V'), 'Hume': (1711, 1776, W, 'V'),
    'Hobbes': (1588, 1679, W, 'V'), 'Rousseau': (1712, 1778, W, 'V'), 'Kant': (1724, 1804, W, 'V'),
    'Wollstonecraft': (1759, 1797, W, 'V'), 'Fichte': (1762, 1814, W, 'V'), 'Schelling': (1775, 1854, W, 'V'),
    'Hegel': (1770, 1831, W, 'V'), 'Schopenhauer': (1788, 1860, W, 'V'), 'Marx': (1818, 1883, W, 'V'),
    'Kierkegaard': (1813, 1855, W, 'V'), 'Nietzsche': (1844, 1900, W, 'V'), 'Husserl': (1859, 1938, W, 'V'),
    'Frege': (1848, 1925, W, 'V'), 'Russell': (1872, 1970, W, 'V'),
    'Heidegger': (1889, 1976, W, 'S'), 'Sartre': (1905, 1980, W, 'S'), 'Beauvoir': (1908, 1986, W, 'S'),
    'Camus': (1913, 1960, W, 'S'), 'Merleau-Ponty': (1908, 1961, W, 'S'), 'Wittgenstein': (1889, 1951, W, 'S'),
    'Carnap': (1891, 1970, W, 'S'), 'Ayer': (1910, 1989, W, 'S'), 'Quine': (1908, 2000, W, 'S'),
    'Austin': (1911, 1960, W, 'S'), 'Ryle': (1900, 1976, W, 'S'), 'Fanon': (1925, 1961, W, 'S'),
}

EVENTS = {
    'canon': (1025, TMA, 'V'), 'vesalius': (1543, EMP, 'V'), 'qin': (-221, TAH, 'V'),
    'muqaddimah': (1377, I, 'S'), 'west_ends': (476, MA + ', ' + TMA, 'V'), 'black_death_end': (1350, MA, 'V'),
    'two_treatises': (1689, ENL, 'V'), 'social_contract': (1762, ENL, 'V'), 'vindication': (1792, ENL, 'V'),
    'bastille': (1789, FR, 'V'), 'haiti': (1804, FR, 'V'), 'berlin_conf': (1884, C19, 'V'),
    'algeria': (1962, FR, 'V'), 'ww2_end': (1945, K20, 'S'),
}

results = []
covered = set()
used = set()


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))


def b(name):
    used.add(('p', name))
    v = PEOPLE[name][0]
    assert v is not None, name
    return v


def d(name):
    used.add(('p', name))
    v = PEOPLE[name][1]
    assert v is not None, name
    return v


def ev(key):
    used.add(('e', key))
    return EVENTS[key][0]


def span(ya, yb):
    """Years from year ya to later year yb, with no year 0."""
    return yb - ya - 1 if ya < 0 < yb else yb - ya


def life(name):
    return span(b(name), d(name))


def bayes(prior, ph, pn):
    return prior * ph / (prior * ph + (1 - prior) * pn)


def majority(n, p):
    return sum(comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(n // 2 + 1, n + 1))


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_hp_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# (topic, claimed, computed, tolerance, label)
MANUAL = [
    # 1.1 Presocratics
    ('hp-u1-1-1', 1024, 2 ** 10, 0, '10 halvings (G)'),
    ('hp-u1-1-1', 10, 90 / (10 - 1), 0, 'catch-up time, 90 m at 9 m/s (G)'),
    ('hp-u1-1-1', 78, life('Thales'), 0, 'Thales'),
    ('hp-u1-1-1', 25, span(b('Parmenides'), b('Zeno of Elea')), 0, 'Parmenides to Zeno births'),
    ('hp-u1-1-1', 100, 10 * 10, 0, 'Achilles’ distance (G)'),
    # 1.2 Socrates and the Sophists
    ('hp-u1-1-2', 71, life('Socrates'), 0, 'Socrates'),
    ('hp-u1-1-2', 8, 2 ** 3, 0, 'truth-table rows for 3 claims'),
    ('hp-u1-1-2', 61, life('Protagoras'), 0, 'Protagoras'),
    ('hp-u1-1-2', 43, span(b('Socrates'), b('Plato')), 0, 'Socrates to Plato births'),
    ('hp-u1-1-2', 6, comb(4, 2), 0, 'pairs of 4 beliefs'),
    # 1.3 Plato
    ('hp-u1-1-3', 4, 18 / 3 * 2 / 3, 0, 'divided line middle segments (G)'),
    ('hp-u1-1-3', 5, 5, 0, 'number of regular convex polyhedra (theorem)'),
    ('hp-u1-1-3', 80, life('Plato'), 0, 'Plato'),
    ('hp-u1-1-3', 43, span(b('Plato'), b('Aristotle')), 0, 'Plato to Aristotle births'),
    ('hp-u1-1-3', 12, 2 - 20 + 30, 0, 'Euler: F = 2 − V + E (G)'),
    # 1.4 Aristotle
    ('hp-u1-1-4', 256, 4 * 4 ** 3, 0, '4 figures × 4³ moods'),
    ('hp-u1-1-4', 62, life('Aristotle'), 0, 'Aristotle'),
    ('hp-u1-1-4', 64, 4 ** 3, 0, 'moods per figure'),
    ('hp-u1-1-4', 25, span(d('Plato'), d('Aristotle')), 0, 'Plato to Aristotle deaths'),
    ('hp-u1-1-4', 6, (10 + 2) / 2, 0, 'arithmetic mean of 10 and 2 (G: Aristotle’s example)'),
    # 1.5 Hellenistic
    ('hp-u1-1-5', 71, life('Epicurus'), 0, 'Epicurus'),
    ('hp-u1-1-5', 6, 2 - (6 - 10), 0, 'simple meal vs feast (G)'),
    ('hp-u1-1-5', 69, life('Zeno of Citium'), 0, 'Zeno of Citium'),
    ('hp-u1-1-5', 90, life('Pyrrho'), 0, 'Pyrrho'),
    ('hp-u1-1-5', 2, 8 - 0.5 * 12, 0, 'expected net value (G)'),
    # 2.1 Vedas and Upanishads
    ('hp-u2-2-1', 25, 100 / 4, 0, 'four stages of 100 years (G)'),
    ('hp-u2-2-1', 1314, span(d('Mahāvīra'), b('Śaṅkara')), 0, 'Mahāvīra’s death to Śaṅkara’s birth'),
    ('hp-u2-2-1', 32, life('Śaṅkara'), 0, 'Śaṅkara'),
    ('hp-u2-2-1', 24, 96 / 4, 0, 'four stages of 96 years (G)'),
    ('hp-u2-2-1', 1346, span(d('Mahāvīra'), d('Śaṅkara')), 0, 'Mahāvīra’s death to Śaṅkara’s death'),
    # 2.2 Buddhism
    ('hp-u2-2-2', 11, 12 - 1, 0, 'links between 12 (G)'),
    ('hp-u2-2-2', 676, span(d('Mahāvīra'), b('Nāgārjuna')), 0, 'Mahāvīra’s death to Nāgārjuna’s birth'),
    ('hp-u2-2-2', 4, 2 ** 2, 0, 'true/false combinations for a pair'),
    ('hp-u2-2-2', 3, 8 - 2 - 3, 0, 'ethical factors of the Eightfold Path (G)'),
    ('hp-u2-2-2', 100, life('Nāgārjuna'), 0, 'Nāgārjuna'),
    # 2.3 Jainism
    ('hp-u2-2-3', 7, 2 ** 3 - 1, 0, 'non-empty combinations of 3'),
    ('hp-u2-2-3', 72, life('Mahāvīra'), 0, 'Mahāvīra'),
    ('hp-u2-2-3', 15, 2 ** 4 - 1, 0, 'non-empty combinations of 4'),
    ('hp-u2-2-3', 48, span(b('Mahāvīra'), b('Confucius')), 0, 'Mahāvīra to Confucius births'),
    ('hp-u2-2-3', 21, comb(7, 2), 0, 'pairs of 7 standpoints (G)'),
    # 2.4 Nyāya and Vaiśeṣika
    ('hp-u2-2-4', 2, 5 - 3, 0, 'members of the two inference forms'),
    ('hp-u2-2-4', 0.99, (99 + 1) / (99 + 2), 0.001, 'rule of succession 99/99'),
    ('hp-u2-2-4', 6, 2 * 3, 0, 'atoms in a triad (G)'),
    ('hp-u2-2-4', 0.909, (9 + 1) / (9 + 2), 0.001, 'rule of succession 9/9'),
    ('hp-u2-2-4', 15, 3 * 5, 0, 'statements in three inferences (G)'),
    # 2.5 Vedānta
    ('hp-u2-2-5', 32, life('Śaṅkara'), 0, 'Śaṅkara'),
    ('hp-u2-2-5', 197, span(d('Śaṅkara'), b('Rāmānuja')), 0, 'Śaṅkara’s death to Rāmānuja’s birth'),
    ('hp-u2-2-5', 120, life('Rāmānuja'), 0, 'Rāmānuja'),
    ('hp-u2-2-5', 101, span(d('Rāmānuja'), b('Madhva')), 0, 'Rāmānuja’s death to Madhva’s birth'),
    ('hp-u2-2-5', 79, life('Madhva'), 0, 'Madhva'),
    # 3.1 Confucius and Mencius
    ('hp-u3-3-1', 72, life('Confucius'), 0, 'Confucius'),
    ('hp-u3-3-1', 107, span(d('Confucius'), b('Mencius')), 0, 'Confucius’ death to Mencius’ birth'),
    ('hp-u3-3-1', 83, life('Mencius'), 0, 'Mencius'),
    ('hp-u3-3-1', 62, span(b('Mencius'), b('Xunzi')), 0, 'Mencius to Xunzi births'),
    ('hp-u3-3-1', 11.1, 100 / 9, 0.05, 'well-field 1 of 9 (G)'),
    # 3.2 Laozi and Zhuangzi
    ('hp-u3-3-2', 81, 37 + 44, 0, 'Daodejing chapters (G: traditional division)'),
    ('hp-u3-3-2', 228, 12 * 19, 0, 'knives (G: from the text)'),
    ('hp-u3-3-2', 12, 360 / 30, 0, 'spoke angle (G: from the text)'),
    ('hp-u3-3-2', 19, 1 * 19, 0, 'knives (G)'),
    ('hp-u3-3-2', 9, 81 / 9, 0, 'chapters a week (G)'),
    # 3.3 Mohism and Legalism
    ('hp-u3-3-3', 80, life('Mozi'), 0, 'Mozi'),
    ('hp-u3-3-3', 12, span(d('Han Fei'), ev('qin')), 0, 'Han Fei’s death to Qin unification'),
    ('hp-u3-3-3', 73, life('Xunzi'), 0, 'Xunzi'),
    ('hp-u3-3-3', 1000, 1000 * 2 - 200 * 5, 0, 'net benefit (G)'),
    ('hp-u3-3-3', 9, span(d('Confucius'), b('Mozi')), 0, 'Confucius’ death to Mozi’s birth'),
    # 3.4 Neo-Confucianism
    ('hp-u3-3-4', 70, life('Zhu Xi'), 0, 'Zhu Xi'),
    ('hp-u3-3-4', 57, life('Wang Yangming'), 0, 'Wang Yangming'),
    ('hp-u3-3-4', 272, span(d('Zhu Xi'), b('Wang Yangming')), 0, 'Zhu Xi’s death to Wang’s birth'),
    ('hp-u3-3-4', 9, 4 + 5, 0, 'Four Books and Five Classics (G: by name)'),
    ('hp-u3-3-4', 1418, span(d('Mencius'), b('Zhu Xi')), 0, 'Mencius’ death to Zhu Xi’s birth'),
    # 4.1 al-Kindī and al-Fārābī
    ('hp-u4-4-1', 77, span(d('al-Kindī'), d('al-Fārābī')), 0, 'al-Kindī’s to al-Fārābī’s death'),
    ('hp-u4-4-1', 30, span(d('al-Fārābī'), b('Ibn Sīnā')), 0, 'al-Fārābī’s death to Ibn Sīnā’s birth'),
    ('hp-u4-4-1', 1194, span(d('Aristotle'), d('al-Kindī')), 0, 'Aristotle’s death to al-Kindī’s death'),
    ('hp-u4-4-1', 248, span(d('al-Fārābī'), d('Ibn Rushd')), 0, 'al-Fārābī’s to Ibn Rushd’s death'),
    ('hp-u4-4-1', 1296, span(d('Plato'), d('al-Fārābī')), 0, 'Plato’s to al-Fārābī’s death'),
    # 4.2 Ibn Sīnā
    ('hp-u4-4-2', 57, life('Ibn Sīnā'), 0, 'Ibn Sīnā'),
    ('hp-u4-4-2', 45, span(b('Ibn Sīnā'), ev('canon')), 0, 'age at the Canon'),
    ('hp-u4-4-2', 78, span(b('Ibn Sīnā'), b('al-Ghazālī')), 0, 'Ibn Sīnā to al-Ghazālī births'),
    ('hp-u4-4-2', 518, span(ev('canon'), ev('vesalius')), 0, 'Canon to Vesalius'),
    ('hp-u4-4-2', 1363, span(b('Aristotle'), b('Ibn Sīnā')), 0, 'Aristotle to Ibn Sīnā births'),
    # 4.3 al-Ghazālī
    ('hp-u4-4-3', 53, life('al-Ghazālī'), 0, 'al-Ghazālī'),
    ('hp-u4-4-3', 2.5, 30 / 12, 0, 'Jupiter vs Saturn circuits (G)'),
    ('hp-u4-4-3', 21, span(d('Ibn Sīnā'), b('al-Ghazālī')), 0, 'Ibn Sīnā’s death to al-Ghazālī’s birth'),
    ('hp-u4-4-3', 15, span(d('al-Ghazālī'), b('Ibn Rushd')), 0, 'al-Ghazālī’s death to Ibn Rushd’s birth'),
    ('hp-u4-4-3', 12, 360 / 30, 0, 'Saturn circuits in 360 years (G)'),
    # 4.4 Ibn Rushd
    ('hp-u4-4-4', 72, life('Ibn Rushd'), 0, 'Ibn Rushd'),
    ('hp-u4-4-4', 1447, span(d('Aristotle'), b('Ibn Rushd')), 0, 'Aristotle’s death to Ibn Rushd’s birth'),
    ('hp-u4-4-4', 87, span(d('al-Ghazālī'), d('Ibn Rushd')), 0, 'al-Ghazālī’s to Ibn Rushd’s death'),
    ('hp-u4-4-4', 76, span(d('Ibn Rushd'), d('Aquinas')), 0, 'Ibn Rushd’s to Aquinas’ death'),
    ('hp-u4-4-4', 206, span(b('Ibn Rushd'), b('Ibn Khaldūn')), 0, 'Ibn Rushd to Ibn Khaldūn births'),
    # 4.5 Ibn Khaldūn
    ('hp-u4-4-5', 74, life('Ibn Khaldūn'), 0, 'Ibn Khaldūn'),
    ('hp-u4-4-5', 120, 3 * 40, 0, 'three generations of 40 years (G)'),
    ('hp-u4-4-5', 45, span(b('Ibn Khaldūn'), ev('muqaddimah')), 0, 'age at the Muqaddimah draft'),
    ('hp-u4-4-5', 134, span(d('Ibn Rushd'), b('Ibn Khaldūn')), 0, 'Ibn Rushd’s death to Ibn Khaldūn’s birth'),
    ('hp-u4-4-5', 5, 600 / 120, 0, 'dynasties in 600 years (G)'),
    # 5.1 Augustine
    ('hp-u5-5-1', 76, life('Augustine'), 0, 'Augustine'),
    ('hp-u5-5-1', 50, span(d('Augustine'), b('Boethius')), 0, 'Augustine’s death to Boethius’ birth'),
    ('hp-u5-5-1', 700, span(d('Plato'), b('Augustine')), 0, 'Plato’s death to Augustine’s birth'),
    ('hp-u5-5-1', 3, comb(3, 2), 0, 'pairs of three presents'),
    ('hp-u5-5-1', 46, span(d('Augustine'), ev('west_ends')), 0, 'Augustine’s death to 476'),
    # 5.2 Boethius
    ('hp-u5-5-2', 44, life('Boethius'), 0, 'Boethius'),
    ('hp-u5-5-2', 4, span(ev('west_ends'), b('Boethius')), 0, '476 to Boethius’ birth'),
    ('hp-u5-5-2', 0.03125, 0.5 ** 5, 0.0001, 'five turns at 1/2 (G)'),
    ('hp-u5-5-2', 510, span(d('Boethius'), b('Anselm')), 0, 'Boethius’ death to Anselm’s birth'),
    ('hp-u5-5-2', 3, 5 - 2, 0, 'predicables besides genus and species'),
    # 5.3 Anselm
    ('hp-u5-5-3', 75, life('Anselm'), 0, 'Anselm'),
    ('hp-u5-5-3', 165, span(d('Anselm'), d('Aquinas')), 0, 'Anselm’s to Aquinas’ death'),
    ('hp-u5-5-3', 604, span(d('Augustine'), b('Anselm')), 0, 'Augustine’s death to Anselm’s birth'),
    ('hp-u5-5-3', 4, 2 * 2, 0, 'combinations of two yes/no properties'),
    ('hp-u5-5-3', 2, span(d('Anselm'), d('al-Ghazālī')), 0, 'Anselm’s to al-Ghazālī’s death'),
    # 5.4 Aquinas
    ('hp-u5-5-4', 76, span(d('Ibn Rushd'), d('Aquinas')), 0, 'Ibn Rushd’s to Aquinas’ death'),
    ('hp-u5-5-4', 1595, span(d('Aristotle'), d('Aquinas')), 0, 'Aristotle’s to Aquinas’ death'),
    ('hp-u5-5-4', 0.6, 3 / 5, 0.001, 'three of the Five Ways'),
    ('hp-u5-5-4', 237, span(d('Ibn Sīnā'), d('Aquinas')), 0, 'Ibn Sīnā’s to Aquinas’ death'),
    ('hp-u5-5-4', 5, 5 / 1, 0, 'saved to harmed (G)'),
    # 5.5 Ockham
    ('hp-u5-5-5', 60, life('Ockham'), 0, 'Ockham'),
    ('hp-u5-5-5', 2, 5 - 3, 0, 'entities saved (G)'),
    ('hp-u5-5-5', 14, span(d('Aquinas'), b('Ockham')), 0, 'Aquinas’ death to Ockham’s birth'),
    ('hp-u5-5-5', 11, 10 + 1, 0, 'realist count (G)'),
    ('hp-u5-5-5', 2, span(d('Ockham'), ev('black_death_end')), 0, 'Ockham’s death to the end of the Black Death'),
    # 6.1 Descartes
    ('hp-u6-6-1', 54, life('Descartes'), 0, 'Descartes'),
    ('hp-u6-6-1', 5, math.hypot(4 - 1, 6 - 2), 0, 'distance (1,2)–(4,6)'),
    ('hp-u6-6-1', 248, span(d('Ockham'), b('Descartes')), 0, 'Ockham’s death to Descartes’ birth'),
    ('hp-u6-6-1', 2, (5 - 1) / (2 - 0), 0, 'slope'),
    ('hp-u6-6-1', 0.729, 0.9 ** 3, 0.001, 'three reliable reports (G)'),
    # 6.2 Spinoza and Leibniz
    ('hp-u6-6-2', 45, life('Spinoza'), 0, 'Spinoza'),
    ('hp-u6-6-2', 1101, int(bin(13)[2:]), 0, '13 in binary'),
    ('hp-u6-6-2', 70, life('Leibniz'), 0, 'Leibniz'),
    ('hp-u6-6-2', 11, int('1011', 2), 0, '1011 in binary'),
    ('hp-u6-6-2', 14, span(b('Spinoza'), b('Leibniz')), 0, 'Spinoza to Leibniz births'),
    # 6.3 Locke, Berkeley, Hume
    ('hp-u6-6-3', 72, life('Locke'), 0, 'Locke'),
    ('hp-u6-6-3', 65, life('Hume'), 0, 'Hume'),
    ('hp-u6-6-3', 68, life('Berkeley'), 0, 'Berkeley'),
    ('hp-u6-6-3', 0.917, 11 / 12, 0.001, 'rule of succession 10/10'),
    ('hp-u6-6-3', 57, span(b('Locke'), ev('two_treatises')), 0, 'Locke’s age at the Two Treatises'),
    # 6.4 Rationalism vs empiricism
    ('hp-u6-6-4', 0.8, bayes(0.5, 0.8, 0.2), 0.001, 'Bayes (G)'),
    ('hp-u6-6-4', 74, span(d('Descartes'), b('Kant')), 0, 'Descartes’ death to Kant’s birth'),
    ('hp-u6-6-4', 0.429, bayes(0.2, 0.9, 0.3), 0.001, 'Bayes (G)'),
    ('hp-u6-6-4', 5, span(b('Hume'), d('Leibniz')), 0, 'Hume’s birth to Leibniz’s death'),
    ('hp-u6-6-4', 0.941, bayes(0.8, 0.8, 0.2), 0.001, 'Bayes (G)'),
    # 7.1 Social contract
    ('hp-u7-7-1', 91, life('Hobbes'), 0, 'Hobbes'),
    ('hp-u7-7-1', 6, 3 + 3, 0, 'joint cooperative payoff (G)'),
    ('hp-u7-7-1', 10, span(d('Hobbes'), ev('two_treatises')), 0, 'Hobbes’ death to the Two Treatises'),
    ('hp-u7-7-1', 73, span(ev('two_treatises'), ev('social_contract')), 0, 'Two Treatises to Social Contract'),
    ('hp-u7-7-1', 2, 5 - 3, 0, 'temptation gain (G)'),
    # 7.2 Rousseau
    ('hp-u7-7-2', 66, life('Rousseau'), 0, 'Rousseau'),
    ('hp-u7-7-2', 0.648, majority(3, 0.6), 0.001, 'majority of 3 at p = 0.6 (G)'),
    ('hp-u7-7-2', 50, span(b('Rousseau'), ev('social_contract')), 0, 'Rousseau’s age at the Social Contract'),
    ('hp-u7-7-2', 11, span(d('Rousseau'), ev('bastille')), 0, 'Rousseau’s death to the Bastille'),
    ('hp-u7-7-2', 0.683, majority(5, 0.6), 0.001, 'majority of 5 at p = 0.6 (G)'),
    # 7.3 Kant
    ('hp-u7-7-3', 80, life('Kant'), 0, 'Kant'),
    ('hp-u7-7-3', 28, span(d('Hume'), d('Kant')), 0, 'Hume’s to Kant’s death'),
    ('hp-u7-7-3', 13, span(b('Hume'), b('Kant')), 0, 'Hume to Kant births'),
    ('hp-u7-7-3', 12, 4 * 3, 0, 'categories'),
    ('hp-u7-7-3', 8, 4 * 2, 0, 'antinomy claims'),
    # 7.4 Wollstonecraft
    ('hp-u7-7-4', 38, life('Wollstonecraft'), 0, 'Wollstonecraft'),
    ('hp-u7-7-4', 33, span(b('Wollstonecraft'), ev('vindication')), 0, 'her age at the Vindication'),
    ('hp-u7-7-4', 3, span(ev('bastille'), ev('vindication')), 0, 'Bastille to Vindication'),
    ('hp-u7-7-4', 5, span(ev('vindication'), d('Wollstonecraft')), 0, 'Vindication to her death'),
    ('hp-u7-7-4', 30, span(ev('social_contract'), ev('vindication')), 0, 'Social Contract to Vindication'),
    # 8.1 Fichte and Schelling
    ('hp-u8-8-1', 52, life('Fichte'), 0, 'Fichte'),
    ('hp-u8-8-1', 79, life('Schelling'), 0, 'Schelling'),
    ('hp-u8-8-1', 13, span(b('Fichte'), b('Schelling')), 0, 'Fichte to Schelling births'),
    ('hp-u8-8-1', 38, span(b('Kant'), b('Fichte')), 0, 'Kant to Fichte births'),
    ('hp-u8-8-1', 40, span(d('Fichte'), d('Schelling')), 0, 'Fichte’s to Schelling’s death'),
    # 8.2 Hegel
    ('hp-u8-8-2', 61, life('Hegel'), 0, 'Hegel'),
    ('hp-u8-8-2', 27, span(d('Kant'), d('Hegel')), 0, 'Kant’s to Hegel’s death'),
    ('hp-u8-8-2', 8, span(b('Fichte'), b('Hegel')), 0, 'Fichte to Hegel births'),
    ('hp-u8-8-2', 5, span(b('Hegel'), b('Schelling')), 0, 'Hegel to Schelling births'),
    ('hp-u8-8-2', 19, span(b('Hegel'), ev('bastille')), 0, 'Hegel’s age at the Bastille'),
    # 8.3 Schopenhauer
    ('hp-u8-8-3', 72, life('Schopenhauer'), 0, 'Schopenhauer'),
    ('hp-u8-8-3', 29, span(d('Hegel'), d('Schopenhauer')), 0, 'Hegel’s to Schopenhauer’s death'),
    ('hp-u8-8-3', 64, span(b('Kant'), b('Schopenhauer')), 0, 'Kant to Schopenhauer births'),
    ('hp-u8-8-3', 16, span(b('Schopenhauer'), d('Kant')), 0, 'Schopenhauer’s age at Kant’s death'),
    ('hp-u8-8-3', 16, span(b('Nietzsche'), d('Schopenhauer')), 0, 'Nietzsche’s age at Schopenhauer’s death'),
    # 8.4 Marx
    ('hp-u8-8-4', 65, life('Marx'), 0, 'Marx'),
    ('hp-u8-8-4', 1.5, (10 - 4) / 4, 0.001, 'rate of surplus value (G)'),
    ('hp-u8-8-4', 0.6, (8 - 5) / 5, 0.001, 'rate of surplus value (G)'),
    ('hp-u8-8-4', 13, span(b('Marx'), d('Hegel')), 0, 'Marx’s age at Hegel’s death'),
    ('hp-u8-8-4', 52, span(d('Hegel'), d('Marx')), 0, 'Hegel’s to Marx’s death'),
    # 9.1 Kierkegaard
    ('hp-u9-9-1', 42, life('Kierkegaard'), 0, 'Kierkegaard'),
    ('hp-u9-9-1', 24, span(d('Hegel'), d('Kierkegaard')), 0, 'Hegel’s to Kierkegaard’s death'),
    ('hp-u9-9-1', 43, span(b('Hegel'), b('Kierkegaard')), 0, 'Hegel to Kierkegaard births'),
    ('hp-u9-9-1', 5, span(b('Kierkegaard'), b('Marx')), 0, 'Kierkegaard to Marx births'),
    ('hp-u9-9-1', 2, 3 - 1, 0, 'transitions between three stages'),
    # 9.2 Nietzsche
    ('hp-u9-9-2', 56, life('Nietzsche'), 0, 'Nietzsche'),
    ('hp-u9-9-2', 17, span(d('Marx'), d('Nietzsche')), 0, 'Marx’s to Nietzsche’s death'),
    ('hp-u9-9-2', 31, span(b('Kierkegaard'), b('Nietzsche')), 0, 'Kierkegaard to Nietzsche births'),
    ('hp-u9-9-2', 720, math.factorial(6), 0, '6! (G)'),
    ('hp-u9-9-2', 40, span(d('Schopenhauer'), d('Nietzsche')), 0, 'Schopenhauer’s to Nietzsche’s death'),
    # 9.3 Sartre and Beauvoir
    ('hp-u9-9-3', 75, life('Sartre'), 0, 'Sartre'),
    ('hp-u9-9-3', 78, life('Beauvoir'), 0, 'Beauvoir'),
    ('hp-u9-9-3', 3, span(b('Sartre'), b('Beauvoir')), 0, 'Sartre to Beauvoir births'),
    ('hp-u9-9-3', 6, span(d('Sartre'), d('Beauvoir')), 0, 'Sartre’s to Beauvoir’s death'),
    ('hp-u9-9-3', 20, span(b('Sartre'), b('Fanon')), 0, 'Sartre to Fanon births'),
    # 9.4 Camus
    ('hp-u9-9-4', 47, life('Camus'), 0, 'Camus'),
    ('hp-u9-9-4', 2, span(d('Camus'), ev('algeria')), 0, 'Camus’ death to Algerian independence'),
    ('hp-u9-9-4', 8, span(b('Sartre'), b('Camus')), 0, 'Sartre to Camus births'),
    ('hp-u9-9-4', 6, 24 / (3 + 1), 0, 'Sisyphus cycles (G)'),
    ('hp-u9-9-4', 20, span(d('Camus'), d('Sartre')), 0, 'Camus’ to Sartre’s death'),
    # 10.1 Husserl
    ('hp-u10-10-1', 79, life('Husserl'), 0, 'Husserl'),
    ('hp-u10-10-1', 38, span(d('Nietzsche'), d('Husserl')), 0, 'Nietzsche’s to Husserl’s death'),
    ('hp-u10-10-1', 15, span(b('Nietzsche'), b('Husserl')), 0, 'Nietzsche to Husserl births'),
    ('hp-u10-10-1', 11, span(b('Frege'), b('Husserl')), 0, 'Frege to Husserl births'),
    ('hp-u10-10-1', 41, span(b('Husserl'), 1900), 0, 'Husserl’s age in 1900'),
    # 10.2 Heidegger
    ('hp-u10-10-2', 87, life('Heidegger'), 0, 'Heidegger'),
    ('hp-u10-10-2', 30, span(b('Husserl'), b('Heidegger')), 0, 'Husserl to Heidegger births'),
    ('hp-u10-10-2', 38, span(d('Husserl'), d('Heidegger')), 0, 'Husserl’s to Heidegger’s death'),
    ('hp-u10-10-2', 16, span(b('Heidegger'), b('Sartre')), 0, 'Heidegger to Sartre births'),
    ('hp-u10-10-2', 56, span(b('Heidegger'), ev('ww2_end')), 0, 'Heidegger’s age in 1945'),
    # 10.3 Merleau-Ponty
    ('hp-u10-10-3', 53, life('Merleau-Ponty'), 0, 'Merleau-Ponty'),
    ('hp-u10-10-3', 23, span(d('Husserl'), d('Merleau-Ponty')), 0, 'Husserl’s to Merleau-Ponty’s death'),
    ('hp-u10-10-3', 49, span(b('Husserl'), b('Merleau-Ponty')), 0, 'Husserl to Merleau-Ponty births'),
    ('hp-u10-10-3', 25, span(d('Merleau-Ponty'), d('Beauvoir')), 0, 'Merleau-Ponty’s to Beauvoir’s death'),
    ('hp-u10-10-3', 30, span(b('Merleau-Ponty'), d('Husserl')), 0, 'his age at Husserl’s death'),
    # 11.1 Frege and Russell
    ('hp-u11-11-1', 77, life('Frege'), 0, 'Frege'),
    ('hp-u11-11-1', 98, life('Russell'), 0, 'Russell'),
    ('hp-u11-11-1', 8, 2 ** 3, 0, 'rows for 3 atoms'),
    ('hp-u11-11-1', 45, span(d('Frege'), d('Russell')), 0, 'Frege’s to Russell’s death'),
    ('hp-u11-11-1', 24, span(b('Frege'), b('Russell')), 0, 'Frege to Russell births'),
    # 11.2 Wittgenstein
    ('hp-u11-11-2', 62, life('Wittgenstein'), 0, 'Wittgenstein'),
    ('hp-u11-11-2', 16, 2 ** (2 ** 2), 0, 'truth functions of 2 atoms'),
    ('hp-u11-11-2', 16, 2 ** 4, 0, 'rows for 4 atoms'),
    ('hp-u11-11-2', 17, span(b('Russell'), b('Wittgenstein')), 0, 'Russell to Wittgenstein births'),
    ('hp-u11-11-2', 19, span(d('Wittgenstein'), d('Russell')), 0, 'Wittgenstein’s to Russell’s death'),
    # 11.3 Logical positivism
    ('hp-u11-11-3', 79, life('Carnap'), 0, 'Carnap'),
    ('hp-u11-11-3', 79, life('Ayer'), 0, 'Ayer'),
    ('hp-u11-11-3', 19, span(b('Carnap'), b('Ayer')), 0, 'Carnap to Ayer births'),
    ('hp-u11-11-3', 0.99, 100 / 101, 0.001, 'rule of succession 99/99'),
    ('hp-u11-11-3', 2, span(b('Wittgenstein'), b('Carnap')), 0, 'Wittgenstein to Carnap births'),
    # 11.4 Quine and ordinary language
    ('hp-u11-11-4', 92, life('Quine'), 0, 'Quine'),
    ('hp-u11-11-4', 49, life('Austin'), 0, 'Austin'),
    ('hp-u11-11-4', 17, span(b('Carnap'), b('Quine')), 0, 'Carnap to Quine births'),
    ('hp-u11-11-4', 11, span(d('Ayer'), d('Quine')), 0, 'Ayer’s to Quine’s death'),
    ('hp-u11-11-4', 1, span(b('Ayer'), b('Austin')), 0, 'Ayer to Austin births'),
    # 12.1 Philosophy of mind
    ('hp-u12-12-1', 1024, 2 ** 10, 0, 'states of 10 binary units'),
    ('hp-u12-12-1', 76, life('Ryle'), 0, 'Ryle'),
    ('hp-u12-12-1', 326, span(d('Descartes'), d('Ryle')), 0, 'Descartes’ to Ryle’s death'),
    ('hp-u12-12-1', 1000000, 1000 * 1000, 0, 'connections (G)'),
    ('hp-u12-12-1', 0.092, bayes(0.01, 0.9, 0.09), 0.001, 'base-rate Bayes (G)'),
    # 12.2 Feminist philosophy
    ('hp-u12-12-2', 116, span(ev('vindication'), b('Beauvoir')), 0, 'Vindication to Beauvoir’s birth'),
    ('hp-u12-12-2', 25, 100 * 5 / 20, 0, 'share of a panel (G)'),
    ('hp-u12-12-2', 149, span(b('Wollstonecraft'), b('Beauvoir')), 0, 'Wollstonecraft to Beauvoir births'),
    ('hp-u12-12-2', 18, 100 - 82, 0, 'pay gap (G)'),
    ('hp-u12-12-2', 189, span(d('Wollstonecraft'), d('Beauvoir')), 0, 'Wollstonecraft’s to Beauvoir’s death'),
    # 12.3 Africana and decolonial
    ('hp-u12-12-3', 36, life('Fanon'), 0, 'Fanon'),
    ('hp-u12-12-3', 1, span(d('Fanon'), ev('algeria')), 0, 'Fanon’s death to Algerian independence'),
    ('hp-u12-12-3', 15, span(ev('bastille'), ev('haiti')), 0, 'Bastille to Haiti'),
    ('hp-u12-12-3', 78, span(ev('berlin_conf'), ev('algeria')), 0, 'Berlin Conference to Algeria'),
    ('hp-u12-12-3', 94, span(d('Hegel'), b('Fanon')), 0, 'Hegel’s death to Fanon’s birth'),
    # 12.4 Applied ethics
    ('hp-u12-12-4', 8, 10 * 0.8, 1e-9, 'QALYs (G)'),
    ('hp-u12-12-4', 5000, 40000 / 8, 0, 'cost per QALY (G)'),
    ('hp-u12-12-4', 3, 5 * 0.6, 1e-9, 'QALYs (G)'),
    ('hp-u12-12-4', 10000, 30000 / 3, 0, 'cost per QALY (G)'),
    ('hp-u12-12-4', 2, 3 * 4 - 5 * 2, 0, 'difference in total benefit (G)'),
]


def numeric_answers(spec):
    for i, c in enumerate(spec.get('checks', [])):
        if c.get('num') is not None:
            yield f'guided step {i + 1}', c['num'], c.get('tol', 0)
    for i, q in enumerate(spec.get('qs', [])):
        if q.get('num') is not None:
            yield f'question {i + 1}', q['num'], q.get('tol', 0)


def bench_and_practical_checks(data):
    import numpy as np

    def chk(label, ok):
        record('benches', label, bool(ok))

    # The lab games' year table must match the checked dates.
    for name, (born, died) in data['years'].items():
        p = PEOPLE.get(name)
        chk(f'{name}: lab-game years {born}–{died} match the checked dates', p is not None and p[0] == born and p[1] == died)
        used.add(('p', name))
    # Chronology rounds: names in the answer order must have strictly increasing birth years.
    for bench, names in data['orders']:
        ys = [PEOPLE[n][0] for n in names]
        chk(f'{bench}: chronology {", ".join(names)} follows the birth years {ys}', all(y is not None for y in ys) and all(ys[i] < ys[i + 1] for i in range(len(ys) - 1)))
    # Year dials: target matches, the grid reaches it, and the start is not already right.
    for dl in data['dials']:
        p = PEOPLE[dl['name']]
        y = p[0] if dl['which'] == 'born' else p[1]
        lo, hi = dl['range']
        grid = range(int(lo), int(hi) + 1)
        best = min(abs(v - dl['target']) for v in grid)
        chk(f"{dl['bench']}: dial {dl['name']} {dl['which']} = {dl['target']}", abs(y) == dl['target'] and best <= 0.25 * dl['tol'] and abs(dl['start'] - dl['target']) > 0.25 * dl['tol'])
    # Other dials, recomputed independently: (topic, label, f, (lo, hi), step, start, target, tol).
    dials = [
        ('hp-u2-2-3', '2^n − 1 = 7', lambda n: 2 ** n - 1, (1, 6), 1, 5, 7, 0.5),
        ('hp-u3-3-1', '100/n = 11.1', lambda n: 100 / n, (2, 20), 1, 4, 11.1, 0.3),
        ('hp-u3-3-2', '360/n = 12', lambda n: 360 / n, (3, 60), 1, 10, 12, 0.5),
        ('hp-u5-5-2', '0.5^n = 1/32', lambda n: 0.5 ** n, (1, 10), 1, 2, 0.03125, 0.005),
        ('hp-u6-6-1', 'distance (1,2)–(4,y) = 5', lambda y: math.hypot(3, y - 2), (2, 10), 0.5, 9, 5, 0.1),
        ('hp-u6-6-3', '(n+1)/(n+2) = 0.99', lambda n: (n + 1) / (n + 2), (0, 200), 1, 10, 0.99, 0.002),
        ('hp-u6-6-4', 'posterior = 0.5', lambda p: bayes(p, 0.9, 0.3), (0.01, 0.99), 0.01, 0.8, 0.5, 0.02),
        ('hp-u7-7-2', 'majority of n at 0.6 = 0.9', lambda n: majority(int(round(n)), 0.6), (1, 101), 2, 5, 0.9, 0.02),
        ('hp-u8-8-4', '(h − 4)/4 = 1.5', lambda h: (h - 4) / 4, (4, 14), 0.5, 6, 1.5, 0.05),
        ('hp-u9-9-2', 'n! = 720', lambda n: math.factorial(int(round(n))), (1, 10), 1, 3, 720, 1),
        ('hp-u11-11-1', '2^n = 32', lambda n: 2 ** n, (1, 10), 1, 2, 32, 0.5),
        ('hp-u11-11-2', '2^(2^n) = 16', lambda n: 2 ** (2 ** n), (1, 4), 1, 3, 16, 1),
        ('hp-u12-12-1', '2^n = 1024', lambda n: 2 ** n, (1, 20), 1, 4, 1024, 1),
        ('hp-u12-12-4', '0.8y = 8', lambda y: 0.8 * y, (0, 20), 0.5, 15, 8, 0.1),
    ]
    for topic, label, f, (lo, hi), step, start, target, tol in dials:
        n = int(round((hi - lo) / step))
        grid = [lo + i * step for i in range(n + 1)]
        best = min(grid, key=lambda v: abs(f(v) - target))
        chk(f'{topic}: {label}: best setting {best:.4g} lands within a quarter of the tolerance', abs(f(best) - target) <= 0.25 * tol + 1e-12)
        chk(f'{topic}: {label}: the start {start} is not already right', abs(f(start) - target) > 0.25 * tol)

    def pchk(label, ok):
        record('practicals', label, bool(ok))

    gen = np.random.default_rng(2026)
    # Validity: random two-premise forms; a row fails when both premises are true and the conclusion false.
    for n in [1, 2, 3, 4]:
        rows = 2 ** n
        t = gen.random((20000, 3, rows)) < 0.5
        bad = (t[:, 0] & t[:, 1] & ~t[:, 2]).any(axis=1)
        share = 1 - bad.mean()
        theory = (7 / 8) ** rows
        pchk(f'validity-table: {n} atoms: valid share {share:.4f} vs (7/8)^{rows} = {theory:.4f}', abs(share - theory) < 0.01)
    # Classic forms by brute force.
    imp = lambda a, c: (not a) or c  # noqa: E731
    rows4 = [(p, q) for p in (True, False) for q in (True, False)]
    valid = lambda prem, concl: all((not all(prem(p, q))) or concl(p, q) for p, q in rows4)  # noqa: E731
    pchk('validity-table: modus ponens valid, affirming the consequent invalid',
         valid(lambda p, q: [imp(p, q), p], lambda p, q: q) and not valid(lambda p, q: [imp(p, q), q], lambda p, q: p))

    # Iterated prisoner's dilemma: an independent tournament with the same five strategies.
    T, R, P, S = 5, 3, 1, 0

    def pay(x, y):
        return R if x and y else S if x else T if y else P

    def mv(s, mine, theirs):
        if s == 0:
            return True
        if s == 1:
            return False
        if s == 2:
            return theirs[-1] if theirs else True
        if s == 3:
            return all(theirs)
        return bool(gen.random() < 0.5)

    def tourney(rounds):
        tot = [0.0] * 5
        for a in range(5):
            for c in range(5):
                ma, mb = [], []
                for _ in range(rounds):
                    x, y = mv(a, ma, mb), mv(c, mb, ma)
                    ma.append(x)
                    mb.append(y)
                    tot[a] += pay(x, y)
        return [t / (5 * rounds) for t in tot]

    one = tourney(1)
    long_ = [tourney(100) for _ in range(5)]
    pchk(f'iterated-dilemma: one round: tit for tat {one[2]:.2f} < always defect {one[1]:.2f}', one[2] < one[1])
    pchk('iterated-dilemma: 100 rounds: tit for tat beats always defect in 5 of 5 tournaments', all(t[2] > t[1] for t in long_))

    # Condorcet jury: binomial simulation against the exact sum.
    for n in [1, 5, 25, 101]:
        share = (gen.binomial(n, 0.6, 50000) > n / 2).mean()
        pchk(f'condorcet-jury: {n} voters: {share:.4f} vs exact {majority(n, 0.6):.4f}', abs(share - majority(n, 0.6)) < 0.01)


def main():
    data = load()
    specs = data['notes']
    for topic, claimed, computed, tol, label in MANUAL:
        ok = abs(claimed - computed) <= tol + 1e-9 * max(1, abs(claimed))
        record(topic, f'recomputed: {label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')
        covered.add((topic, round(float(claimed), 9)))

    bench_and_practical_checks(data)

    for kind, k in sorted(used):
        page, how = (PEOPLE[k][2], PEOPLE[k][3]) if kind == 'p' else (EVENTS[k][1], EVENTS[k][2])
        record('facts', f'{k}: checked ({how}) against {page}', how in ('V', 'S'))

    uncovered = []
    for spec in specs:
        for where, value, _tol in numeric_answers(spec):
            if (spec['id'], round(float(value), 9)) not in covered:
                uncovered.append((spec['id'], where, value))
    claimed_topics = {m[0] for m in MANUAL}
    bad = [r for r in results if r[2] is False]
    for topic, label, ok, detail in results:
        if ok and os.environ.get('HP_QUIET'):
            continue
        print(f"{'ok ' if ok else 'BAD'} {topic:12} {label}" + (f'  [{detail}]' if detail else ''))
    for u in uncovered:
        print(f'UNCOVERED {u[0]} {u[1]}: {u[2]}')
    n_ans = sum(1 for s in specs for _ in numeric_answers(s))
    print(f'\n{sum(1 for r in results if r[2])} of {len(results)} checks agree; {len(specs)} topics parsed; '
          f'{n_ans} numeric answers, {len(uncovered)} not covered; {len(used)} dated people and events used.')
    if bad or uncovered or len(specs) != 51 or len(claimed_topics) != 51:
        sys.exit(1)


if __name__ == '__main__':
    main()
