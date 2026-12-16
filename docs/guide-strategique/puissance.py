# Rapport de puissance des factions (Medieval Heroes Arena) : victoires mesurées au simulateur, points clés et meilleur
# trio de chaque faction. Usage : python3 puissance.py <mesure.jsonl> <mesure_avant.jsonl> <sortie.pdf>
import json
import sys
from collections import defaultdict
from math import sqrt

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Frame, KeepTogether, NextPageTemplate, PageBreak,
                                PageTemplate, Paragraph, Spacer, Table, TableStyle)
from reportlab.graphics.shapes import Drawing, Rect, String, Line

import data
import axes

F = '/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('Sans', F + 'DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('Sans-B', F + 'DejaVuSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('Sans-I', F + 'DejaVuSans-Oblique.ttf'))
pdfmetrics.registerFont(TTFont('Sans-BI', F + 'DejaVuSans-BoldOblique.ttf'))
pdfmetrics.registerFontFamily('Sans', normal='Sans', bold='Sans-B', italic='Sans-I', boldItalic='Sans-BI')

INK = colors.HexColor('#1f2430')
MUTED = colors.HexColor('#5b6270')
LINE = colors.HexColor('#d9dce3')
SOFT = colors.HexColor('#f3f4f7')
ACCENT = colors.HexColor('#7a4b1f')
GOOD = colors.HexColor('#2f6b3a')
BAD = colors.HexColor('#9a2f2f')
GOLD = colors.HexColor('#b8862b')

ss = dict(
    body=ParagraphStyle('body', fontName='Sans', fontSize=9.6, leading=13.4, textColor=INK, spaceAfter=4),
    small=ParagraphStyle('small', fontName='Sans', fontSize=8.4, leading=11, textColor=INK),
    cell=ParagraphStyle('cell', fontName='Sans', fontSize=8.4, leading=10.8, textColor=INK),
    cellb=ParagraphStyle('cellb', fontName='Sans-B', fontSize=8.4, leading=10.8, textColor=INK),
    muted=ParagraphStyle('muted', fontName='Sans', fontSize=8.6, leading=11.6, textColor=MUTED),
    h1=ParagraphStyle('h1', fontName='Sans-B', fontSize=19, leading=24, textColor=INK, spaceAfter=6),
    h2=ParagraphStyle('h2', fontName='Sans-B', fontSize=13, leading=17, textColor=ACCENT, spaceBefore=8, spaceAfter=4),
    h3=ParagraphStyle('h3', fontName='Sans-B', fontSize=10.4, leading=14, textColor=INK, spaceBefore=5, spaceAfter=3),
    bullet=ParagraphStyle('bullet', fontName='Sans', fontSize=9.2, leading=12.4, textColor=INK, leftIndent=11, bulletIndent=0, spaceAfter=2),
    title=ParagraphStyle('title', fontName='Sans-B', fontSize=28, leading=34, textColor=INK, alignment=TA_CENTER),
    sub=ParagraphStyle('sub', fontName='Sans', fontSize=12.5, leading=18, textColor=MUTED, alignment=TA_CENTER),
)
W = 174 * mm


class Doc(BaseDocTemplate):
    def __init__(self, path):
        super().__init__(path, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=17 * mm, bottomMargin=16 * mm,
                         title='Medieval Heroes Arena — Rapport de puissance des factions', author='Claude')
        fr = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id='f')
        self.addPageTemplates([PageTemplate('cover', [fr]), PageTemplate('main', [fr], onPage=self.deco)])

    def deco(self, c, d):
        c.saveState()
        c.setFont('Sans', 7.5); c.setFillColor(MUTED)
        c.drawString(self.leftMargin, 9 * mm, 'Medieval Heroes Arena — Rapport de puissance des factions')
        c.drawRightString(A4[0] - self.rightMargin, 9 * mm, str(d.page))
        c.setStrokeColor(LINE); c.line(self.leftMargin, 12 * mm, A4[0] - self.rightMargin, 12 * mm)
        c.restoreState()


def P(t, st='body'):
    return Paragraph(t, ss[st])


def bullets(items):
    return [Paragraph(i, ss['bullet'], bulletText='•') for i in items]


