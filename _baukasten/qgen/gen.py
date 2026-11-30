# -*- coding: utf-8 -*-
import random, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from tabellen import *
D = os.path.dirname(__file__)
rnd = random.Random(20261121)
OUT = {}  # cat -> list of lines
SEEN = set()

def add(cat, q, a, wrong):
    a = str(a); wrong = [str(w) for w in wrong]
    w2 = []
    for w in wrong:
        if w != a and w not in w2 and w.strip():
            w2.append(w)
    if len(w2) < 2 or q in SEEN:
        return False
    for x in [q, a] + w2:
        assert '|' not in x and '\n' not in x and '`' not in x, x
    SEEN.add(q)
    OUT.setdefault(cat, []).append('|'.join([q, a] + w2[:3]))
    return True

def pick(pool, ans, n=3, exclude=()):
    c = [p for p in dict.fromkeys(pool) if p != ans and p not in exclude]
    rnd.shuffle(c)
    return c[:n]

# ---------- bestehende Fragen einlesen (für Duplikate) ----------
for line in open(os.path.join(D, '..', 'quiz_data.txt'), encoding='utf-8'):
    line = line.strip()
    if line and not line.startswith('#'):
        SEEN.add(line.split('|')[0])

# ---------- Länder ----------
L = [l.split(';') for l in open(os.path.join(D, 'laender.txt'), encoding='utf-8').read().strip().split('\n')]
caps = [x[1] for x in L]; names = [x[0] for x in L]
TRANS = {'Türkei','Russland','Kasachstan','Aserbaidschan','Georgien','Armenien','Zypern','Ägypten','Panama'}
CONT = ['Europa','Asien','Afrika','Nordamerika','Südamerika','Australien und Ozeanien']
for n, c, k, f, cur in L:
    same = c == n or n in c or c in n
    if n != 'Bolivien':
        add('erde', f'Wie heißt die Hauptstadt von {n}?', c, pick([x[1] for x in L if x[2] == k], c) + pick(caps, c))
    if not same and n != 'Bolivien':
        add('erde', f'{c} ist die Hauptstadt von welchem Land?', n, pick([x[0] for x in L if x[2] == k], n) + pick(names, n))
    if n not in TRANS:
        add('erde', f'Auf welchem Kontinent liegt {n}?', k, pick(CONT, k))
    add('erde', f'Zu welchem Land gehört diese Flagge: {f}', n, pick([x[0] for x in L if x[2] == k], n) + pick(names, n))
    if cur:
        add('geld', f'Wie heißt die Währung in {n}?', cur, pick([x[4] for x in L if x[4] and x[4] != cur], cur))

# ---------- Englisch ----------
E = []
for l in open(os.path.join(D, 'englisch.txt'), encoding='utf-8'):
    l = l.strip()
    if '=' in l and not l.startswith('match=') and not l.startswith('hospital bed'):
        en, de = l.split('=', 1); E.append((en, de))
from collections import Counter
cde = Counter(d for e, d in E); cen = Counter(e for e, d in E)
verbs_en = [e for e, d in E if e.startswith('to ')]; nouns_en = [e for e, d in E if not e.startswith('to ')]
for idx, (en, de) in enumerate(E):
    isv = en.startswith('to ')
    near = E[max(0, idx - 25):idx + 25]
    poolen = [e for e, d in near if e.startswith('to ') == isv]
    poolde = [d for e, d in near if e.startswith('to ') == isv]
    if cen[en] == 1:
        add('englisch', f'Was heißt „{en}“ auf Deutsch?', de, pick(poolde, de, exclude=[de]))
    if cde[de] == 1 and en.lower() != de.lower():
        add('englisch', f'Was heißt „{de}“ auf Englisch?', en, pick(poolen, en))

# ---------- Sprache ----------
sec = None; S = {}
for l in open(os.path.join(D, 'sprache.txt'), encoding='utf-8'):
    l = l.strip()
    if not l: continue
    if l.startswith('#'): sec = l[1:]; S[sec] = []; continue
    a, b = l.split('=', 1); S[sec].append((a, b))
