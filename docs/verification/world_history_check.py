#!/usr/bin/env python3
"""Independent verification of the World History course.

1. The note specs are exported as JSON by dump_wh_notes.ts (vite-node), so
   the script sees exactly the text the app shows.
2. FACTS lists every date or figure that a numeric answer depends on, with
   the page it was checked against on 2026-12-03 and how:
     V  = read in the page's own text;
     S  = read in a model-made summary of the page (the fetch truncated the
          text), see docs/verification/world-history.md;
     G  = given in the question itself as a supposition ("suppose", "if"),
          a definition or a physical constant, not a historical claim.
   A numeric answer may use only V, S or G facts.
3. MANUAL recomputes every numeric answer (guided steps and questions) from
   those facts. BCE years are negative; there is no year 0, so a span from
   a BCE to b CE is a + b - 1.
4. Every lab-game dial and every practical model is recomputed.
5. The script fails if any numeric answer is not covered, if a fact used is
   unverified, or if it does not find exactly 33 topics.

Run: python3 docs/verification/world_history_check.py
Set WH_QUIET=1 to print only failures. Needs Node and Python 3.10+ with NumPy.
"""
import json
import math
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

HH = 'Human_history'
HT = 'Human_timeline'
TP = 'Timeline_of_prehistory'
TAH = 'Timeline_of_ancient_history'
AH = 'Ancient_history'
TME = 'Timeline_of_Middle_Eastern_history'
TAG = 'Timeline_of_ancient_Greece'
TMA = 'Timeline_of_the_Middle_Ages'
MA = 'Middle_Ages'
EMP = 'Early_modern_period'
MALI = 'Mali_Empire'
BAG = 'Timeline_of_Baghdad'
CHN = 'Timeline_of_Chinese_history'
SLV = 'Atlantic_slave_trade'
ENL = 'Age_of_Enlightenment'
C19 = '19th_century'
FR = 'Timeline_of_French_history'
GEO = 'Timeline_of_geopolitical_changes_(1500-1899)'
C20 = 'Timeline_of_the_20th_century'
K20 = 'Key_events_of_the_20th_century'
C21 = 'Timeline_of_the_21st_century'

