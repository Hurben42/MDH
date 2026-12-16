import json
import sys

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, CondPageBreak, Frame, KeepTogether, NextPageTemplate, PageBreak,
                                PageTemplate, Paragraph, Spacer, Table, TableStyle)
from reportlab.platypus.tableofcontents import TableOfContents

import data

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

import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
HEROS = {h['nom']: h for h in json.load(open(os.path.join(ROOT, 'src', 'data', 'HerosData.json')))['HerosData']}

ss = dict(
    body=ParagraphStyle('body', fontName='Sans', fontSize=9.6, leading=13.4, textColor=INK, spaceAfter=4),
    small=ParagraphStyle('small', fontName='Sans', fontSize=8.4, leading=11, textColor=INK),
    cell=ParagraphStyle('cell', fontName='Sans', fontSize=8.2, leading=10.6, textColor=INK),
    cellb=ParagraphStyle('cellb', fontName='Sans-B', fontSize=8.2, leading=10.6, textColor=INK),
    muted=ParagraphStyle('muted', fontName='Sans', fontSize=8.6, leading=11.6, textColor=MUTED),
    h1=ParagraphStyle('h1', fontName='Sans-B', fontSize=20, leading=25, textColor=INK, spaceAfter=6),
    h2=ParagraphStyle('h2', fontName='Sans-B', fontSize=13, leading=17, textColor=ACCENT, spaceBefore=10, spaceAfter=4),
    h3=ParagraphStyle('h3', fontName='Sans-B', fontSize=10.6, leading=14, textColor=INK, spaceBefore=6, spaceAfter=3),
    bullet=ParagraphStyle('bullet', fontName='Sans', fontSize=9.4, leading=12.8, textColor=INK, leftIndent=11, bulletIndent=0, spaceAfter=2),
    title=ParagraphStyle('title', fontName='Sans-B', fontSize=30, leading=36, textColor=INK, alignment=TA_CENTER),
    sub=ParagraphStyle('sub', fontName='Sans', fontSize=13, leading=18, textColor=MUTED, alignment=TA_CENTER),
)


class Doc(BaseDocTemplate):
    def __init__(self, path):
        super().__init__(path, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=18 * mm, bottomMargin=16 * mm,
                         title='Medieval Heroes Arena — Guide stratégique des factions', author='Claude')
        fr = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id='f')
        self.addPageTemplates([PageTemplate('cover', [fr]), PageTemplate('main', [fr], onPage=self.deco)])

    def deco(self, c, d):
        c.saveState()
        c.setFont('Sans', 7.5)
        c.setFillColor(MUTED)
        c.drawString(self.leftMargin, 9 * mm, 'Medieval Heroes Arena — Guide stratégique des factions')
        c.drawRightString(A4[0] - self.rightMargin, 9 * mm, str(d.page))
        c.setStrokeColor(LINE)
        c.line(self.leftMargin, 12 * mm, A4[0] - self.rightMargin, 12 * mm)
        c.restoreState()

    def afterFlowable(self, f):
        if isinstance(f, Paragraph) and getattr(f, 'toc', None) is not None:
            lvl, txt = f.toc
            key = 'k%d' % id(f)
            self.canv.bookmarkPage(key)
            self.canv.addOutlineEntry(txt, key, level=lvl, closed=lvl > 0)
            self.notify('TOCEntry', (lvl, txt, self.page, key))


def P(t, st='body'):
    return Paragraph(t, ss[st])


def head(t, lvl=0):
    p = Paragraph(t, ss['h1' if lvl == 0 else 'h2'])
    p.toc = (lvl, t)
    return p


def bullets(items, st='bullet'):
    return [Paragraph(i, ss[st], bulletText='•') for i in items]


def table(rows, widths, header=True, zebra=True, style=None):
    t = Table(rows, colWidths=widths, repeatRows=1 if header else 0)
    st = [('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LINEBELOW', (0, 0), (-1, -1), 0.4, LINE),
          ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
          ('LEFTPADDING', (0, 0), (-1, -1), 4), ('RIGHTPADDING', (0, 0), (-1, -1), 4)]
    if header:
        st += [('BACKGROUND', (0, 0), (-1, 0), INK), ('TEXTCOLOR', (0, 0), (-1, 0), colors.white)]
    if zebra:
        for i in range(1 if header else 0, len(rows)):
            if i % 2 == 0:
                st.append(('BACKGROUND', (0, i), (-1, i), SOFT))
    t.setStyle(TableStyle(st + (style or [])))
    return t