GG = S['gegenteil']; vi0 = [a for a, b in GG].index('kommen'); vi1 = [a for a, b in GG].index('füllen')
VERBS = {w for a, b in GG[vi0:vi1 + 1] for w in (a, b)}
def wtype(w): return 'n' if w[0].isupper() else 'v' if w in VERBS else 'a'
allw = list(dict.fromkeys([w for a, b in GG for w in (a, b)]))
for a, b in GG:
    add('sprache', f'Was ist das Gegenteil von „{a}“?', b, pick([w for w in allw if wtype(w) == wtype(b)], b, exclude=[a] + [y for x, y in GG if x == a]))
    if not any(x == b for x, y in GG if y != a):
        add('sprache', f'Was ist das Gegenteil von „{b}“?', a, pick([w for w in allw if wtype(w) == wtype(a)], a, exclude=[b] + [x for x, y in GG if y == b]))
UM = {'a': 'ä', 'o': 'ö', 'u': 'ü', 'au': 'äu', 'A': 'Ä', 'O': 'Ö', 'U': 'Ü'}
def umlaut(w):
    m = re.search(r'(au|a|o|u)(?!.*[aouäöü])', w, re.I)
    if not m: return w
    s = m.group(1); r = UM.get(s, UM.get(s.lower(), s))
    return w[:m.start()] + r + w[m.end():]
BAD_PL = {'das Konto', 'der Atlas', 'der Globus', 'der Junge'}
for sg, pl in S['plural']:
    if sg in BAD_PL: continue
    base = re.sub(r'^(der|die|das) ', '', sg); base = re.sub(r' \(.*\)', '', base)
    corr = pl[4:]
    u = umlaut(base)
    if re.search(r'[aiouy]$', base): cands = [base, base + 'n', base + 'e', base + 'en']
    elif base.endswith('en'): cands = [base + 's', base + 'e', u, base + 'er']
    elif base.endswith('e'): cands = [base, base + 's', u, u + 'n', base + 'r']
    elif re.search(r'(er|el|en)$', base): cands = [base + 's', base + 'n', u, base + 'e', u + 'n']
    else: cands = [base + 'e', base + 's', u + 'e', u + 'er', base + 'er', base, u, base + 'en']
    cands = [c for c in dict.fromkeys(cands) if c != corr]
    rnd.shuffle(cands)
    add('sprache', f'Wie heißt die Mehrzahl von „{sg}“?', pl, ['die ' + c for c in cands[:3]])
for w, art in S['artikel']:
    if w in ('Bonbon', 'Radiergummi'): continue
    add('sprache', f'Welcher Artikel gehört zu „{w}“?', art, [x for x in ['der', 'die', 'das'] if x != art])
syn = [b for a, b in S['synonym'] if a not in ('suchen', 'schenken')]
for a, b in S['synonym']:
    if a in ('suchen', 'schenken'): continue
    add('sprache', f'Welches Wort bedeutet fast dasselbe wie „{a}“?', b, pick(syn, b))

# ---------- Tiere ----------
T = [l.split(';') for l in TIERE.split('\n')]
KL = ['Säugetier', 'Vogel', 'Fisch', 'Reptil', 'Amphibie', 'Insekt', 'Spinnentier', 'Weichtier', 'Krebstier', 'Ringelwurm']
for n, k, legs, kid, laut in T:
    add('bio', f'Zu welcher Tiergruppe gehört der/die/das {n}?'.replace('der/die/das ', ''), k, pick(KL[:7] if k in KL[:7] else KL, k))
    if legs != '' and k not in ('Weichtier', 'Fisch'):
        opts = [str(x) for x in [0, 2, 4, 6, 8, 10] if str(x) != legs]
        add('bio', f'Wie viele Beine hat ein(e) {n}?', legs, pick(opts, legs))
    if kid and kid not in ('Junges', 'Larve'):
        add('bio', f'Wie nennt man das Junge von: {n}?', kid, pick([x[3] for x in T if x[3] and x[3] not in ('Junges', 'Larve')], kid))
    if laut:
        add('bio', f'Welchen Laut macht ein(e) {n}?', laut, pick([x[4] for x in T if x[4]], laut))