def C(t, b=False):
    return Paragraph(str(t), ss['cellb' if b else 'cell'])


def hd(t):
    return Paragraph(t, ParagraphStyle('hd', parent=ss['cellb'], textColor=colors.white))


def table(rows, widths, style=None):
    t = Table(rows, colWidths=widths, repeatRows=1)
    st = [('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('LINEBELOW', (0, 0), (-1, -1), 0.4, LINE),
          ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
          ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 4),
          ('BACKGROUND', (0, 0), (-1, 0), INK)]
    for i in range(2, len(rows), 2):
        st.append(('BACKGROUND', (0, i), (-1, i), SOFT))
    t.setStyle(TableStyle(st + (style or [])))
    return t


def box(flow, bg=SOFT, border=None):
    t = Table([[flow]], colWidths=[W])
    st = [('BACKGROUND', (0, 0), (-1, -1), bg), ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8),
          ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6)]
    if border:
        st.append(('LINEBEFORE', (0, 0), (0, -1), 3, border))
    t.setStyle(TableStyle(st))
    return t


# --------------------------------------------------------------------------- mesures
def load(path):
    fac = defaultdict(lambda: [0.0, 0]); hero = defaultdict(lambda: [0.0, 0]); games = 0
    for line in open(path):
        g = json.loads(line); games += 1
        for side, fk, tk in (('A', 'fa', 'teamA'), ('B', 'fb', 'teamB')):
            pts = 1.0 if g['winner'] == side else 0.5 if g['winner'] is None else 0.0
            fac[g[fk]][0] += pts; fac[g[fk]][1] += 1
            for h in g[tk]:
                hero[h][0] += pts; hero[h][1] += 1
    return fac, hero, games


def rate(x):
    return x[0] / x[1] if x[1] else None


NOMS = {f['id']: f['nom'] for f in data.FACTIONS}
KEY = {'dévian': 'devian', 'nécro': 'necro'}

# Ce qui a changé depuis le guide (équilibrage du 16 décembre et refontes).
CHANGES = {
    'hexapoda': "Nouveau passif d'armée, l'<b>Insecti-cycle</b> (Couvée, Voracité, Mue, Envol, puis l'Essaimage toujours en 5e). "
                "Mitsuki reçoit l'Essaim. Hotaru refaite : Synchronie pour elle aussi, Veille vive sur 3+, Feu des lucioles (rang III).",
    'nalga': "Marama refaite : 14 PV, 2 d'armure, allonge 2 ; Folie furieuse (autant de dés que de PV perdus) ; Pluie sanglante ; "
             "Sombre vengeance automatique. Kraama, Maboa et Hunapo retouchés.",
    'kosmo': "Sirius : Portail à 1 PE et nouvelle compétence Péage (barrière 2 × 2 : -1 PV et Épuisement).",
    'gnome': "Ohma : besace de 5 dés qui démarre avec un 6, et Marchandage (un 6 contre 1 PE, un 1 contre 1 orbe). Groum et Fenka renforcés.",
    'kawap': "Séí : deux dunes par tour, sans durée, que les héros imposants cassent ; Bac à sable (rang II) pour les déplacer. Toa, Bawal, Komoh retouchés.",
    'drakko': "Brakkar ATT 6, Azrok retouché, Kaliana Afflux +1.",
    'nain': "Gramdah 15 PV, Bromm Sceau à 2 PE et Grand sceau +1D DEF, Merlo Tournée critique sur 5+.",
    'elfe': "Nerdaël Eau de source à 2 PE ; Wyrn pare avec 3 dés ; Vivécorce 14 PV et 3 MOUV ; Galmir TIR 5.",
    'devian': "Wakinya : brouillard sur 3+.",
    'necro': "Alfred tir à 1 PE et 12 PV ; Ernest ATT 5 ; Virgil ATT 4.",
    'zamba': "Kito 14 PV et Lance tournoyante à 2 PE ; Takouba Estocade à 3 PE.",
    'scribs': "Maboa 13 PV, Venin à 2 PE ; Kraama retouché.",
}