def hd(t):
    return Paragraph(t, ParagraphStyle('hd', parent=ss['cellb'], textColor=colors.white))


def C(t, b=False):
    return Paragraph(str(t), ss['cellb' if b else 'cell'])


def box(flow, bg=SOFT, border=None):
    t = Table([[flow]], colWidths=[174 * mm])
    st = [('BACKGROUND', (0, 0), (-1, -1), bg), ('LEFTPADDING', (0, 0), (-1, -1), 8), ('RIGHTPADDING', (0, 0), (-1, -1), 8),
          ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6)]
    if border:
        st.append(('LINEBEFORE', (0, 0), (0, -1), 3, border))
    t.setStyle(TableStyle(st))
    return t


def attack(h):
    s = h['stats']
    parts = []
    if s.get('ATT'):
        parts.append(f"{s['ATT']} ATT")
    if s.get('TIR'):
        parts.append(f"{s['TIR']} TIR")
    sort = str(s.get('SORT', 0))
    if sort not in ('0', ''):
        parts.append(f"{sort} SORT")
    return ' / '.join(parts) or '—'


def note_txt(n):
    return f"{n:g}".replace('.', ',')


ROLE_FAMILY = {'Guerrier': 'Guerriers', 'Guerrière': 'Guerriers', 'Tank': 'Tanks', 'Assassin': 'Assassins',
               'Archer': 'Tireurs', 'Chasseur': 'Tireurs', 'Chasseuse': 'Tireurs', 'Mage': 'Mages', 'Soutien': 'Soutiens'}

TAG_LINE = {
    'scribs': "Distance, états et contrôle ; fragiles, protégés par Kuntur.",
    'nalga': "Mêlée lourde en armure, sans tireur ; attirent puis écrasent en zone.",
    'nain': "Bagarreurs complets ; leurs soutiens font critiquer les guerriers.",
    'kawap': "Mages de zone très puissants, sans armure, gardés par Krimah.",
    'gnome': "Tireurs lourds et blindés, lents ; Zefyn déplace les pièces.",
    'elfe': "Très mobiles, sans armure ; un gros tour sur un attaquant boosté.",
    'drakko': "Dégâts bruts et brûlure ; immunisés aux critiques, défense faible.",
    'devian': "Givre : lents, très solides, immobilisent et ralentissent.",
    'necro': "Usure et contrôle : attirent, clouent et enterrent leurs cibles.",
    'hexapoda': "Essaim : à plusieurs sur une cible, pièges collants, exécution.",
    'zamba': "Tous sur la même cible (Tambour) ; vivent de leurs critiques.",
    'kosmo': "Sans corps à corps ; étoiles, zones et gravité au rythme de la lune.",
}

ALL = []
for f in data.FACTIONS:
    for h in f['heros']:
        ALL.append(dict(h, faction=f['nom'], raw=HEROS[h['nom']]))

TAGS = {
    'front': 'tient le contact, encaisse', 'burst': 'gros dégâts en une activation', 'zone': 'touche plusieurs ennemis',
    'direct': 'dégâts directs (-X PV, sans défense ni armure)', 'armure0': "ignore l'armure", 'exec': 'exécution à 4 PV ou moins',
    'immob': 'immobilise', 'aveugle': 'aveugle', 'deplace': 'déplace, attire ou repousse', 'invis': 'devient ou rend invisible',
    'revele': 'révèle les invisibles', 'soin': 'soigne ou retire des états', 'buff': 'renforce les alliés', 'debuff': 'affaiblit (DEF, dés)',
    'protection': 'protège les alliés', 'mobile': 'très mobile (bond, téléportation, MOUV 6+)', 'vol': 'vole par-dessus les décors',
    'inamovible': 'ne peut être déplacé', 'anti-tir': 'résiste au tir', 'anti-crit': 'annule des critiques', 'anti-armure': "retire l'armure adverse",
    'anti-buff': 'retire les bonus adverses', 'prepa': 'demande un tour de préparation', 'tir': 'tireur à distance', 'magie': 'attaque magique forte',
    'kite': 'recule ou fuit tout seul', 'brulure': 'brûle', 'poison': 'empoisonne', 'saignement': 'fait saigner', 'ralentit': 'retire du MOUV',
    'fragile': '10 PV ou moins', 'piege': 'pose des pièges', 'vol-pe': "retire des PE à l'adversaire", 'polyvalent': 'contact et distance',
    'fiable': 'relances (peu de jets ratés)', 'colle': 'suit sa cible', 'controle': 'contrôle de zone', 'invocation': 'invoque des alliés',
    'duel': 'duel / provocation',
}