# ---------- Chemie ----------
EL = [l.split(';') for l in ELEMENTE.split('\n')]
for n, sym, z in EL:
    add('natur', f'Welches chemische Zeichen hat {n}?', sym, pick([x[1] for x in EL], sym))
    add('natur', f'Welches Element hat das Zeichen „{sym}“?', n, pick([x[0] for x in EL], n))
    add('natur', f'Welche Ordnungszahl hat {n}?', z, pick([x[2] for x in EL], z))

# ---------- Deutschland ----------
BL = [l.split(';') for l in BUNDESLAENDER.split('\n')]
for n, c in BL:
    if n != c:
        add('de', f'Wie heißt die Landeshauptstadt von {n}?', c, pick([x[1] for x in BL if x[0] != x[1]], c))
        add('de', f'{c} ist die Landeshauptstadt von welchem Bundesland?', n, pick([x[0] for x in BL], n))
for c, n in [l.split(';') for l in STAEDTE.split('\n')]:
    if c in ('Neunkirchen', 'Oldenburg'): continue
    add('de', f'In welchem Bundesland liegt {c}?', n, pick([x[0] for x in BL if x[0] not in ('Berlin', 'Hamburg', 'Bremen')], n))
KZ = [l.split(';') for l in KENNZEICHEN.split('\n')]
for k, c in KZ:
    add('de', f'Für welche Stadt steht das Autokennzeichen „{k}“?', c, pick([x[1] for x in KZ], c))
    add('de', f'Welches Autokennzeichen hat {c}?', k, pick([x[0] for x in KZ], k))

# ---------- Essen ----------
GE = [l.split(';') for l in GERICHTE.split('\n')]
for g, land in GE:
    if g in ('Baklava', 'Falafel', 'Döner Kebab', 'Pancakes mit Ahornsirup', 'Croissant', 'Borschtsch'): continue
    add('essen', f'Aus welchem Land stammt das Gericht „{g}“?', land, pick([x[1] for x in GE], land))
for o in OBST:
    add('essen', f'Ist {o.replace("_", " ")} Obst oder Gemüse?', 'Obst', ['Gemüse', 'Getreide', 'Nuss'])
for g in GEMUESE:
    add('essen', f'Ist {g.replace("_", " ")} Obst oder Gemüse?', 'Gemüse', ['Obst', 'Getreide', 'Nuss'])

# ---------- Technik / Autos ----------
AU = [l.split(';') for l in AUTOS.split('\n')]
for m, land in AU:
    add('technik', f'Aus welchem Land kommt die Automarke {m}?', land, pick([x[1] for x in AU], land))

# ---------- Sport ----------
for j, c in [l.split(';') for l in OLYMPIA.split('\n')]:
    lab = 'Sommerspiele 2020 (ausgetragen 2021)' if j == '2021' else f'Sommerspiele {j}'
    add('sport', f'Wo fanden die Olympischen {lab} statt?', c, pick([x.split(';')[1] for x in OLYMPIA.split('\n')], c))
SP = [l.split(';') for l in SPIELER.split('\n')]
for s, n in SP:
    add('sport', f'Wie viele Spieler einer Mannschaft stehen beim {s} gleichzeitig auf dem Feld?', n, pick([str(x) for x in range(2, 16)], n))

# ---------- Musik ----------
IN = [l.split(';') for l in INSTRUMENTE.split('\n')]
for i, f in IN:
    add('kunst', f'Zu welcher Instrumentengruppe gehört das Instrument „{i}“?', f, pick(list({x[1] for x in IN}), f))
KO = [l.split(';') for l in KOMPONISTEN.split('\n')]
for k, land in KO:
    add('kunst', f'Aus welchem Land stammte der Komponist {k}?', land, pick([x[1] for x in KO], land))

# ---------- Computer ----------
AB = [l.split(';') for l in ABK.split('\n')]
for k, v in AB:
    add('computer', f'Wofür steht die Abkürzung „{k}“?', v, pick([x[1] for x in AB], v))