AXES = [('controle', 'Contrôle de la map'), ('degats', 'Dégâts'), ('resistance', 'Résistance'),
        ('mobilite', 'Mobilité'), ('portee', 'Portée'), ('soutien', 'Soutien et soins')]
AXE_DEF = {
    'controle': "tenir des cases, gêner l'adversaire : zones, immobilisations, déplacements forcés, pièges, aveuglement.",
    'degats': "faire tomber une cible vite : gros jets, exécutions, dégâts directs sans défense, états qui brûlent.",
    'resistance': "encaisser : PV, armure, tanks au front, protections, immunités.",
    'mobilite': "choisir où se battre : MOUV, vol, invisibilité, sorties de contact.",
    'portee': "frapper de loin : tirs, magie, zones à distance, portée moyenne de l'équipe.",
    'soutien': "faire durer les siens : soins, bonus, préparations, protections données.",
}
# Force principale de chaque faction : l'axe et ce qui la porte.
MAIN = {
    'scribs': ('portee', "Le harcèlement à distance : portée 5 à 6 sur presque toute l'équipe, des états posés pour 1 ou 2 PE, et Point final qui exécute sans dé."),
    'nalga': ('controle', "Le contrôle du terrain : immobilisations en chaîne, déplacements forcés et zones qui découpent la map, au point que l'adversaire ne joue plus où il veut."),
    'nain': ('degats', "La frappe soutenue : de gros jets au contact, la Tournée générale de Merlo et des dégâts directs, portés par une ligne qui tient."),
    'kawap': ('mobilite', "La mobilité : invisibilité, bonds et dunes de Séí ; ils choisissent l'endroit et le moment du combat."),
    'gnome': ('resistance', "La solidité : armures épaisses, Bastion de Berim et machines ; ils gagnent les combats longs."),
    'elfe': ('soutien', "Le soin et les renforts : la faction qui soigne et bonifie le mieux, et qui tient un tank debout sous le feu."),
    'drakko': ('degats', "Le burst : la plus forte frappe du jeu en un tour, avec de quoi foncer au contact pour la placer."),
    'devian': ('resistance', "L'usure par le froid : des tanks qui encaissent, l'Engelure qui ralentit qui les blesse, des glaces qui verrouillent."),
    'necro': ('controle', "Le nombre et l'usure : invocations, Voile nécrotique, états et zones qui grignotent l'adversaire."),
    'hexapoda': ('degats', "L'attaque coordonnée : l'Essaim et l'Insecti-cycle récompensent deux insectes sur la même cible, jusqu'à l'Essaimage du 5e tour."),
    'zamba': ('mobilite', "L'assaut groupé : de la vitesse, le Tambour de guerre et le Chant de la terre pour tomber à plusieurs sur une cible."),
    'kosmo': ('controle', "Le contrôle à distance : étoiles, lune et zones de loin ; ils tiennent la map sans s'exposer."),
}
LEVEL = {5: 'domine', 4: 'solide', 3: 'correcte', 2: 'limitée', 1: 'faible'}


def dots(n):
    return '<font color="#b8862b">' + '●' * n + '</font><font color="#d9dce3">' + '●' * (5 - n) + '</font>'


