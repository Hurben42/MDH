import sys
from reportlab.platypus import PageBreak, Spacer, KeepTogether
from reportlab.lib.units import mm
import build as B
import data

# (héros, après, changement proposé, effet attendu)
CHANGES = {
 # ---- baisses (au-dessus de 8)
 'Kaliana': (8, "Afflux de mana : +1 DMG par ennemi touché au lieu de +2. Rayon brûlant fait donc -2 PV par ennemi au lieu de -3.", "Sa zone reste la plus rentable du jeu (2 PE), mais un groupe de trois ne perd plus 9 PV pour 2 PE."),
 'Gramdah': (8, "PV 17 → 15.", "Elle garde ses 6 dés et sa mobilité ; elle redevient une mage qu'on peut punir."),
 'Merlo': (8, "Tournée générale : la prochaine attaque des alliés critique sur 5+ au lieu de 4+ (le +1 dé reste).", "Le combo reste le meilleur des Nains, mais une touche sur deux redevient parable."),
 'Brakkar': (8, "ATT 7 → 6.", "Il garde l'armure ignorée et l'Enfumage ; il n'écrase plus les tanks en un tour sous Feu de joie (9 dés au lieu de 10)."),
 'Azrok': (8, "Double détente : 4 puis 3 dés au lieu de 5 puis 3.", "Trois tirs par activation restent possibles ; la pointe de dégâts baisse d'environ 15 %."),
 # ---- hausses (sous 6,5)
 'Marama': (6.5, "MOUV 3 → 5. Sombre vengeance automatisée : quand un ennemi la blesse, il subit 2D ATT sans défense (1 fois par tour).", "Un assassin doit pouvoir atteindre sa cible ; la vengeance donne une raison de la garder au contact."),
 'Maboa': (6.5, "PV 11 → 13. Venin du boa 3 → 2 PE (il passe au rang I).", "Son effet signature est disponible dès le premier tour et il survit à une plongée."),
 'Kraama': (6.5, "Lacération 3 → 2 PE (rang I). Danse des abysses 5 → 4 PE.", "Son plan (téléportation + saignement) existe dès le départ ; sa zone devient abordable."),
 'Toa': (6.5, "Marée de corail passe au rang II (comme Donnant donnant). Les coraux sont armés dès la fin du tour de la pose.", "Son combo arrive en milieu de partie au lieu de la fin, et les coraux servent dès le tour suivant."),
 'Hunapo': (6.5, "MOUV 2 → 3.", "Avec 2 de MOUV, il ne rejoint presque jamais sa cible sans Onu."),
 'Bawal': (6.5, "PV 13 → 16 ; ARMURE 0 → 2.", "Un guerrier à 13 PV sans armure meurt avant d'avoir frappé ; Insaisissable vaut plus s'il tient."),
 'Komoh': (6.5, "Cadence : 1 cran dès le tour 1 (au lieu de 0).", "Ses auras servent tout de suite, et Roulement final arrive un tour plus tôt."),
 'Wakinya': (6.5, "Brume : prend sur 3+ au lieu de 4+.", "Son effet principal ne dépend plus d'un pile ou face."),
 'Séí': (6.5, "Sablier fêlé : l'orbe n'est perdue qu'au deuxième critique subi dans le tour.", "Le défaut reste, mais il ne coûte plus une orbe à chaque échange."),
 'Bromm': (6.5, "Sceau de protection 3 → 2 PE (rang I). Grand sceau sacré : +1D DEF en plus.", "Ses soutiens coûtaient trop cher pour leur effet."),
 'Ohma': (6.5, "Batterie : sa besace commence la partie avec un 6.", "Décharge et Surtension deviennent jouables au premier tour au lieu d'attendre un bon jet."),
 'Groum': (6.5, "ARMURE 0 → 2. Flaque gluante revient au rang I (2 PE).", "Son contrôle de zone arrive dès le départ, et il tient mieux dans une faction blindée."),
 'Fenka': (6.5, "PV 13 → 15 ; ARMURE 0 → 1.", "Seul héros gnome sans protection : elle meurt avant que son vol de PE compte."),
 'Nerdaël': (6.5, "Eau de source 3 → 2 PE et rend +1 PV.", "Un soutien elfe qui soigne vraiment, pour une faction sans armure."),
 'Wyrn': (6.5, "Le double a 1 PV et 3 dés de DEF : il ne disparaît que s'il perd ce PV.", "Un simple tir parable ne suffit plus à annuler son tour."),
 'Vivécorce': (6.5, "PV 10 → 14 ; MOUV 2 → 3.", "Un tank à 10 PV derrière 15 d'armure s'effondre au premier coup qui ignore l'armure ou brûle."),
 'Galmir': (6.5, "TIR 4 → 5. Visée chirurgicale 3 → 2 PE (rang I).", "Le chasseur le plus faible du simulateur (22 %) gagne un vrai tir et des dégâts directs dès le départ."),
 'Virgil': (6.5, "ATT 3 → 4. Perce-muraille : ignore 2 dés de défense au lieu d'1.", "Ses bonus lui coûtent des PV : il doit en tirer plus."),
 'Alfred': (6.5, "Attaque magique 2 → 1 PE. PV 10 → 12.", "Le capitaine nécro payait double pour attaquer avec 10 PV."),
 'Ernest': (6.5, "ATT 4 → 5.", "Inamovible et rapide, il manque juste de quoi tuer."),
 'Hotaru': (6.5, "Synchronie 3 → 2 PE (rang I).", "Son meilleur outil d'équipe est disponible dès le premier tour."),
 'Kito': (6.5, "PV 12 → 14 ; portée 3 → 4.", "Un chasseur à 12 PV et 3 de portée n'a ni la survie ni la distance de son rôle."),
 'Takouba': (6.5, "Estocade 4 → 3 PE (rang II). Duel : +1D pour elle seule contre la cible, sans -1D contre les autres.", "Son duel la pénalisait autant que sa cible ; l'Estocade arrive plus tôt."),
 'Sirius': (6.5, "Portail 2 → 1 PE. Passeur : +1D DEF et +1 MOUV.", "Un soutien sans dégâts doit être bon marché."),
}