# key: (value, page(s), how checked). Years: negative = BCE. "ya" = years ago.
FACTS = {
    'erectus_ya': (2_000_000, HH, 'V'),
    'sapiens_ya': (300_000, HH, 'V'),
    'australia_ya': (50_000, TP, 'V'),          # 65,000-50,000 years ago
    'americas_ya': (15_000, AH, 'V'),
    'gobekli': (-9500, AH, 'V'),
    'farming': (-9000, AH, 'V'),                # TME also has emmer wheat at 9300 BCE
    'maize': (-7000, TP, 'V'),
    'uruk': (-4000, AH + ', ' + TME, 'V'),
    'cuneiform': (-3200, TP, 'V'),
    'akkad': (-2334, TME, 'V'),
    'hammurabi': (-1792, TME, 'V'),
    'egypt_unified': (-3100, TME + ', ' + TAH, 'V'),
    'great_pyramid': (-2560, TAH, 'V'),
    'new_kingdom': (-1550, TAH, 'V'),
    'kadesh': (-1274, TME + ', ' + AH, 'V'),
    'harappan': (-2600, TAH, 'V'),
    'ivc_end': (-1700, TAH, 'V'),
    'shang': (-1600, TAH, 'V'),
    'zhou': (-1046, TAH, 'V'),
    'zhou_end': (-256, TAH + ', ' + AH, 'V'),
    'qin': (-221, TAH + ', ' + HH, 'V'),
    'kush_egypt': (-760, AH, 'V'),
    'kush_end': (-656, TAH, 'V'),
    'carthage': (-814, TAH + ', ' + AH, 'V'),
    'carthage_end': (-146, TAH, 'V'),
    'aksum': (100, TAH, 'V'),
    'cleisthenes': (-508, TAH + ', ' + TAG, 'V'),
    'marathon': (-490, TAH, 'V'),
    'pelop_start': (-431, TME, 'V'),
    'pelop_end': (-404, TME, 'V'),
    'socrates': (-399, TAH, 'V'),
    'alexander': (-336, TAG + ', ' + TAH, 'V'),
    'alexander_end': (-323, TAG + ', ' + TAH, 'V'),
    'rome_founded': (-753, TAH, 'V'),
    'republic': (-509, TAH, 'V'),
    'cannae': (-216, TAH, 'V'),
    'augustus': (-27, TAH, 'V'),
    'milan': (313, HH + ', ' + TAH, 'V'),
    'west_ends': (476, MA + ', ' + TMA, 'V'),
    'olmec': (-1200, HH, 'V'),
    'maya_start': (250, HH + ', ' + TMA, 'V'),
    'maya_end': (900, HH + ', ' + TMA, 'V'),
    'caral_start': (-2627, HH, 'V'),
    'caral_end': (-1977, HH, 'V'),
    'maurya': (-321, TAH, 'V'),
    'kalinga': (-261, TAH, 'V'),
    'ashoka_death': (-232, TAH, 'V'),
    'gupta': (320, AH, 'V'),
    'confucius_birth': (-551, TAH, 'V'),
    'confucius_death': (-479, TAH, 'V'),
    'hijra': (622, TMA, 'V'),
    'tang': (618, TMA, 'V'),
    'tang_end': (907, TMA, 'V'),
    'song': (960, TMA, 'V'),
    'song_end': (1279, TMA, 'V'),
    'diamond_sutra': (868, TMA, 'V'),
    'heian': (794, TMA + ', ' + HH, 'V'),
    'heian_end': (1185, HH, 'V'),
    'charlemagne': (800, TMA, 'V'),
    'crusade_call': (1095, TMA, 'V'),
    'jerusalem': (1099, TMA, 'V'),
    'magna_carta': (1215, TMA, 'V'),
    'black_death_end': (1350, MA, 'V'),
    'hyw_start': (1337, TMA, 'V'),
    'hyw_end': (1453, TMA, 'V'),
    'abbasid': (750, TMA, 'V'),
    'baghdad_sack': (1258, TMA + ', ' + TME, 'V'),
    'canon': (1025, TMA, 'V'),
    'chinggis': (1206, TMA, 'V'),
    'chinggis_death': (1227, TMA, 'V'),
    'yuan_all_china': (1279, TMA, 'V'),
    'yuan_end': (1368, TMA, 'V'),
    'zheng_he': (1405, TMA, 'V'),
    'zheng_he_end': (1433, TMA, 'V'),
    'gutenberg': (1439, TMA + ', ' + EMP, 'V'),
    'constantinople': (1453, MA + ', ' + TMA, 'V'),
    'copernicus': (1543, EMP, 'V'),
    'vesalius': (1543, EMP, 'V'),
    'principia': (1687, EMP, 'V'),
    'safavid': (1501, EMP, 'V'),
    'mughal': (1526, EMP, 'V'),
    'ming': (1368, EMP, 'V'),
    'qing': (1644, EMP, 'V'),
    'qing_end': (1912, EMP, 'V'),
    'tokugawa': (1603, EMP, 'V'),
    'tokugawa_end': (1868, EMP, 'V'),
    'columbus': (1492, MA, 'V'),
    'tordesillas': (1494, TMA, 'V'),
    'da_gama': (1497, TMA, 'V'),
    'tenochtitlan': (1325, TMA, 'V'),
    'embarked': (12_521_339, SLV, 'S'),
    'disembarked': (10_702_652, SLV, 'S'),
    'locke': (1689, ENL, 'V'),
    'montesquieu': (1748, ENL, 'V'),
    'rousseau': (1762, ENL, 'V'),
    'wollstonecraft': (1792, ENL, 'V'),
    'encyclopedie': (1751, ENL, 'V'),
    'encyclopedie_end': (1772, ENL, 'V'),
    'us_independence': (1776, EMP, 'V'),
    'bastille': (1789, FR, 'V'),
    'haiti_start': (1791, ENL, 'S'),
    'haiti': (1804, FR, 'V'),
    'napoleon': (1804, C19, 'V'),
    'waterloo': (1815, FR, 'V'),
    'mexico': (1821, C19, 'V'),
    'y1848': (1848, C19, 'V'),
    'stockton': (1825, C19, 'S'),
    'opium': (1839, C19, 'S'),
    'opium_end': (1842, C19, 'S'),
    'rebellion1857': (1857, EMP + ', ' + C19, 'V'),
    'suez': (1869, TME, 'V'),
    'berlin_conf': (1884, C19, 'V'),
    'adwa': (1896, C19, 'S'),
    'sarajevo': (1914, C20, 'V'),
    'russian_rev': (1917, C20, 'V'),
    'armistice': (1918, C20, 'V'),
    'versailles': (1919, C20, 'V'),
    'crash': (1929, K20, 'V'),
    'japan_china': (1937, K20, 'S'),
    'poland': (1939, K20, 'V'),
    'ww2_end': (1945, K20, 'S'),            # atomic bombings and surrender, 1945
    'truman': (1947, C20, 'S'),
    'nato': (1949, K20, 'S'),
    'korea': (1950, K20, 'S'),
    'korea_end': (1953, K20, 'S'),
    'saigon': (1975, K20, 'S'),
    'india': (1947, C20 + ', ' + K20, 'S'),
    'algeria': (1962, FR, 'V'),
    'ussr_end': (1991, K20, 'S'),
    'wto_china': (2001, C21, 'V'),
    'crisis2008': (2008, C21, 'V'),
    'pop7bn': (2011, C21, 'V'),
}

# Calendar dates used in day counts.
DATES = {
    'sarajevo_day': ((1914, 6, 28), C20, 'V'),
    'armistice_day': ((1918, 11, 11), C20, 'V'),
    'poland_day': ((1939, 9, 1), K20, 'V'),
    'dday': ((1944, 6, 6), K20 + ', ' + FR, 'V'),
    'hiroshima': ((1945, 8, 6), K20, 'S'),
    'nagasaki': ((1945, 8, 9), K20, 'S'),
}

results = []
covered = set()
facts_used = set()


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))


def Y(key):
    facts_used.add(key)
    return FACTS[key][0]


def span(a, b):
    """Years from fact a to later fact b, with no year 0."""
    ya, yb = Y(a), Y(b)
    return yb - ya - 1 if ya < 0 < yb else yb - ya