def army_section(story):
    raw, lvl = axes.scores()
    story += [PageBreak(), P('2. Les caractéristiques d\'armée', 'h1'),
              P("Six forces d'armée, notées de 1 à 5 pour chaque faction : 5, c'est le haut des 12 factions sur cette force, 1 le bas. "
                "Les notes viennent des huit héros de chaque faction (leurs compétences, classées par familles dans le guide, "
                "pondérées par leur note) et de leurs statistiques (PV et armure pour la résistance, MOUV pour la mobilité, "
                "portée pour la portée).", 'muted')]
    story += [P('Les six forces', 'h3')] + bullets([f'<b>{n}</b> : {AXE_DEF[k]}' for k, n in AXES])
    story += [P('La force principale de chaque faction', 'h2')]
    rows = [[hd('Faction'), hd('Force principale'), hd('Ce qui la porte')]]
    for f in data.FACTIONS:
        ax, txt = MAIN[f['id']]
        rows.append([C(f['nom'], True), C(dict(AXES)[ax], True), C(txt)])
    story += [table(rows, [24 * mm, 32 * mm, 118 * mm])]
    story += [PageBreak(), P('Toutes les forces, toutes les factions', 'h2')]
    rows = [[hd('Faction')] + [hd(n) for _, n in AXES]]
    for f in data.FACTIONS:
        main = MAIN[f['id']][0]
        rows.append([C(f['nom'], True)] + [Paragraph(dots(lvl[f['id']][k]), ParagraphStyle('d', parent=ss['cell'],
                     fontSize=9, backColor=colors.HexColor('#fbf3e2') if k == main else None)) for k, _ in AXES])
    story += [table(rows, [24 * mm] + [25 * mm] * 6), P('Fond doré : la force principale de la faction.', 'muted')]
    # Une force à la fois : qui domine, comment s'en sortent les autres.
    for k, n in AXES:
        order = sorted(data.FACTIONS, key=lambda f: (-lvl[f['id']][k], -raw[f['id']][k]))
        best = [f['nom'] for f in order if lvl[f['id']][k] >= 5]
        block = [CondPageBreak(95 * mm), P(f'{n}', 'h2'), P(f'<i>{AXE_DEF[k][0].upper() + AXE_DEF[k][1:]}</i>', 'muted'),
                 P(f"<b>Qui domine :</b> {', '.join(best)}. " + ' '.join(MAIN[f['id']][1].split(' : ')[0] + f" ({f['nom']})." for f in order[:2] if MAIN[f['id']][0] == k), 'body')]
        rows = [[hd('#'), hd('Faction'), hd('Note'), hd('Comment elle s\'en sort')]]
        for i, f in enumerate(order, 1):
            L = lvl[f['id']][k]
            others = sorted([(lvl[f['id']][a], a) for a, _ in AXES if a != k], reverse=True)
            alt = [dict(AXES)[a].lower() for v, a in others[:2] if v >= 4]
            if L >= 4:
                how = f"{LEVEL[L].capitalize()} : " + ('c\'est sa force principale.' if MAIN[f['id']][0] == k else 'un vrai atout, en plus de sa force principale.')
            elif L == 3:
                how = 'Correcte : elle tient sans en faire son plan de jeu.'
            else:
                how = f"{LEVEL[L].capitalize()} : " + (f"elle compense par sa {' et sa '.join(alt)}." if alt else 'elle doit l\'éviter et jouer sur un autre terrain.')
            rows.append([C(i), C(f['nom'], True), Paragraph(dots(L), ss['cell']), C(how)])
        block.append(table(rows, [9 * mm, 26 * mm, 24 * mm, 115 * mm]))
        story += block


def bar_chart(rows):
    """Barres horizontales : victoires par faction, avec la cible 45-55 %."""
    h = 16 * len(rows) + 30
    d = Drawing(W, h)
    x0, x1 = 70, W - 40
    sx = lambda v: x0 + (x1 - x0) * v
    d.add(Rect(sx(.45), 18, sx(.55) - sx(.45), h - 24, fillColor=colors.HexColor('#e7efe5'), strokeColor=None))
    for v in (0, .25, .5, .75, 1):
        d.add(Line(sx(v), 16, sx(v), h - 6, strokeColor=LINE, strokeWidth=.5))
        d.add(String(sx(v), 6, f'{int(v * 100)} %', fontName='Sans', fontSize=7, fillColor=MUTED, textAnchor='middle'))
    for i, (nom, r, n) in enumerate(rows):
        y = h - 22 - i * 16
        col = GOOD if .45 <= r <= .55 else (BAD if r < .40 or r > .60 else GOLD)
        d.add(String(x0 - 6, y + 3, nom, fontName='Sans-B', fontSize=8, fillColor=INK, textAnchor='end'))
        d.add(Rect(x0, y, sx(r) - x0, 10, fillColor=col, strokeColor=None))
        d.add(String(sx(r) + 4, y + 2, f'{r * 100:.0f} %', fontName='Sans', fontSize=7.5, fillColor=INK))
    return d