# ---------- Geschichte ----------
ER = [l.split(';') for l in ERFINDER.split('\n')]
for e, p in ER:
    add('gesch', f'Wer ist bekannt für: {e}?', p, pick([x[1] for x in ER], p))
JA = [l.split(';') for l in JAHRE.split('\n')]
for e, j in JA:
    y = int(j); wr = [str(y + d) for d in rnd.sample([-30, -20, -10, -5, -3, 3, 5, 10, 20, 30], 3)]
    add('gesch', f'In welchem Jahr war: {e}?', j, wr)

# ---------- Weltraum ----------
P = PLANETEN
for i, p in enumerate(P):
    add('welt', f'Der wievielte Planet von der Sonne aus ist {p}?', f'{i+1}.', [f'{x}.' for x in pick(list(range(1, 9)), i + 1)])
    add('welt', f'Welcher Planet ist der {i+1}. von der Sonne aus?', p, pick(P, p))
    if i < 7: add('welt', f'Welcher Planet folgt (von der Sonne aus) auf {p}?', P[i + 1], pick(P, P[i + 1], exclude=[p]))
for k, b in [l.split(';') for l in BERGE.split('\n')]:
    if k.startswith('Europa'): continue
    add('erde', f'Wie heißt der höchste Berg von {k}?', b, pick([x.split(';')[1] for x in BERGE.split('\n')], b))