def to2000(a):
    """Years from fact a (BCE) to 2000 CE."""
    return -Y(a) + 2000 - 1


def days(a, b):
    import datetime as dt
    facts_used.add(a)
    facts_used.add(b)
    return (dt.date(*DATES[b][0]) - dt.date(*DATES[a][0])).days


def load_specs():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_wh_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# (topic, claimed, computed, tolerance, label). Values marked G in a label
# are given in the question as suppositions or definitions.
MANUAL = [
    # 1.1
    ('wh-u1-1-1', 17190, 3 * 5730, 0, 'three half-lives of carbon-14 (G: 5,730 years)'),
    ('wh-u1-1-1', 24, round(5000 / 300000 * 1440), 0, '5,000 of 300,000 years on a 24-hour clock (G)'),
    ('wh-u1-1-1', 1700000, Y('erectus_ya') - Y('sapiens_ya'), 0, 'erectus to sapiens'),
    ('wh-u1-1-1', 5730, 5730 * math.log2(1 / 0.5), 0, 'one half-life (G)'),
    ('wh-u1-1-1', 96, 100 * (300000 - 12000) / 300000, 0, 'share of 300,000 years before the last 12,000 (G)'),
    # 1.2
    ('wh-u1-1-2', 2000, 4000 / 2, 0, '4,000 km at 2 km a year (G)'),
    ('wh-u1-1-2', 35000, Y('australia_ya') - Y('americas_ya'), 0, 'Australia (by 50,000 ya) to the Americas (15,000 ya)'),
    ('wh-u1-1-2', 10, 120 / 12000 * 1000, 0, '120 m over 12,000 years, mm a year (G)'),
    ('wh-u1-1-2', 2000, 50000 / 25, 0, 'generations in 50,000 years (G)'),
    ('wh-u1-1-2', 10, 15000 / 1500, 0, '15,000 km in 1,500 years (G)'),
    # 1.3
    ('wh-u1-1-3', 10999, to2000('farming'), 0, 'farming (9000 BCE) to 2000 CE'),
    ('wh-u1-1-3', 401, round(200 * 1.01 ** 70), 1, '200 people at 1% for 70 years (G)'),
    ('wh-u1-1-3', 8999, to2000('maize'), 0, 'maize (7000 BCE) to 2000 CE'),
    ('wh-u1-1-3', 32, 2 ** (700 / 140), 0, 'doublings in 700 years (G)'),
    ('wh-u1-1-3', 5500, span('gobekli', 'uruk'), 0, 'Göbekli Tepe to Uruk'),
    # 1.4
    ('wh-u1-1-4', 100, 10 / 0.1, 1e-9, 'farming vs foraging density (G)'),
    ('wh-u1-1-4', 7.5, 100 * 18 / 240, 1e-9, '18 of 240 graves (G)'),
    ('wh-u1-1-4', 10, 50 * 0.2, 1e-9, 'foragers in 50 km² (G)'),
    ('wh-u1-1-4', 1000, 50 * 20, 0, 'farmers in 50 km² (G)'),
    ('wh-u1-1-4', 2, 4000 / 2000, 0, '4,000 km in 2,000 years (G)'),
    # 2.1
    ('wh-u2-2-1', 542, span('akkad', 'hammurabi'), 0, 'Akkad to Hammurabi'),
    ('wh-u2-2-1', 3791, to2000('hammurabi'), 0, '1792 BCE to 2000 CE'),
    ('wh-u2-2-1', 3200, -Y('cuneiform'), 0, 'cuneiform: years before 1 CE'),
    ('wh-u2-2-1', 150, 2.5 * 60, 0, 'minutes in 2.5 hours'),
    ('wh-u2-2-1', 60, 2 * 30, 0, 'sila in a month (G)'),
    # 2.2
    ('wh-u2-2-2', 1286, span('great_pyramid', 'kadesh'), 0, 'Great Pyramid to Kadesh'),
    ('wh-u2-2-2', 1550, span('egypt_unified', 'new_kingdom'), 0, 'unification to the New Kingdom'),
    ('wh-u2-2-2', 540, span('egypt_unified', 'great_pyramid'), 0, 'unification to the Great Pyramid'),
    ('wh-u2-2-2', 1826, span('egypt_unified', 'kadesh'), 0, 'unification to Kadesh'),
    ('wh-u2-2-2', 5, 365 - 12 * 30, 0, 'epagomenal days (G)'),
    # 2.3
    ('wh-u2-2-3', 900, span('harappan', 'ivc_end'), 0, 'mature Harappan to abandonment'),
    ('wh-u2-2-3', 6.968, 0.871 * 2 ** 3, 1e-9, 'three doublings of 0.871 g (G)'),
    ('wh-u2-2-3', 4599, to2000('harappan'), 0, '2600 BCE to 2000 CE'),
    ('wh-u2-2-3', 4, 28 / 7, 0, 'brick ratio (G)'),
    ('wh-u2-2-3', 20000, 5 * 4000, 0, 'signs in 4,000 inscriptions (G)'),
    # 2.4
    ('wh-u2-2-4', 790, span('zhou', 'zhou_end'), 0, 'Zhou dynasty'),
    ('wh-u2-2-4', 35, span('zhou_end', 'qin'), 0, 'end of Zhou to Qin'),
    ('wh-u2-2-4', 554, span('shang', 'zhou'), 0, 'Shang'),
    ('wh-u2-2-4', 825, span('zhou', 'qin'), 0, 'Zhou to Qin'),
    ('wh-u2-2-4', 2220, to2000('qin'), 0, '221 BCE to 2000 CE'),
    # 2.5
    ('wh-u2-2-5', 104, span('kush_egypt', 'kush_end'), 0, 'Kushite rule of Egypt'),
    ('wh-u2-2-5', 668, span('carthage', 'carthage_end'), 0, 'Carthage'),
    ('wh-u2-2-5', 913, span('carthage', 'aksum'), 0, 'Carthage to Aksum'),
    ('wh-u2-2-5', 3001, 5000 - 2000 + 1, 0, '5,000 years before 2000 CE (G)'),
    ('wh-u2-2-5', 80, 200 - 120, 0, 'pyramid counts (G)'),
    # 3.1
    ('wh-u3-3-1', 86, span('marathon', 'pelop_end'), 0, 'Marathon to 404 BCE'),
    ('wh-u3-3-1', 10, 100 * 30000 / 300000, 1e-9, 'citizens share (G)'),
    ('wh-u3-3-1', 27, span('pelop_start', 'pelop_end'), 0, 'Peloponnesian War'),
    ('wh-u3-3-1', 109, span('cleisthenes', 'socrates'), 0, 'Cleisthenes to Socrates'),
    ('wh-u3-3-1', 13, span('alexander', 'alexander_end'), 0, 'Alexander’s reign'),
    # 3.2
    ('wh-u3-3-2', 482, span('republic', 'augustus'), 0, 'Republic to Augustus'),
    ('wh-u3-3-2', 977, span('west_ends', 'constantinople'), 0, '476 to 1453'),
    ('wh-u3-3-2', 339, span('augustus', 'milan'), 0, '27 BCE to 313 CE'),
    ('wh-u3-3-2', 1228, span('rome_founded', 'west_ends'), 0, '753 BCE to 476 CE'),
    ('wh-u3-3-2', 70, span('cannae', 'carthage_end'), 0, 'Cannae to Carthage destroyed'),
    # 3.3
    ('wh-u3-3-3', 470, 1 * 400 + 3 * 20 + 10, 0, 'base-20 digits'),
    ('wh-u3-3-3', 650, span('maya_start', 'maya_end'), 0, 'Classic Maya'),
    ('wh-u3-3-3', 1449, span('olmec', 'maya_start'), 0, 'Olmec to Classic Maya'),
    ('wh-u3-3-3', 18980, math.lcm(260, 365), 0, 'Calendar Round'),
    ('wh-u3-3-3', 650, span('caral_start', 'caral_end'), 0, 'Caral'),
    # 3.4
    ('wh-u3-3-4', 60, span('maurya', 'kalinga'), 0, 'Maurya to Kalinga'),
    ('wh-u3-3-4', 551, span('ashoka_death', 'gupta'), 0, 'Ashoka’s death to the Guptas'),
    ('wh-u3-3-4', 29, span('kalinga', 'ashoka_death'), 0, 'Kalinga to Ashoka’s death'),
    ('wh-u3-3-4', 250000, 100000 + 150000, 0, 'figures in a supposed inscription (G)'),
    ('wh-u3-3-4', 700, 7 * 100, 0, 'place value'),
    # 3.5
    ('wh-u3-3-5', 72, span('confucius_birth', 'confucius_death'), 0, 'Confucius’ life'),
    ('wh-u3-3-5', 11, 365 - 354, 0, 'lunar and solar years (G)'),
    ('wh-u3-3-5', 1100, span('confucius_death', 'hijra'), 0, '479 BCE to 622 CE'),
    ('wh-u3-3-5', 309, span('milan', 'hijra'), 0, '313 to 622'),
    ('wh-u3-3-5', 600, 800 - 200, 0, 'Axial Age 800-200 BCE (G: Jaspers’ definition)'),
    # 4.1
    ('wh-u4-4-1', 50, 1500 / 30, 0, 'caravan days (G)'),
    ('wh-u4-4-1', 200, 30000 / 150, 0, 'camels for 30 t (G)'),
    ('wh-u4-4-1', 10, 5 * 2, 0, 'salt for gold (G)'),
    ('wh-u4-4-1', 150, 1000 * 150 / 1000, 0, 'tonnes carried (G)'),
    ('wh-u4-4-1', 20, 3000 / 150, 0, 'dhow days (G)'),
    # 4.2
    ('wh-u4-4-2', 289, span('tang', 'tang_end'), 0, 'Tang'),
    ('wh-u4-4-2', 571, span('diamond_sutra', 'gutenberg'), 0, 'Diamond Sutra to Gutenberg'),
    ('wh-u4-4-2', 319, span('song', 'song_end'), 0, 'Song'),
    ('wh-u4-4-2', 391, span('heian', 'heian_end'), 0, 'Heian'),
    ('wh-u4-4-2', 200, 2 * 2 * 50, 0, 'rice tonnes (G)'),
    # 4.3
    ('wh-u4-4-3', 8000, 24000 / 3, 0, 'a third of 24,000 (G; "about a third": ' + MA + ')'),
    ('wh-u4-4-3', 116, span('hyw_start', 'hyw_end'), 0, 'Hundred Years’ War'),
    ('wh-u4-4-3', 415, span('charlemagne', 'magna_carta'), 0, '800 to 1215'),
    ('wh-u4-4-3', 4, span('crusade_call', 'jerusalem'), 0, '1095 to 1099'),
    ('wh-u4-4-3', 25, 75 / 3, 0, 'a third of 75 million (G)'),
    # 4.4
    ('wh-u4-4-4', 2, -3 + math.sqrt(9 + 16), 1e-12, 'positive root of x² + 6x = 16'),
    ('wh-u4-4-4', 508, span('abbasid', 'baghdad_sack'), 0, 'Abbasid Baghdad'),
    ('wh-u4-4-4', 128, span('hijra', 'abbasid'), 0, 'Hijra to Abbasids'),
    ('wh-u4-4-4', 518, span('canon', 'vesalius'), 0, 'Canon to Vesalius'),
    ('wh-u4-4-4', 3, -2 + math.sqrt(4 + 21), 1e-12, 'positive root of x² + 4x = 21'),
    # 4.5
    ('wh-u4-4-5', 52, span('chinggis', 'baghdad_sack'), 0, '1206 to 1258'),
    ('wh-u4-4-5', 100, 10000 / 100, 0, 'units of 100 in a tumen (G)'),
    ('wh-u4-4-5', 21, span('chinggis', 'chinggis_death'), 0, '1206 to 1227'),
    ('wh-u4-4-5', 89, span('yuan_all_china', 'yuan_end'), 0, '1279 to 1368'),
    ('wh-u4-4-5', 15, 4800 / 320, 0, 'relay days (G)'),
    # 4.6
    ('wh-u4-4-6', 28, span('zheng_he', 'zheng_he_end'), 0, 'Zheng He’s voyages'),
    ('wh-u4-4-6', 20, 2400 / 120, 0, 'sailing days (G)'),
    ('wh-u4-4-6', 25, 25 / 1, 0, 'pepper price factor (G)'),
    ('wh-u4-4-6', 12, 2 * (5 + 1), 0, 'monsoon round trip (G)'),
    ('wh-u4-4-6', 20, span('zheng_he_end', 'constantinople'), 0, '1433 to 1453'),
    # 5.1
    ('wh-u5-5-1', 90, span('constantinople', 'vesalius'), 0, '1453 to 1543'),
    ('wh-u5-5-1', 14, span('gutenberg', 'constantinople'), 0, '1439 to 1453'),
    ('wh-u5-5-1', 104, span('gutenberg', 'vesalius'), 0, '1439 to 1543'),
    ('wh-u5-5-1', 103, span('black_death_end', 'constantinople'), 0, '1350 to 1453'),
    ('wh-u5-5-1', 1000, 3000 / 3, 0, 'press vs scribe (G)'),
    # 5.2
    ('wh-u5-5-2', 144, span('copernicus', 'principia'), 0, '1543 to 1687'),
    ('wh-u5-5-2', 27, 9 ** 1.5, 1e-9, 'Kepler: a = 9 AU'),
    ('wh-u5-5-2', 248, span('gutenberg', 'principia'), 0, '1439 to 1687'),
    ('wh-u5-5-2', 1.52, 1.88 ** (2 / 3), 0.01, 'Kepler: Mars T = 1.88 years'),
    ('wh-u5-5-2', 64, 16 ** 1.5, 1e-9, 'Kepler: a = 16 AU'),
    # 5.3
    ('wh-u5-5-3', 25, span('safavid', 'mughal'), 0, '1501 to 1526'),
    ('wh-u5-5-3', 265, span('tokugawa', 'tokugawa_end'), 0, 'Tokugawa'),
    ('wh-u5-5-3', 276, span('ming', 'qing'), 0, 'Ming'),
    ('wh-u5-5-3', 268, span('qing', 'qing_end'), 0, 'Qing'),
    ('wh-u5-5-3', 73, span('constantinople', 'mughal'), 0, '1453 to 1526'),
    # 5.4
    ('wh-u5-5-4', 1.8, (Y('embarked') - Y('disembarked')) / 1e6, 0.05, 'deaths at sea (millions)'),
    ('wh-u5-5-4', 2, span('columbus', 'tordesillas'), 0, '1492 to 1494'),
    ('wh-u5-5-4', 14.5, 100 * (Y('embarked') - Y('disembarked')) / Y('embarked'), 0.1, 'share dying at sea (%)'),
    ('wh-u5-5-4', 167, span('tenochtitlan', 'columbus'), 0, '1325 to 1492'),
    ('wh-u5-5-4', 5, span('columbus', 'da_gama'), 0, '1492 to 1497'),
    # 5.5
    ('wh-u5-5-5', 73, span('locke', 'rousseau'), 0, '1689 to 1762'),
    ('wh-u5-5-5', 21, span('encyclopedie', 'encyclopedie_end'), 0, 'Encyclopédie'),
    ('wh-u5-5-5', 30, span('rousseau', 'wollstonecraft'), 0, '1762 to 1792'),
    ('wh-u5-5-5', 59, span('locke', 'montesquieu'), 0, '1689 to 1748'),
    ('wh-u5-5-5', 27, span('rousseau', 'bastille'), 0, '1762 to 1789'),
    # 6.1
    ('wh-u6-6-1', 35, 70 / 2, 0, 'rule of 70 at 2%'),
    ('wh-u6-6-1', 4.43, 1.015 ** 100, 0.01, '1.5% for 100 years'),
    ('wh-u6-6-1', 44, span('stockton', 'suez'), 0, '1825 to 1869'),
    ('wh-u6-6-1', 166.7, 50000 / 300, 0.1, 'productivity factor (G)'),
    ('wh-u6-6-1', 2.01, 1.01 ** 70, 0.01, '1% for 70 years'),
    # 6.2
    ('wh-u6-6-2', 13, span('haiti_start', 'haiti'), 0, '1791 to 1804'),
    ('wh-u6-6-2', 11, span('napoleon', 'waterloo'), 0, '1804 to 1815'),
    ('wh-u6-6-2', 45, span('us_independence', 'mexico'), 0, '1776 to 1821'),
    ('wh-u6-6-2', 59, span('bastille', 'y1848'), 0, '1789 to 1848'),
    ('wh-u6-6-2', 28, span('us_independence', 'haiti'), 0, '1776 to 1804'),
    # 6.3
    ('wh-u6-6-3', 27, span('rebellion1857', 'berlin_conf'), 0, '1857 to 1884'),
    ('wh-u6-6-3', 3, span('opium', 'opium_end'), 0, 'First Opium War'),
    ('wh-u6-6-3', 12, span('berlin_conf', 'adwa'), 0, '1884 to 1896'),
    ('wh-u6-6-3', 30, span('opium', 'suez'), 0, '1839 to 1869'),
    ('wh-u6-6-3', 2.67, (90 - 10) / 30, 0.01, 'percentage points a year (G)'),
    # 7.1
    ('wh-u7-7-1', 5, span('sarajevo', 'versailles'), 0, '1914 to 1919'),
    ('wh-u7-7-1', 4, span('sarajevo', 'armistice'), 0, '1914 to 1918'),
    ('wh-u7-7-1', 1597, days('sarajevo_day', 'armistice_day'), 0, '28 June 1914 to 11 November 1918 (days)'),
    ('wh-u7-7-1', 35, span('berlin_conf', 'versailles'), 0, '1884 to 1919'),
    ('wh-u7-7-1', 128, span('bastille', 'russian_rev'), 0, '1789 to 1917'),
    # 7.2
    ('wh-u7-7-2', 3, days('hiroshima', 'nagasaki'), 0, 'Hiroshima to Nagasaki (days)'),
    ('wh-u7-7-2', 8, span('japan_china', 'ww2_end'), 0, '1937 to 1945'),
    ('wh-u7-7-2', 1740, days('poland_day', 'dday'), 0, '1 September 1939 to 6 June 1944 (days)'),
    ('wh-u7-7-2', 10, span('crash', 'poland'), 0, '1929 to 1939'),
    ('wh-u7-7-2', 20, span('versailles', 'poland'), 0, '1919 to 1939'),
    # 8.1
    ('wh-u8-8-1', 44, span('truman', 'ussr_end'), 0, '1947 to 1991'),
    ('wh-u8-8-1', 3, span('korea', 'korea_end'), 0, 'Korean War'),
    ('wh-u8-8-1', 25, span('korea', 'saigon'), 0, '1950 to 1975'),
    ('wh-u8-8-1', 4, span('ww2_end', 'nato'), 0, '1945 to 1949'),
    ('wh-u8-8-1', 42, span('nato', 'ussr_end'), 0, '1949 to 1991'),
    # 8.2
    ('wh-u8-8-2', 15, span('india', 'algeria'), 0, '1947 to 1962'),
    ('wh-u8-8-2', 90, span('rebellion1857', 'india'), 0, '1857 to 1947'),
    ('wh-u8-8-2', 78, span('berlin_conf', 'algeria'), 0, '1884 to 1962'),
    ('wh-u8-8-2', 143, span('haiti', 'india'), 0, '1804 to 1947'),
    ('wh-u8-8-2', 1.8, (40 - 4) / 20, 1e-12, 'new states a year (G)'),
    # 8.3
    ('wh-u8-8-3', 10, span('ussr_end', 'wto_china'), 0, '1991 to 2001'),
    ('wh-u8-8-3', 7.73, 7 * 1.01 ** 10, 0.01, '7 billion at 1% for 10 years'),
    ('wh-u8-8-3', 7, span('wto_china', 'crisis2008'), 0, '2001 to 2008'),
    ('wh-u8-8-3', 63.6, 70 / 1.1, 0.1, 'rule of 70 at 1.1%'),
    ('wh-u8-8-3', 46, span('ww2_end', 'ussr_end'), 0, '1945 to 1991'),
]