def build(cur_path, old_path, out):
    fac, hero, games = load(cur_path)
    ofac, ohero, ogames = load(old_path)
    fids = [f['id'] for f in data.FACTIONS]
    get = lambda d, fid: d.get(fid) or d.get({'devian': 'dévian', 'necro': 'nécro'}.get(fid, fid)) or [0, 0]
    rank = sorted(fids, key=lambda f: -(rate(get(fac, f)) or 0))
    doc = Doc(out)
    story = [Spacer(1, 50 * mm), P('Rapport de puissance des factions', 'title'), Spacer(1, 6),
             P('Victoires au simulateur, points clés et meilleur trio de chaque faction', 'sub'), Spacer(1, 4),
             P(f'Medieval Heroes Arena · mesure du 16 décembre 2026 · {games} parties IA contre IA', 'sub'),
             Spacer(1, 30 * mm),
             box(P("<b>Comment lire ce rapport.</b> Chaque partie oppose deux trios tirés au hasard dans deux factions différentes, "
                   "sur une arène au hasard, joués par l'IA au niveau difficile. La puissance d'une faction est sa part de victoires "
                   "(un match nul compte pour une demi-victoire). La cible d'équilibre est de 45 à 55 %. Avec environ "
                   f"{2 * games // 12} parties par faction, l'incertitude est d'environ ±{100 / sqrt(max(1, 2 * games / 12)):.0f} points : "
                   "un écart de quelques points n'est pas significatif. La mesure reflète aussi le jeu de l'IA, qui sous-exploite "
                   "certains héros. Le « meilleur trio » est mon choix : il croise les victoires mesurées des héros, le guide "
                   "stratégique et les changements du jour.", 'small'), border=ACCENT),
             NextPageTemplate('main'), PageBreak()]

    # ---- Classement
    story += [P('1. Classement de puissance', 'h1')]
    story += [bar_chart([(NOMS[f], rate(get(fac, f)), get(fac, f)[1]) for f in rank]), Spacer(1, 6)]
    rows = [[hd('#'), hd('Faction'), hd('Victoires'), hd('Avant (matin)'), hd('Écart'), hd('Parties'), hd('Verdict')]]
    for i, f in enumerate(rank, 1):
        r, o = rate(get(fac, f)), rate(get(ofac, f))
        diff = (r - o) * 100 if o is not None else 0
        verdict = 'Trop forte' if r > .60 else 'Forte' if r > .55 else 'Équilibrée' if r >= .45 else 'Faible' if r >= .40 else 'Trop faible'
        col = GOOD if verdict == 'Équilibrée' else BAD if verdict.startswith('Trop') else GOLD
        rows.append([C(i), C(NOMS[f], True), C(f'{r * 100:.0f} %', True), C(f'{o * 100:.0f} %' if o is not None else '—'),
                     C(f"{'+' if diff >= 0 else ''}{diff:.0f}"), C(get(fac, f)[1]),
                     Paragraph(verdict, ParagraphStyle('v', parent=ss['cellb'], textColor=col))])
    story += [table(rows, [10 * mm, 30 * mm, 22 * mm, 26 * mm, 16 * mm, 18 * mm, 52 * mm]), Spacer(1, 6)]
    spread = [rate(get(fac, f)) for f in rank]
    inside = sum(1 for r in spread if .45 <= r <= .55)
    story += [P(f"<b>Lecture.</b> {inside} factions sur 12 sont dans la cible de 45 à 55 %. L'écart entre la plus forte "
                f"({NOMS[rank[0]]}, {spread[0] * 100:.0f} %) et la plus faible ({NOMS[rank[-1]]}, {spread[-1] * 100:.0f} %) est de "
                f"{(spread[0] - spread[-1]) * 100:.0f} points. La colonne « Avant (matin) » reprend la mesure faite après l'équilibrage, "
                f"avant les refontes de l'après-midi ({ogames} parties).", 'body')]

    army_section(story)

    # ---- Podium des trios
    picks = {}
    for f in data.FACTIONS:
        best = None
        for t in f['equipes']:
            # Victoires lissées vers 50 % selon le nombre de parties (peu de parties = peu de poids).
            rs = [(hero.get(n, [0, 0])[0] + 4) / (hero.get(n, [0, 0])[1] + 8) for n in t['heros']]
            sc = sum(rs) / len(rs) if rs else 0
            if best is None or sc > best[0] + 0.02:
                best = (sc, t)
        picks[f['id']] = best
    story += [PageBreak(), P('3. Le meilleur trio de chaque faction', 'h1'),
              P("Pour chaque faction, parmi les trois équipes du guide stratégique, celle dont les héros gagnent le plus au simulateur "
                "(à 2 points près, je garde l'ordre du guide). Le détail et le « pourquoi » sont dans la fiche de la faction.", 'muted')]
    rows = [[hd('Faction'), hd('Trio'), hd('Nom'), hd('Victoires des 3 héros'), hd("L'idée en une ligne")]]
    for f in sorted(data.FACTIONS, key=lambda x: -picks[x['id']][0]):
        sc, t = picks[f['id']]
        rows.append([C(f['nom'], True), C(', '.join(t['heros'])), C(t['nom']), C(f'{sc * 100:.0f} %', True), C(t['pourquoi'])])
    story += [table(rows, [24 * mm, 40 * mm, 26 * mm, 22 * mm, 62 * mm])]
    top = sorted(data.FACTIONS, key=lambda x: -picks[x['id']][0])[:3]
    story += [Spacer(1, 8), box([P('<b>Mon podium.</b>', 'body')] + bullets([
        f"<b>{i}. {f['nom']} — {picks[f['id']][1]['nom']}</b> ({', '.join(picks[f['id']][1]['heros'])}) : {picks[f['id']][1]['pourquoi']}"
        for i, f in enumerate(top, 1)]), border=GOLD)]

    # ---- Fiches
    story += [PageBreak(), P('4. Les factions, une par une', 'h1'),
              P('Dans l\'ordre du classement. Pour chaque faction : sa puissance, ses points forts et faibles, ses héros au simulateur '
                'et son meilleur trio.', 'muted')]
    for i, fid in enumerate(rank, 1):
        f = next(x for x in data.FACTIONS if x['id'] == fid)
        r = rate(get(fac, fid))
        sc, t = picks[fid]
        heroes = sorted(f['heros'], key=lambda h: -(rate(hero.get(h['nom'], [0, 0])) or 0))
        block = [CondPageBreak(120 * mm), P(f"{i}. {f['nom']} — {r * 100:.0f} % de victoires", 'h2'),
                 P(f['identite'], 'body')]
        if fid in CHANGES:
            block.append(P(f"<b>Changé aujourd'hui :</b> {CHANGES[fid]}", 'muted'))
        two = Table([[[P('<b>Points forts</b>', 'h3')] + bullets(f['forces'][:3]),
                      [P('<b>Points faibles</b>', 'h3')] + bullets(f['faiblesses'][:3])]], colWidths=[W / 2, W / 2])
        two.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 6)]))
        block.append(two)
        hrows = [[hd('Héros'), hd('Note du guide'), hd('Victoires'), hd('Parties')]]
        for h in heroes:
            x = hero.get(h['nom'], [0, 0])
            hrows.append([C(h['nom'], True), C(f"{h['note']}/10"), C(f'{rate(x) * 100:.0f} %' if x[1] else '—'), C(x[1])])
        block += [Spacer(1, 3), table(hrows, [40 * mm, 30 * mm, 30 * mm, 24 * mm])]
        block += [Spacer(1, 5), box([P(f"<b>Meilleur trio : {t['nom']}</b> — {', '.join(t['heros'])} "
                                       f"({sc * 100:.0f} % de victoires pour ses héros)", 'body'),
                                     P(f"<b>Pourquoi :</b> {t['pourquoi']}", 'small'),
                                     P('<b>Le tour type :</b> ' + ' '.join(f'{k}) {s}' for k, s in enumerate(t['deroule'], 1)), 'small'),
                                     P(f"<b>Ce qu'il coûte :</b> {t['pe']} <b>Rangs :</b> {t['rangs']}", 'small'),
                                     P(f"<b>Comment le contrer :</b> {t['parade']}", 'small')], border=GOLD), Spacer(1, 4)]
        story += block
    doc.build(story)


if __name__ == '__main__':
    build(*sys.argv[1:4])