def build(path):
    doc = Doc(path)
    s = []
    # ---------------- Couverture
    s += [Spacer(1, 60 * mm), P('Medieval Heroes Arena', 'title'), Spacer(1, 6 * mm),
          P('Guide stratégique des 12 factions et des 96 héros', 'sub'), Spacer(1, 4 * mm),
          P('Forces et faiblesses · classements par rôle · meilleurs trios · règles pour l\'IA', 'sub'),
          Spacer(1, 70 * mm), P('Données du dépôt GitHub Hurben42/MDH, branche main (16 décembre 2026).', 'muted'),
          NextPageTemplate('main'), PageBreak()]
    # ---------------- Sommaire
    toc = TableOfContents()
    toc.levelStyles = [ParagraphStyle('t0', fontName='Sans-B', fontSize=10, leading=15, leftIndent=0),
                       ParagraphStyle('t1', fontName='Sans', fontSize=9, leading=12.5, leftIndent=14, textColor=MUTED)]
    s += [P('Sommaire', 'h1'), toc, PageBreak()]

    # ---------------- Lecture
    s += [head('Comment lire ce guide')]
    s += [P("Ce guide couvre les <b>12 factions</b> et leurs <b>8 héros</b> chacune, telles qu'elles sont aujourd'hui dans le dépôt. Il sert deux lecteurs : le joueur, qui veut savoir quoi prendre et comment jouer, et l'IA du jeu, à qui la dernière partie donne des règles de sélection et de jeu qu'elle peut appliquer.")]
    s += [P('Rappels de règles utiles', 'h3')]
    s += bullets([
        "Une équipe = <b>3 héros d'une même faction</b>. L'équipe a <b>10 PE par tour</b>, en pot commun. Une attaque de base coûte 1 PE (2 PE pour la magie d'Alfred et de Philipp).",
        "Dés d'attaque : 4 et 5 touchent et peuvent être parés ; <b>6 est un critique</b>, que la défense ne pare pas.",
        "« -X PV » sans jet est une perte <b>directe</b> : ni la défense ni l'armure ne la réduisent.",
        "Rang d'une compétence selon son coût : passive ou 1-2 PE = rang I (acquise) ; 3 PE = rang II (3 XP) ; 4-5 PE = rang III (6 XP). Un critique rapporte 1 XP, un KO 3 XP.",
        "La partie se joue aux points à la fin du tour 14 : KO = 3 points, bannière plantée = 6, plus de dégâts infligés = 2, orbes = 1. Un KO vaut donc plus que des dégâts répartis.",
        "L'ordre d'activation compte : le héros qui pose le bonus ou l'état doit jouer avant celui qui en profite.",
    ])
    s += [P('La note sur 10', 'h3')]
    s += [P("Chaque héros a une note sur 10. C'est un jugement tiré de l'effet réel de ses compétences (<i>docs/competences.md</i>), de ses caractéristiques, de ce qu'il fait <b>dès le rang I</b>, et de ce qu'il apporte à ses partenaires. Les chiffres du simulateur (533 parties jouées par l'IA contre elle-même, <i>docs/combos-par-faction.md</i>) sont cités quand ils éclairent, jamais comme une vérité : ils mesurent ce que l'IA sait faire d'un héros, pas ce qu'il vaut. Ohma, Lirièn et Malkhor sont arrivés après la série : ils n'ont aucun chiffre.")]
    s += [table([[hd('Note'), hd('Sens')],
                 [C('8 à 8,5', True), C('Pièce maîtresse : forte seule, dès le rang I, contre presque tout.')],
                 [C('7 à 7,5', True), C('Très bon choix, dans le bon trio ou la bonne carte.')],
                 [C('6 à 6,5', True), C('Utile mais dépendant : une préparation, un partenaire, un rang III.')],
                 [C('5 à 5,5', True), C('Choix de niche ou en retard sur ses concurrents de faction.')],
                 [C('moins de 5', True), C('À éviter en l\'état.')]], [28 * mm, 146 * mm])]
    s += [Spacer(1, 6), P('Synthèse des factions', 'h3')]
    rows = [[hd('Faction'), hd('Victoires (IA)'), hd('En une phrase'), hd('Meilleur trio')]]
    for f in data.FACTIONS:
        rows.append([C(f['nom'], True), C(f['sim']), C(TAG_LINE[f['id']]), C(f"{f['equipes'][0]['nom']} : {', '.join(f['equipes'][0]['heros'])}")])
    s += [table(rows, [22 * mm, 22 * mm, 80 * mm, 50 * mm])]
    s += [PageBreak()]

    # ---------------- Factions
    s += [head('Partie 1 — Les factions')]
    s += [P("Pour chaque faction : son identité et son passif d'armée, ses forces et ses faiblesses, la fiche de ses 8 héros, son top 3, ses trois meilleures équipes avec le combo qui les justifie, les cartes et les adversaires qui lui conviennent, et ce que l'IA doit retenir.")]
    for f in data.FACTIONS:
        s += [head(f['nom'], 1)]
        s += [P(f['identite'])]
        s += [box(P(f"<b>Passif d'armée.</b> {f['passif']}", 'small'), border=ACCENT), Spacer(1, 6)]
        left = [P('Points forts', 'h3')] + bullets(f['forces'], 'small')
        right = [P('Points faibles', 'h3')] + bullets(f['faiblesses'], 'small')
        two = Table([[left, right]], colWidths=[87 * mm, 87 * mm])
        two.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (0, 0), 8)]))
        s += [two]
        # Tableau des héros
        s += [P('Les 8 héros', 'h3')]
        rows = [[hd('Héros'), hd('Rôle'), hd('PV'), hd('ARM'), hd('DEF'), hd('MOUV'), hd('Attaque'), hd('Portée'), hd('Note')]]
        for h in sorted(f['heros'], key=lambda x: -x['note']):
            r = HEROS[h['nom']]
            st = r['stats']
            rows.append([C(h['nom'], True), C(r['role']), C(st['PV']), C(st.get('ARMURE', 0)), C(st['DEF']), C(st['MOUV']), C(attack(r)),
                         C(st.get('DIST', 0) or '—'), C(note_txt(h['note']), True)])
        s += [table(rows, [24 * mm, 20 * mm, 11 * mm, 11 * mm, 11 * mm, 13 * mm, 44 * mm, 15 * mm, 13 * mm])]
        s += [Spacer(1, 6)]
        rows = [[hd('Héros'), hd('Ce qu\'il fait de mieux'), hd('Ce qui le limite')]]
        for h in sorted(f['heros'], key=lambda x: -x['note']):
            rows.append([C(h['nom'], True), C(h['force']), C(h['faiblesse'])])
        s += [table(rows, [24 * mm, 82 * mm, 68 * mm])]
        # Top 3
        s += [CondPageBreak(40 * mm), P('Top 3 de la faction', 'h3')]
        s += [Paragraph(t, ss['bullet'], bulletText=f'{i + 1}.') for i, t in enumerate(f['top3'])]
        # Équipes
        s += [P('Les 3 meilleures équipes', 'h3')]
        for i, t in enumerate(f['equipes']):
            inner = [P(f"<b>{i + 1}. {t['nom']}</b> — {', '.join(t['heros'])}", 'body')]
            inner += [Paragraph(x, ss['small'], bulletText=f'{j + 1})') for j, x in enumerate(t['deroule'])]
            meta = [[C('Coût', True), C(t['pe'])], [C('Éveil', True), C(t['rangs'])], [C('Pourquoi', True), C(t['pourquoi'])], [C('Parade', True), C(t['parade'])]]
            mt = Table(meta, colWidths=[20 * mm, 146 * mm])
            mt.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('TOPPADDING', (0, 0), (-1, -1), 1), ('BOTTOMPADDING', (0, 0), (-1, -1), 1)]))
            inner += [Spacer(1, 3), mt]
            s += [KeepTogether([box(inner, border=GOOD if i == 0 else LINE), Spacer(1, 5)])]
        # Cartes et adversaires
        rows = [[C('Cartes favorables', True), C(f['cartes_plus'])], [C('Cartes difficiles', True), C(f['cartes_moins'])],
                [C('Bons adversaires', True), C(f['contre_bien'])], [C('Adversaires durs', True), C(f['contre_mal'])]]
        s += [KeepTogether([P('Cartes et adversaires', 'h3'), table(rows, [34 * mm, 140 * mm], header=False)])]
        s += [KeepTogether([P("Ce que l'IA doit retenir", 'h3')] + bullets(f['plan_ia'], 'small'))]
        s += [PageBreak()]

    # ---------------- Classements par rôle
    s += [head('Partie 2 — Classements par type de héros')]
    s += [P("Les 96 héros classés par famille de rôle, toutes factions confondues. À note égale, l'ordre suit l'impact dès le rang I. Une note compare un héros à ceux de son rôle : un 7 de soutien et un 7 de guerrier ne font pas le même travail.")]
    families = [('Guerriers', "Guerriers et guerrières : frappe au contact."),
                ('Tanks', 'Tanks : tenir le contact et protéger.'),
                ('Assassins', 'Assassins : entrer, tuer, ressortir.'),
                ('Tireurs', 'Tous les tireurs : archers, chasseurs et chasseuses.'),
                ('Mages', 'Tous les magiciens.'),
                ('Soutiens', 'Tous les soutiens.')]
    for fam, desc in families:
        hs = sorted([h for h in ALL if ROLE_FAMILY[h['raw']['role']] == fam], key=lambda x: (-x['note'], -x['raw']['stats']['PV']))
        s += [CondPageBreak(60 * mm), head(f'{fam} ({len(hs)})', 1), P(desc, 'muted')]
        top = hs[:3]
        s += [box([P(f"<b>Podium :</b> 1. {top[0]['nom']} ({top[0]['faction']}) · 2. {top[1]['nom']} ({top[1]['faction']}) · 3. {top[2]['nom']} ({top[2]['faction']})", 'small')], border=ACCENT), Spacer(1, 4)]
        rows = [[hd('#'), hd('Héros'), hd('Faction'), hd('Rôle'), hd('PV / ARM'), hd('Attaque'), hd('Note'), hd('Raison')]]
        for i, h in enumerate(hs):
            st = h['raw']['stats']
            rows.append([C(i + 1), C(h['nom'], True), C(h['faction']), C(h['raw']['role']), C(f"{st['PV']} / {st.get('ARMURE', 0)}"), C(attack(h['raw'])),
                         C(note_txt(h['note']), True), C(h['force'])])
        s += [table(rows, [7 * mm, 19 * mm, 20 * mm, 18 * mm, 14 * mm, 22 * mm, 12 * mm, 62 * mm])]
    s += [PageBreak()]

    # ---------------- Meilleurs
    s += [head('Partie 3 — Les meilleurs')]
    s += [head('Top 3 des héros du jeu', 1)]
    for i, (n, fa, why) in enumerate(data.TOP_HEROS):
        s += [box([P(f"<b>{i + 1}. {n}</b> ({fa}) — note {note_txt(next(h['note'] for h in ALL if h['nom'] == n))}", 'body'), P(why, 'small')], border=ACCENT), Spacer(1, 4)]
    s += [P(data.MENTIONS, 'muted')]
    s += [head('Top 3 des héros de chaque faction', 1)]
    rows = [[hd('Faction'), hd('1'), hd('2'), hd('3')]]
    for f in data.FACTIONS:
        top = [t.split(' :')[0] for t in f['top3']]
        rows.append([C(f['nom'], True)] + [C(x) for x in top])
    s += [table(rows, [30 * mm, 48 * mm, 48 * mm, 48 * mm])]
    s += [head('La meilleure équipe et le top 3 des équipes', 1)]
    s += [P("Chaque faction a son top 3 d'équipes en partie 1, soit 36 trios. Voici le podium de ces 36 : les trois trios les plus forts du jeu, toutes factions confondues. Le premier est la meilleure équipe du jeu aujourd'hui.")]
    for i, (fa, nom, hs, why) in enumerate(data.PODIUM):
        s += [box([P(f"<b>{i + 1}. {nom}</b> ({fa}) — {', '.join(hs)}", 'body'), P(why, 'small')], border=GOOD if i == 0 else ACCENT), Spacer(1, 4)]
    s += [P('Les 36 trios, faction par faction', 'h3')]
    rows = [[hd('Faction'), hd('Trio n° 1'), hd('Trio n° 2'), hd('Trio n° 3')]]
    for f in data.FACTIONS:
        rows.append([C(f['nom'], True)] + [C(f"<b>{t['nom']}</b><br/>{', '.join(t['heros'])}") for t in f['equipes']])
    s += [table(rows, [24 * mm, 50 * mm, 50 * mm, 50 * mm])]
    s += [P('Les meilleurs combos à trois, en une ligne', 'h3')]
    combos = []
    for f in data.FACTIONS:
        t = f['equipes'][0]
        combos.append(f"<b>{f['nom']} — {t['nom']}</b> : {t['pourquoi']} ({t['pe']})")
    s += bullets(combos, 'small')
    s += [PageBreak()]

    # ---------------- Guide IA
    s += [head("Partie 4 — Règles pour l'IA")]
    s += [P("Aujourd'hui, l'IA choisit ses héros au hasard en gardant un héros de contact et un héros à distance (<i>aiDraftPick</i>, src/ai/duel.js). En jeu, elle essaie chaque action et garde celle qui améliore le plus sa note immédiate (<i>src/ai/brain.js</i>) : elle ne prépare rien pour le tour suivant. Cette partie donne de quoi choisir selon la carte et l'adversaire, et ce qu'il faut lui apprendre à jouer.")]
    s += [head('1. Sélection : une note par héros', 1)]
    s += [P("Pour chaque héros encore libre, calculer une note de sélection et prendre la plus haute. Les poids sont un point de départ à régler au simulateur.")]
    s += [table([[hd('Terme'), hd('Valeur'), hd('Règle')],
                 [C('Base', True), C('note / 10'), C('La note de ce guide (annexe).')],
                 [C('Rôle', True), C('+0,15'), C("Le trio n'a pas encore de héros qui tient le contact (tag front) : bonus aux héros front. Pas encore de dégâts : bonus à burst, zone, tir, magie.")],
                 [C('Synergie', True), C('+0,20'), C("Le héros complète un des trois trios de sa faction (partie 1) avec ceux déjà choisis. +0,30 s'il complète le trio n° 1.")],
                 [C('Doublon', True), C('-0,10'), C("Troisième héros sans tag front ni protection quand les deux premiers ont 13 PV ou moins.")],
                 [C('Carte', True), C('±0,10'), C('Voir le tableau des arènes : bonus aux tags favorisés, malus aux tags pénalisés.')],
                 [C('Adversaire', True), C('±0,15'), C("Dès que la faction adverse est connue : voir le tableau des parades.")],
                 [C('Rang III', True), C('-0,05'), C("Le héros n'a de valeur qu'avec un rang III (tag prepa ou combo de rang III).")]],
                [24 * mm, 22 * mm, 128 * mm])]
    s += [head('2. Sélection selon la carte', 1)]
    rows = [[hd('Arène'), hd('Ce qui s\'y passe'), hd('Consigne pour l\'IA')]]
    for a in data.ARENES:
        rows.append([C(f"<b>{a['nom']}</b><br/>{a['taille']} · {a['faction']}"), C(a['effet']), C(a['ia'])])
    s += [table(rows, [32 * mm, 68 * mm, 74 * mm])]
    s += [P(data.ARENES_HORS_TIRAGE, 'muted')]
    s += [P('Tags à favoriser par carte', 'h3')]
    s += [table([[hd('Arène'), hd('Bonus'), hd('Malus')],
                 [C('Mines de mithril', True), C('front, burst, mobile (bannière)'), C('fragile, prepa, kite')],
                 [C('Arène du bison', True), C('tir, magie, kite, mobile'), C('héros lents sur la bande centrale')],
                 [C('Lac givré', True), C('mobile, tir (décors-abris), front'), C('zone groupée, MOUV 2-3')],
                 [C('Clairière des saisons', True), C('mobile, compétences à 1-2 PE, front'), C('magie (hiver), combos à 8+ PE (été)')],
                 [C('Atelier à vapeur', True), C('mobile, vol, tir'), C('MOUV 2-3')],
                 [C('Terres de lave', True), C('vol, deplace, zone en ligne'), C('MOUV 2-3, équipe collée')],
                 [C('Marécage des profondeurs', True), C('front, zone, soin'), C('tir à longue portée')],
                 [C('Sanctuaire des augures', True), C('mobile (pylônes), tir'), C('MOUV 2-3')],
                 [C('Nécropole', True), C('deplace, immob, héros insensibles à l\'immobilisation'), C('mobile pur (les mains le figent)')],
                 [C("Ruche d'ambre", True), C('front, soin, armure'), C('zone groupée, fragile')]],
                [42 * mm, 66 * mm, 66 * mm])]
    s += [head("3. Sélection selon l'adversaire", 1)]
    rows = [[hd('Contre'), hd('Prendre'), hd('Éviter')]]
    COUNTERS = [
        ('Drakko', "Dégâts directs (-X PV) et contrôles : Brenna, Baldur (Pétarade), Philipp, Sono, Rigel ; Wezen (Absorption sur Feu de joie) ; tanks protecteurs (Krimah, Akito, Kuntur).", "Tout ce qui vit des critiques : Tournée générale, Mise à mort, Embûche, Visée mécanique, Verdict gravé, Frappe éclair, Cornes du bœuf."),
        ('Nalga', "Tireurs à longue portée qui reculent (Bok, Jikh, Amanda, Kujom) ; armure ignorée (Brakkar, Coupe-papier, Mort blanche, Ronge-os) ; exécutions (Point final, Plein cœur) ; héros inamovibles contre le Ressac.", "Grouper l'équipe à moins de 4 cases d'une bulle d'Onu."),
        ('Nain', "Drakko en entier ; zones sur le groupe collé (Kaliana, Rigel, Ulf) ; repousser Merlo avant son activation.", "Héros fragiles au contact de Thorak (allonge 3)."),
        ('Kawap', "Tireurs à gros dés (Azrok, Jikh, Muryn, Brumin) ; attirer Kaliana hors de Krimah (Croc de chaîne, Grappin, Faux signal) ; révélateurs contre la brume.", "Grouper trois héros à 2 cases les uns des autres (Rayon brûlant)."),
        ('Gnome', "Kiting et mobilité ; armure ignorée ; zones directes ; Brise-armure, Sifflement du condor.", "Héros lents qu'ils attendent ; tirs isolés face à Muryn (relance d'un dé réussi)."),
        ('Elfe', "Gros dés et zones sur des héros sans armure ; Wezen (Absorption) ; aveugler ou immobiliser Malfuri avant son tour.", "Laisser le double de Wyrn intact."),
        ('Dévian', "Tireurs et mages à 5 cases et plus ; héros insensibles à l'immobilisation ; dégâts directs plutôt que critiques (Engelure).", "Équipes qui doivent bouger beaucoup au contact."),
        ('Nécro', "Héros inamovibles (Brumin, Onu, Korso, Ernest) ; plongée rapide sur Alfred, Philipp, Félix (10-11 PV) ; zones contre les revenants.", "Rester à 4 cases ou moins d'Herni ; magie seule (Voile sur 6)."),
        ('Hexapoda', "S'écarter : jamais deux Hexapoda sur la même cible ; tuer Sono en premier ; rester au-dessus de 4 PV.", "Héros lents pris dans le miel."),
        ('Zamba', "Drakko ; Dévian (Engelure) ; protection de la cible visée (Rempart, Bouclier vivant) ; Siphon de Zefyn ; révélateurs contre Sobek et Dzata.", "Héros qu'on peut critiquer facilement (DEF 2)."),
        ('Kosmo', "Assassins et héros rapides (Oka, Jindo, Snaer, Mouza, Slam, Elyth) : aucun Kosmo ne frappe au contact ; finir ses déplacements sur leurs étoiles.", "Équipes groupées (Attraction, Effondrement) ; combos à bonus (Absorption)."),
        ('Scribs', "Plongée sur Blac, Maboa, Koav ; dégâts directs sur les cibles couvertes par Kuntur ; rester au-dessus de 4 PV.", "Critiques à distance sur Oka (annulés)."),
    ]
    for c in COUNTERS:
        rows.append([C(c[0], True), C(c[1]), C(c[2])])
    s += [table(rows, [22 * mm, 92 * mm, 60 * mm])]
    s += [head('4. Ce que l\'IA doit apprendre à jouer', 1)]
    s += bullets([
        "<b>Préparer un tour à l'avance.</b> Bulle d'air, coraux, caisses, bombe, Eaux troubles, fosses, étoiles, miel, Cadence : la note immédiate est nulle, la note du tour suivant est forte. Ajouter à l'évaluation une valeur pour ces pièces posées près des ennemis, comme <i>starValue</i> le fait déjà pour les étoiles.",
        "<b>Ordonner les activations.</b> Le héros qui pose le bonus (Tournée générale, Feu de joie, Appel de la meute, Signal, Scarification, Porte étendard) joue avant celui qui en profite. Choisir le prochain héros à activer selon cette règle.",
        "<b>Concentrer les attaques.</b> Toutes les attaques du tour sur la même cible jusqu'au KO (3 points). Les Zamba et les Hexapoda en tirent un dé de plus.",
        "<b>Exécuter.</b> Une cible à 4 PV ou moins à portée de Point final ou de Plein cœur doit être exécutée avant toute autre action.",
        "<b>Garder des PE.</b> Réserver 2 PE pour l'Absorption de Wezen, 1 PE pour retirer un saignement ou une brûlure, 5 PE pour Feu de joie ou Plein cœur quand l'occasion arrive.",
        "<b>Éviter les dangers de carte.</b> Ne pas finir sur la bande du bison, dans une zone maudite éveillable, sur un pic qui remonte, sur une grille à vapeur à l'étage 0, ni à trois dans une zone de 5 × 5 au Lac givré.",
        "<b>Placer au départ.</b> Aujourd'hui le placement est tiré au hasard : poser les tireurs et les mages en retrait derrière un décor, le tank devant, les héros à aura à côté de ceux qu'ils protègent (Krimah, Bogo, Oktav, Merlo).",
        "<b>Éveiller avec un plan.</b> L'IA éveille la première compétence possible. Elle doit éveiller la compétence du combo de son trio (par exemple Point final pour Blac, Métamorphose pour Malfuri, Feu de joie pour Trakna).",
    ], 'small')
    s += [PageBreak()]

    # ---------------- Annexe
    s += [head("Annexe — Fiche de l'IA, héros par héros")]
    s += [P("Une ligne par héros : la note et des étiquettes, à reprendre telles quelles dans les données de l'IA. Le sens des étiquettes est donné en fin d'annexe.")]
    rows = [[hd('Héros'), hd('Faction'), hd('Rôle'), hd('Note'), hd('Étiquettes')]]
    for f in data.FACTIONS:
        for h in sorted(f['heros'], key=lambda x: -x['note']):
            rows.append([C(h['nom'], True), C(f['nom']), C(HEROS[h['nom']]['role']), C(note_txt(h['note']), True), C(', '.join(h['tags']))])
    s += [table(rows, [26 * mm, 22 * mm, 22 * mm, 12 * mm, 92 * mm])]
    s += [P('Sens des étiquettes', 'h3')]
    used = sorted({t for h in ALL for t in h['tags']})
    missing = [t for t in used if t not in TAGS]
    assert not missing, missing
    rows = [[hd('Étiquette'), hd('Sens'), hd('Étiquette'), hd('Sens')]]
    half = (len(used) + 1) // 2
    for i in range(half):
        a = used[i]
        b = used[i + half] if i + half < len(used) else ''
        rows.append([C(a, True), C(TAGS[a]), C(b, True), C(TAGS.get(b, ''))])
    s += [table(rows, [24 * mm, 63 * mm, 24 * mm, 63 * mm])]
    s += [Spacer(1, 8), P('Sources : src/data/HerosData.json, docs/competences.md, src/engine/ (passifs, rangs, arènes, score), src/ai/, docs/combos-par-faction.md (simulateur du 15 décembre 2026).', 'muted')]
    doc.multiBuild(s)


if __name__ == '__main__':
    build(sys.argv[1])