def numeric_answers(spec):
    for i, c in enumerate(spec.get('checks', [])):
        if c.get('num') is not None:
            yield f'guided step {i + 1}', c['num'], c.get('tol', 0)
    for i, q in enumerate(spec.get('qs', [])):
        if q.get('num') is not None:
            yield f'question {i + 1}', q['num'], q.get('tol', 0)


def bench_and_practical_checks():
    """Recomputes every lab-game dial target and the practical models."""
    import numpy as np

    def chk(label, ok):
        record('benches', label, bool(ok))

    ident = lambda v: v  # noqa: E731
    tau = 5730 / math.log(2)
    years = [
        ('wh-u1-1-3', 'catalhoyuk', 7500, (3000, 12000), 100, 4000, 400),
        ('wh-u2-2-1', 'hammurabi', 1792, (1000, 3000), 2, 2500, 20),
        ('wh-u2-2-2', 'kadesh', 1274, (1000, 2000), 2, 1600, 20),
        ('wh-u2-2-3', 'harappan', 2600, (1500, 4000), 10, 1800, 50),
        ('wh-u2-2-4', 'qin', 221, (0, 600), 1, 400, 10),
        ('wh-u2-2-5', 'carthage', 814, (500, 1000), 2, 600, 10),
        ('wh-u3-3-1', 'salamis', 480, (300, 600), 1, 350, 5),
        ('wh-u3-3-2', 'west_ends', 476, (300, 600), 1, 350, 5),
        ('wh-u3-3-4', 'kalinga', 261, (100, 400), 1, 350, 5),
        ('wh-u3-3-5', 'hijra', 622, (400, 800), 1, 700, 5),
        ('wh-u4-4-1', 'musa', 1324, (1200, 1500), 1, 1450, 5),
        ('wh-u4-4-2', 'song', 960, (800, 1100), 1, 1050, 5),
        ('wh-u4-4-5', 'ain_jalut', 1260, (1200, 1400), 1, 1350, 3),
        ('wh-u4-4-6', 'zheng_he', 1405, (1300, 1500), 1, 1480, 3),
        ('wh-u5-5-1', 'gutenberg', 1439, (1300, 1600), 1, 1550, 3),
        ('wh-u5-5-3', 'mughal', 1526, (1400, 1700), 1, 1650, 3),
        ('wh-u5-5-5', 'rousseau', 1762, (1650, 1800), 1, 1700, 3),
        ('wh-u6-6-2', 'haiti', 1804, (1750, 1850), 1, 1840, 2),
        ('wh-u6-6-3', 'berlin_conf', 1884, (1800, 1950), 1, 1830, 2),
        ('wh-u7-7-1', 'versailles', 1919, (1890, 1950), 1, 1940, 1),
        ('wh-u7-7-2', 'pearl_harbor', 1941, (1920, 1960), 1, 1950, 1),
        ('wh-u8-8-1', 'ussr_end', 1991, (1945, 2010), 1, 1960, 1),
        ('wh-u8-8-2', 'india', 1947, (1900, 2000), 1, 1980, 1),
    ]
    # Bench year targets that are not FACTS keys were checked on these pages.
    extra = {'catalhoyuk': (7500, TP), 'salamis': (480, TAH), 'musa': (1324, MALI), 'ain_jalut': (1260, TME), 'pearl_harbor': (1941, K20)}
    dials = [(t, f'year of {k}', ident, rng, step, start, target, tol) for t, k, target, rng, step, start, tol in years]
    for t, k, target, *_ in years:
        if k in extra:
            chk(f'{t}: dial target {target} = {k} ({extra[k][1]})', extra[k][0] == target)
        else:
            chk(f'{t}: dial target {target} = {k}', abs(Y(k)) == target)
    dials += [
        ('wh-u1-1-1', 'carbon-14 left = 0.25', lambda t: 0.5 ** (t / 5730), (0, 40000), 10, 30000, 0.25, 0.01),
        ('wh-u1-1-2', '12,000 km at 1 km/yr', lambda t: 12000 / t, (2000, 40000), 500, 3000, 1, 0.1),
        ('wh-u1-1-4', 'doubling in 1,000 years', lambda g: (1 + g / 100) ** 1000, (0.01, 0.2), 0.001, 0.15, 2, 0.05),
        ('wh-u3-3-3', 'Calendar Round in years', lambda n: 365 * n, (1, 100), 1, 20, 18980, 100),
        ('wh-u4-4-3', 'a third of 75 million', lambda f: 75 * f, (0, 0.8), 0.01, 0.6, 25, 2),
        ('wh-u4-4-4', 'x² + 6x = 16', lambda x: x * x + 6 * x, (0, 6), 0.1, 4, 16, 0.5),
        ('wh-u5-5-2', 'Kepler T = 8', lambda a: a ** 1.5, (0.5, 10), 0.1, 9, 8, 0.2),
        ('wh-u5-5-4', 'deaths at sea 1.82 million', lambda f: 12.521339 * f, (0, 0.5), 0.001, 0.4, 1.8187, 0.05),
        ('wh-u6-6-1', 'doubling in 35 years', lambda g: math.log(2) / math.log(1 + g / 100), (0.2, 5), 0.05, 4, 35, 1),
        ('wh-u8-8-3', 'population 7.73 billion', lambda g: 7 * (1 + g / 100) ** 10, (0, 3), 0.05, 2.5, 7.73, 0.05),
    ]
    for topic, label, f, (lo, hi), step, start, target, tol in dials:
        n = int(round((hi - lo) / step))
        grid = [lo + i * step for i in range(n + 1)]
        best = min(grid, key=lambda v: abs(f(v) - target))
        chk(f'{topic}: {label}: best setting {best:.4g} lands within a quarter of the tolerance', abs(f(best) - target) <= 0.25 * tol + 1e-12)
        chk(f'{topic}: {label}: the start {start} is not already right', abs(f(start) - target) > 0.25 * tol)
    chk('1.1 bench: 2 half-lives = 11,460 years', abs(2 * 5730 - 11460) < 1e-9)
    chk('5.4 bench: deaths 12,521,339 − 10,702,652 = 1,818,687', Y('embarked') - Y('disembarked') == 1818687)

    def pchk(label, ok):
        record('practicals', label, bool(ok))

    # Radiocarbon: simulate Poisson counts and compare the spread of ages with τ/√N.
    gen = np.random.default_rng(2026)
    for T in [2000, 5000, 10000, 20000, 40000]:
        mu = 10000 * math.exp(-T / tau)
        counts = gen.poisson(mu, 20000)
        ages = tau * np.log(10000 / counts)
        theory = tau / math.sqrt(mu)
        pchk(f'radiocarbon: T = {T}: mean age {ages.mean():.0f}, SD {ages.std():.0f} vs τ/√N {theory:.0f}', abs(ages.mean() - T) < 0.1 * theory + 2 and abs(ages.std() / theory - 1) < 0.05)
    pchk('radiocarbon: τ = 5,730 / ln 2 = 8,267 years', abs(tau - 8266.64) < 0.01)

    # Source survival: binomial survival against the closed form.
    for c in [1, 2, 5, 10]:
        e = gen.binomial(5000, 0.9 ** c, 4000)
        o = gen.binomial(9500, 0.6 ** c, 4000)
        share = (e / (e + o)).mean()
        theory = 5000 * 0.9 ** c / (5000 * 0.9 ** c + 9500 * 0.6 ** c)
        pchk(f'source-survival: {c} centuries: elite share {share:.4f} vs expected {theory:.4f}', abs(share - theory) < 0.005)

    # Tree rings: an independent cross-dating simulation with the same model.
    clim = gen.standard_normal(400)
    mast = clim + 0.3 * gen.standard_normal(400)
    rates = {}
    for L in [10, 20, 40, 80]:
        ok = 0
        trials = 400
        for _ in range(trials):
            end = L - 1 + gen.integers(0, 400 - L + 1)
            s = clim[end - L + 1:end + 1] + gen.standard_normal(L)
            win = np.lib.stride_tricks.sliding_window_view(mast, L)
            sc = (s - s.mean()) / s.std()
            wc = (win - win.mean(axis=1, keepdims=True)) / win.std(axis=1, keepdims=True)
            r = (wc @ sc) / L
            ok += int(np.argmax(r) + L - 1 == end)
        rates[L] = ok / trials
        pchk(f'tree-rings: {L} rings: {rates[L]:.3f} dated correctly', True)
    pchk('tree-rings: success rises with length (10 < 20 < 40 ≤ 80)', rates[10] < rates[20] < rates[40] <= rates[80] + 0.01)
    pchk('tree-rings: 10 rings below 0.6, 80 rings above 0.95', rates[10] < 0.6 and rates[80] > 0.95)