# ---------- Allgemeinwissen: Kalender ----------
MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
TAGE = [31, None, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
WT = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']
for i, m in enumerate(MON):
    if TAGE[i]: add('alltag', f'Wie viele Tage hat der {m}?', TAGE[i], ['28', '29', '30', '31', '32'])
    add('alltag', f'Welcher Monat folgt auf den {m}?', MON[(i + 1) % 12], pick(MON, MON[(i + 1) % 12], exclude=[m]))
    add('alltag', f'Welcher Monat kommt vor dem {m}?', MON[i - 1], pick(MON, MON[i - 1], exclude=[m]))
    add('alltag', f'Der wievielte Monat im Jahr ist der {m}?', f'{i+1}.', [f'{x}.' for x in pick(list(range(1, 13)), i + 1)])
for i, w in enumerate(WT):
    add('alltag', f'Welcher Wochentag folgt auf {w}?', WT[(i + 1) % 7], pick(WT, WT[(i + 1) % 7], exclude=[w]))
    add('alltag', f'Welcher Wochentag ist vor {w}?', WT[i - 1], pick(WT, WT[i - 1], exclude=[w]))
    add('alltag', f'Welcher Tag ist übermorgen, wenn heute {w} ist?', WT[(i + 2) % 7], pick(WT, WT[(i + 2) % 7], exclude=[w]))
    add('alltag', f'Welcher Tag war vorgestern, wenn heute {w} ist?', WT[(i - 2) % 7], pick(WT, WT[(i - 2) % 7], exclude=[w]))

# ---------- Mathematik (füllt bis zum Ziel auf) ----------
def numwrong(a, spread=(1, 2, 10, 3)):
    s = set()
    for d in spread:
        for sg in (1, -1):
            v = a + sg * d
            if v >= 0 and v != a: s.add(v)
    l = list(s); rnd.shuffle(l); return l[:3]
def roman(n):
    v = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
    r = ''
    for k, s in v:
        while n >= k: r += s; n -= k
    return r
math = []
for a in range(2, 11):
    for b in range(2, 11):
        if a <= b: math.append((f'Was ist {a} × {b}?', a * b, numwrong(a * b, (a, b, 1, 2))))
for a in range(11, 21):
    for b in range(2, 10):
        math.append((f'Was ist {a} × {b}?', a * b, numwrong(a * b, (b, 10, 1, 2))))
for n in range(1, 21):
    math.append((f'Was ist {n} × {n} (also {n} hoch 2)?', n * n, numwrong(n * n, (n, 2 * n - 1, 1, 10))))
for b in range(2, 11):
    for q in range(2, 11):
        math.append((f'Was ist {b*q} : {b}?', q, numwrong(q, (1, 2, 3))))
for n in list(range(1, 41)) + [44, 49, 50, 55, 60, 64, 75, 88, 90, 99, 100, 150, 400, 500, 900, 1000, 1999, 2026]:
    r = roman(n); wr = [roman(x) for x in numwrong(n, (1, 2, 10, 5)) if x > 0]
    math.append((f'Welche Zahl ist die römische Zahl {r}?', n, numwrong(n, (1, 2, 10, 5))))
    math.append((f'Wie schreibt man {n} in römischen Zahlen?', r, wr))
for base in [10, 20, 40, 50, 60, 80, 100, 120, 200, 250, 300, 400, 500, 800, 1000]:
    for p in [10, 25, 50, 20, 75]:
        v = base * p / 100
        if v == int(v):
            v = int(v); math.append((f'Wie viel sind {p} % von {base}?', v, numwrong(v, (v // 2 or 1, 5, 10, 1))))
UNITS = [('Meter', 'Zentimeter', 100), ('Kilometer', 'Meter', 1000), ('Kilogramm', 'Gramm', 1000), ('Liter', 'Milliliter', 1000), ('Stunden', 'Minuten', 60), ('Minuten', 'Sekunden', 60), ('Tage', 'Stunden', 24), ('Wochen', 'Tage', 7), ('Zentimeter', 'Millimeter', 10), ('Jahre', 'Monate', 12)]
SG={'Stunden':'Stunde','Minuten':'Minute','Tage':'Tag','Wochen':'Woche','Jahre':'Jahr'}
for big, small, f in UNITS:
    for n in [1, 2, 3, 4, 5, 10]:
        v = n * f; math.append((f'Wie viele {small} sind {n} {SG.get(big,big) if n == 1 else big}?', v, numwrong(v, (f, f // 2 or 1, 10, 1))))
for a0 in range(1, 13):
    for d in [2, 3, 4, 5, 10, 11]:
        seq = [a0 + d * k for k in range(4)]; v = a0 + d * 4
        math.append((f'Welche Zahl kommt als Nächstes: {", ".join(map(str, seq))}, …?', v, numwrong(v, (1, d, 2))))
for n in range(2, 51):
    math.append((f'Was ist das Doppelte von {n}?', 2 * n, numwrong(2 * n, (1, 2, n, 10))))
    if n % 2 == 0: math.append((f'Was ist die Hälfte von {n * 2}?', n, numwrong(n, (1, 2, 10, 5))))
pairs = set()
while len(pairs) < 1400:
    a = rnd.randint(2, 99); b = rnd.randint(2, 99); op = rnd.choice('+-')
    if op == '-' and b > a: a, b = b, a
    pairs.add((a, op, b))
for a, op, b in sorted(pairs, key=lambda x: rnd.random()):
    v = a + b if op == '+' else a - b
    math.append((f'Was ist {a} {"+" if op == "+" else "−"} {b}?', v, numwrong(v, (1, 10, 2, 9))))
existing = len(SEEN)
TARGET = int(sys.argv[1]) if len(sys.argv) > 1 else 5000
for q, a, w in math:
    if existing >= TARGET: break
    if add('mathe', q, a, w): existing += 1
total_new = sum(len(v) for v in OUT.values())
print('neu:', total_new, 'gesamt:', existing, {k: len(v) for k, v in OUT.items()}, file=sys.stderr)

# ---------- Ausgabe: an bestehende Datei anhängen ----------
lines = open(os.path.join(D, '..', 'quiz_data.txt'), encoding='utf-8').read().rstrip('\n').split('\n')
out = []; cur = None
cats_order = []
for l in lines:
    if l.startswith('#'):
        if cur and cur in OUT: out.extend(OUT.pop(cur))
        cur = l[1:].split('|')[0]
    out.append(l)
if cur and cur in OUT: out.extend(OUT.pop(cur))
if 'englisch' in OUT:
    out.append('#englisch|Englisch|🇬🇧'); out.extend(OUT.pop('englisch'))
assert not OUT, OUT.keys()
open(os.path.join(D, 'quiz_data_5000.txt'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