LEVERS = [
 "<b>Coût en PE, donc rang.</b> Passer une compétence de 3 à 2 PE la rend disponible dès le départ (rang I) : c'est le levier le plus fort pour un héros dont le plan arrive trop tard.",
 "<b>PV et armure.</b> Le levier le plus sûr pour un héros fragile (Bawal, Vivécorce, Fenka, Kito) : il ne change pas son rôle, seulement sa survie.",
 "<b>Dés d'attaque.</b> ±1 dé change la valeur d'un attaquant d'environ 15 % : à réserver aux héros dont tout le reste est juste.",
 "<b>Fiabilité.</b> Un effet sur 4+ (une chance sur deux) passé à 3+ vaut un tiers de plus : bon pour les héros qui dépendent d'un seul jet (Wakinya).",
 "<b>Seuils de critique.</b> Passer un critique de 4+ à 5+ divise par deux les touches imparables : la baisse la plus propre pour un combo trop fort (Merlo).",
]


def build(path):
    doc = B.Doc(path)
    s = []
    s += [B.P("Medieval Heroes Arena", 'title'), Spacer(1, 3 * mm), B.P("Rapport d'équilibrage : ramener chaque héros entre 6,5 et 8 sur 10", 'sub'), Spacer(1, 8 * mm)]
    s += [B.NextPageTemplate('main')]
    s += [B.P("Objectif", 'h2'), B.P("Tous les héros dans une fourchette de 6,5 à 8 sur 10, et des factions de puissance moyenne proche (environ 7). Les notes sont celles du guide stratégique : un jugement tiré des compétences, des caractéristiques et de ce que chaque héros fait dès le rang I. Ce rapport propose un changement par héros hors fourchette, le plus petit possible, puis la façon de le vérifier avec l'entraînement de l'IA.")]
    out = [(h, f) for f in data.FACTIONS for h in f['heros'] if h['note'] < 6.5 or h['note'] > 8]
    s += [B.box(B.P(f"<b>Constat.</b> {len(out)} héros sur 96 sont hors fourchette : {sum(1 for h, _ in out if h['note'] > 8)} au-dessus de 8 (Kaliana, Gramdah, Merlo, Brakkar, Azrok) et {sum(1 for h, _ in out if h['note'] < 6.5)} en dessous de 6,5. Les écarts de faction vont de 6,2 (Nalga) à 7,7 (Drakko), ce qui recoupe le simulateur (22 % et 72 % de victoires).", 'small'), border=B.ACCENT), Spacer(1, 6)]

    # Moyennes de faction
    s += [B.P('Moyenne des héros par faction', 'h2')]
    rows = [[B.hd('Faction'), B.hd('Avant'), B.hd('Après'), B.hd('Plus bas → plus haut, après'), B.hd('Héros modifiés')]]
    for f in data.FACTIONS:
        before = [h['note'] for h in f['heros']]
        after = [CHANGES.get(h['nom'], (h['note'],))[0] for h in f['heros']]
        mod = [h['nom'] for h in f['heros'] if h['nom'] in CHANGES]
        rows.append([B.C(f['nom'], True), B.C(B.note_txt(round(sum(before) / 8, 2))), B.C(B.note_txt(round(sum(after) / 8, 2)), True),
                     B.C(f"{B.note_txt(min(after))} → {B.note_txt(max(after))}"), B.C(', '.join(mod) or '—')])
    s += [B.table(rows, [24 * mm, 18 * mm, 18 * mm, 38 * mm, 76 * mm])]
    allb = [h['note'] for f in data.FACTIONS for h in f['heros']]
    alla = [CHANGES.get(h['nom'], (h['note'],))[0] for f in data.FACTIONS for h in f['heros']]
    facs = [sum(CHANGES.get(h['nom'], (h['note'],))[0] for h in f['heros']) / 8 for f in data.FACTIONS]
    s += [B.P(f"Moyenne générale : {B.note_txt(round(sum(allb) / 96, 2))} avant, {B.note_txt(round(sum(alla) / 96, 2))} après. Écart entre la faction la plus forte et la plus faible : {B.note_txt(round(max(facs) - min(facs), 2))} point après, contre 1,5 avant.", 'muted')]

    s += [B.P('Leviers utilisés', 'h2')] + B.bullets(LEVERS, 'small')
    s += [PageBreak()]

    # Baisses
    s += [B.P('Les baisses : 5 héros au-dessus de 8', 'h2')]
    rows = [[B.hd('Héros'), B.hd('Note'), B.hd('Changement proposé'), B.hd('Pourquoi')]]
    for h, f in out:
        if h['note'] <= 8: continue
        a, ch, why = CHANGES[h['nom']]
        rows.append([B.C(f"<b>{h['nom']}</b><br/>{f['nom']}"), B.C(f"{B.note_txt(h['note'])} → {B.note_txt(a)}", True), B.C(ch), B.C(why)])
    s += [B.table(rows, [24 * mm, 18 * mm, 70 * mm, 62 * mm])]
    s += [B.P('Les hausses : 24 héros sous 6,5', 'h2')]
    rows = [[B.hd('Héros'), B.hd('Note'), B.hd('Changement proposé'), B.hd('Pourquoi')]]
    for h, f in sorted(out, key=lambda x: x[0]['note']):
        if h['note'] > 8: continue
        a, ch, why = CHANGES[h['nom']]
        rows.append([B.C(f"<b>{h['nom']}</b><br/>{f['nom']}"), B.C(f"{B.note_txt(h['note'])} → {B.note_txt(a)}", True), B.C(ch), B.C(why)])
    s += [B.table(rows, [24 * mm, 18 * mm, 70 * mm, 62 * mm])]
    s += [PageBreak()]

    s += [B.P('Factions à surveiller', 'h2')]
    s += B.bullets([
        "<b>Nalga (6,2 → 6,75).</b> Quatre hausses. Le vrai problème reste la lenteur : si l'entraînement les garde sous 40 %, la piste suivante est un passif d'armée de mouvement (par exemple +1 MOUV au contact d'une case d'eau ou d'un allié).",
        "<b>Elfe (6,3 → 6,7).</b> Quatre hausses de survie. Si la faction reste basse, donner 1 d'armure à tous les Elfes plutôt que de toucher chaque héros.",
        "<b>Drakko (7,7 → 7,6).</b> Deux baisses suffisent : l'immunité aux critiques reste leur identité, à ne pas toucher.",
        "<b>Kawap (6,75 → 7,0).</b> Deux baisses en haut, quatre hausses en bas : la faction était la plus déséquilibrée entre ses propres héros.",
        "<b>Nain, Gnome, Kawap, Elfe n'ont pas de passif d'armée.</b> Ce n'est pas un problème en soi, mais c'est la réserve de puissance si une de ces factions reste faible après les changements de héros.",
    ], 'small')
    s += [B.P('Comment le vérifier ce soir', 'h2')]
    s += B.bullets([
        "<b>Étape 1 — mesurer avant.</b> Lancer l'entraînement sur la version actuelle (<i>npm run ia:entrainer -- --generations 10 --parties 160</i>) : les tableaux « Meilleurs héros » et « Factions » de <i>rapports/ia/DERNIER.md</i> donnent la référence.",
        "<b>Étape 2 — appliquer les changements</b> dans <i>src/data/HerosData.json</i> (caractéristiques, coûts) et <i>src/engine/skillDefs.js</i> (effets), un lot à la fois : d'abord les 5 baisses, puis les hausses par faction.",
        "<b>Étape 3 — mesurer après.</b> Relancer le même nombre de générations. Cible : chaque faction entre 45 et 55 % de victoires, chaque héros entre 40 et 60 % (taux lissé).",
        "<b>Étape 4 — ajuster.</b> Un héros encore hors cible prend le levier suivant de la liste ; un héros qui dépasse revient à mi-chemin.",
        "Le simulateur ne mesure que ce que l'IA sait jouer : un héros de préparation (Toa, Komoh, Onu, Sobek) peut rester bas au simulateur sans être faible en vrai. Pour ceux-là, juger aussi en partie à la main.",
    ], 'small')
    s += [Spacer(1, 6), B.P("Les notes « après » sont des estimations : le changement proposé est calibré pour viser 6,5 ou 8, pas mesuré. La mesure viendra de l'entraînement.", 'muted')]
    doc.build(s)


if __name__ == '__main__':
    build(sys.argv[1])