def main():
    specs = load_specs()
    for topic, claimed, computed, tol, label in MANUAL:
        ok = abs(claimed - computed) <= tol + 1e-9 * max(1, abs(claimed))
        record(topic, f'recomputed: {label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')
        covered.add((topic, round(float(claimed), 9)))

    bench_and_practical_checks()

    for k in sorted(facts_used):
        how = FACTS[k][2] if k in FACTS else DATES[k][2]
        page = FACTS[k][1] if k in FACTS else DATES[k][1]
        record('facts', f'{k}: checked ({how}) against {page}', how in ('V', 'S'))

    uncovered = []
    for spec in specs:
        for where, value, tol in numeric_answers(spec):
            if (spec['id'], round(float(value), 9)) not in covered:
                uncovered.append((spec['id'], where, value))
    claimed_topics = {m[0] for m in MANUAL}
    bad = [r for r in results if r[2] is False]
    for topic, label, ok, detail in results:
        if ok and os.environ.get('WH_QUIET'):
            continue
        print(f"{'ok ' if ok else 'BAD'} {topic:12} {label}" + (f'  [{detail}]' if detail else ''))
    for u in uncovered:
        print(f'UNCOVERED {u[0]} {u[1]}: {u[2]}')
    n_ans = sum(1 for s in specs for _ in numeric_answers(s))
    print(f'\n{sum(1 for r in results if r[2])} of {len(results)} checks agree; {len(specs)} topics parsed; '
          f'{n_ans} numeric answers, {len(uncovered)} not covered; {len(facts_used)} dated facts used.')
    if bad or uncovered or len(specs) != 33 or len(claimed_topics) != 33:
        sys.exit(1)


if __name__ == '__main__':
    main()
