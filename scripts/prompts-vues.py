#!/usr/bin/env python3
"""Écrit docs/prompts-vues.md : un prompt complet, prêt à copier, par image à générer (décors puis plateaux)."""
import os
ROOT = os.path.join(os.path.dirname(__file__), '..')
HERO = {'nain': 'baldur', 'kawap': 'bawal', 'devian': 'frigg', 'elfe': 'elowen', 'gnome': 'berim', 'drakko': 'brakkar',
        'nalga': 'aata', 'scribs': 'koav', 'necro': 'alfred', 'hexapoda': 'akito'}
ARENA = {'nain': 'Mines de mithril', 'kawap': 'Désert aride', 'devian': 'Lac givré', 'elfe': 'Clairière des saisons',
         'gnome': 'Atelier à vapeur', 'drakko': 'Terres de lave', 'nalga': 'Marécage des profondeurs',
         'scribs': 'Aire des augures', 'necro': 'Ossuaire des âmes', 'hexapoda': "Ruche d'ambre"}

STYLE = """Style (very important): the decor must look like it was made by the same artist, in the same game, as the
hero (THIRD attached image) and the arena board it stands on (FOURTH attached image). Use EXACTLY the same graphic
style and the same rendering as those two images: the same stylised hand-painted 3D game art, the same brushwork and
soft painted shading, the same saturation and colour palette, the same soft outline, the same warm light from the
upper left, the same level of detail. Put it next to the hero and on the board: it must blend in perfectly, never
look more realistic, more detailed, flatter or more cartoonish than them.
Shapes like the hero: chunky, simple, readable shapes; a strong clear silhouette; big flat planes of colour; only a
few large details, no fine filigree, no small engravings, no busy textures, no tiny repeated ornaments. It must read
clearly when it is only 80 px tall on a game board. Keep the colours and materials of the SECOND image, only bring
its rendering in line with the hero and the board."""

VIEWS_ALL = """1) front view: the object faces the viewer, exactly like the second attached image;
2) the object turned a quarter turn on the spot, so that it now faces the LEFT of the picture (we see its left side);
3) the object turned half a turn: we see its back;
4) the object turned three quarters of a turn, so that it now faces the RIGHT of the picture (we see its right side).
ALL FOUR columns must be painted: the fourth column (on the right) is NEVER left empty, it shows the object exactly
like the other three, same size, standing on its green footprint.
Keep every part consistent between the 4 views: same proportions, same colours, same pieces, each piece in its
logical place once turned."""
VIEWS_FACE = """1) front view only: the object faces the viewer, as in the second attached image, redrawn in the style below;
2), 3) and 4): leave these columns EMPTY, nothing painted."""

def decor_prompt(desc, kind, size):
    views = {'asym': VIEWS_ALL, 'sym': VIEWS_ALL, 'face': VIEWS_FACE}[kind]
    cells = 'one floor cell' if size == 1 else 'a square of 2 × 2 floor cells'
    return f"""Character-sheet style turnaround of ONE game decor for a fantasy tactics board game: {desc}. It is the object
shown in the SECOND attached image, redrawn on the FIRST attached image, which is an exact layout guide.

The guide: 4 equal columns on a plain magenta background. In each column, the solid green diamond is the exact
footprint of the object on the ground ({cells}), seen from the isometric game camera, and the dotted green box is
the volume it may fill. Stand the object on the footprint: its base covers the green diamond exactly, it stays
inside the box, and it has exactly the same size and the same height in every column it appears in. Paint over the
green: no green must remain visible anywhere, and the background stays plain flat magenta (#FF00FF) everywhere else.

The columns show the same object turning on the spot; the camera never moves (same isometric angle from above, the
same as the guide):
{views}

{STYLE}

Opaque shapes with clean edges, no cast shadow on the ground, no glow or halo around the object, no ground tile, no
characters, no text, no labels, no frame, no watermark. Image format: landscape 2:1, the largest resolution
available (ideally 4096 × 2048), crisp at that size."""

DECORS = [  # (arène, image, taille, type, description, priorité)
    ('nain', 'statue', 1, 'sym', 'a dwarf king statue of grey stone with a long braided beard, on a square stone plinth trimmed with gold', 'haute'),
    ('nain', 'colosse', 2, 'sym', 'a colossal seated dwarf king statue on a wide square stone throne-plinth trimmed with gold, with a few mithril crystals at its base', 'haute'),
    ('nain', 'gisement', 1, 'face', 'a mithril deposit: a heap of brown rocks with a few tall pale blue crystals', 'style'),
    ('kawap', 'tipi', 1, 'sym', 'a painted hide tipi with wooden poles crossing at the top and an entrance flap at the front', 'haute'),
    ('kawap', 'totem', 1, 'sym', 'a carved and painted wooden totem pole with spread wings at the top, on a small stone base', 'haute'),
    ('elfe', 'statue', 1, 'sym', 'a white marble statue of an elf archer on a small plinth, wrapped in vines with pink spring blossoms', 'haute'),
    ('elfe', 'statue-ete', 1, 'sym', 'a white marble statue of an elf archer on a small plinth, wrapped in vines with lush green summer leaves', 'haute'),
    ('elfe', 'statue-automne', 1, 'sym', 'a white marble statue of an elf archer on a small plinth, wrapped in vines with red and orange autumn leaves', 'haute'),
    ('elfe', 'statue-hiver', 1, 'sym', 'a white marble statue of an elf archer on a small plinth, covered in frost and snow, bare vines', 'haute'),
    ('gnome', 'machine', 1, 'asym', 'a brass and copper steam machine with a round boiler, gauges, a glowing firebox and a big cog on one side', 'haute'),
    ('gnome', 'tuyaux', 1, 'asym', 'a cluster of copper steam pipes lying on the ground with valves, a handwheel, a pressure gauge and a small puff of steam', 'haute'),
    ('gnome', 'poteau', 1, 'sym', 'a brass street lamp post with a glowing lantern on top and a small cog and valve on the pole', 'moyenne'),
    ('nalga', 'souche', 1, 'asym', 'a mossy rotten tree stump covered in seaweed, shells and small purple corals', 'moyenne'),
    ('scribs', 'menhir', 1, 'sym', 'a standing stone carved with a golden eagle glyph, a red cloth band wrapped around it', 'haute'),
    ('scribs', 'nid', 2, 'face', 'a huge round nest of twigs and red cloth strips holding a golden egg', 'style'),
    ('necro', 'mausolee', 2, 'sym', 'a small gothic stone mausoleum with a purple slate roof, little spires and a glowing cyan doorway', 'haute'),
    ('hexapoda', 'obelisque', 1, 'sym', 'a sandstone obelisk carved with an insect emblem, amber resin dripping down its sides', 'haute'),
    ('hexapoda', 'ruche', 2, 'sym', 'a large clay beehive shaped like a small Japanese pagoda, with honeycomb windows glowing amber', 'haute'),
    ('nain', 'decor-chariot', 1, 'asym', 'a small wooden mine cart tipped over, spilling gold ore', 'basse'),
    ('nain', 'decor-outils', 1, 'asym', 'a pickaxe and a shovel leaning against a rock next to a small lantern', 'basse'),
    ('kawap', 'decor-squelette', 1, 'asym', 'a bleached bull skull with long curved horns lying on the sand', 'basse'),
    ('drakko', 'decor-os', 1, 'asym', 'the curved ribs of a giant skeleton half buried in the ground', 'basse'),
    ('scribs', 'ossements', 1, 'asym', 'a pile of bones, a bird skull and a few feathers', 'basse'),
    ('scribs', 'decor-crane', 1, 'asym', 'a large bird skull lying on the ground', 'basse'),
    ('hexapoda', 'decor-mue', 1, 'asym', 'a shed insect exoskeleton lying on the sand', 'basse'),
]

TURN = {90: 'a quarter turn to the RIGHT around the island: the side that was on the right of the second image is now facing the viewer, and what was in front is now on the left',
        180: 'half a turn around the island: the side that was at the back of the second image now faces the viewer, and what was in front is now at the back',
        270: 'a quarter turn to the LEFT around the island: the side that was on the left of the second image is now facing the viewer, and what was in front is now on the right'}

WHERE = {90: 'on the RIGHT corner of the island, kept low so it never hides the playing grid',
         180: 'behind the viewer, out of the picture: leave it out entirely',
         270: 'on the LEFT corner of the island, kept low so it never hides the playing grid'}

PLATEAUX = [  # (arène, nom du plateau, gabarit sans la vue, description)
    ('nain', 'plateau', 'plateau-nain-{v}', 'the great hexagonal hall of a dwarven mithril mine: a floor of packed brown mine rock with gold flecks and a flat gold octagonal dais in the middle, a low wall of cut stone banded with gold and lanterns all around, mine-cart rails, crates, picks and blue mithril crystals between the floor and the wall; below, a wedge of rock veined with glowing mithril, wooden beams and a hanging mine cart'),
    ('kawap', 'plateau', 'plateau-kawap-{v}-extension-sol', 'a sun-baked desert mesa: a flat floor of orange sandstone slabs with a red sun emblem in the middle, red rock cliffs and arches with painted hands around it, small cacti, tipis and a distant desert; below, layered orange sandstone cliffs'),
    ('devian', 'plateau', 'plateau-devian-{v}-extension', 'a frozen lake of the northern giants: a floor of clear blue ice, a rim of snowy ice blocks, a rune gate carved in an ice mountain, ice crystals; below, a mass of blue ice with long icicles'),
    ('elfe', 'plateau', 'plateau-elfe-{v}-extension-sol', 'the glade of the ancients in SPRING: a flat floor of fresh green grass with a few pale stones, a white marble colonnade of arches, great trees with twisted pale roots and pink blossoms; below, a cliff of pale stone wrapped in roots with small waterfalls'),
    ('elfe', 'plateau-ete', 'plateau-elfe-{v}-extension-sol', 'the glade of the ancients in SUMMER: a flat floor of golden summer grass, a white marble colonnade of arches, great trees with twisted pale roots and lush green leaves; below, a cliff of pale stone wrapped in roots with small waterfalls'),
    ('elfe', 'plateau-automne', 'plateau-elfe-{v}-extension-sol', 'the glade of the ancients in AUTUMN: a flat floor of grass covered in red and orange leaves, a white marble colonnade of arches, great trees with twisted pale roots and red-orange foliage; below, a cliff of pale stone wrapped in roots with small waterfalls'),
    ('elfe', 'plateau-hiver', 'plateau-elfe-{v}-extension-sol', 'the glade of the ancients in WINTER: a flat floor of snow and frost, a white marble colonnade of arches, great bare frosted trees with twisted pale roots; below, a cliff of pale stone wrapped in roots with frozen waterfalls'),
    ('gnome', 'plateau', 'atelier-etage-0-{v}', 'floor 0 of the gnome steam workshop tower, the boiler room: a deck of wooden planks and dark metal plates with round steam vents, brass railings; below, a block of riveted red iron girders with glowing furnace windows, gauges and copper pipes'),
    ('gnome', 'plateau-etage-1', 'atelier-etage-1-{v}', 'floor 1 of the gnome steam workshop tower, the workshop: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto arched workshops with workbenches, tools and cogs'),
    ('gnome', 'plateau-etage-2', 'atelier-etage-2-{v}', 'floor 2 of the gnome steam workshop tower, the warehouse: a deck of wooden planks (each walkable cell a clear wooden slab, grey metal only on the narrow border), brass railings; below, a block of riveted red iron girders opening onto shelves of crates, sacks and barrels'),
    ('gnome', 'plateau-etage-3', 'atelier-etage-3-{v}', 'the roof of the gnome steam workshop tower: a deck of dark metal plates and wooden planks with round vents, ornate brass railings with small red flags; below the thin deck edge of the guide, ALWAYS paint the tall tower of red iron girders of the reference, going down below the guide\'s block, with gauges, cogs and steam puffs, never a deck floating alone'),
    ('drakko', 'plateau', 'plateau-drakko-{v}-sol', 'the lava lands of the dragon folk: floating platforms of dark red riveted metal and basalt joined by narrow bridges, glowing orange lava cracks and small molten pits; below, short blocks of dark rock dripping lava'),
    ('nalga', 'plateau', 'plateau-nalga-{v}-sans-socle', 'the surface of a deep swamp: a flat floor of mossy marsh ground with puddles, lily pads and puddles; below, a translucent block of green-blue water seen from the side, with fish, seaweed and corals'),
    ('nalga', 'plateau-bas', 'plateau-nalga-{v}-sans-socle', 'the underwater lower level of a deep swamp: a flat floor of teal water with soft light ripples, rings of dark stones and purple sea anemones; no mass below, only the flat layer'),
    ('scribs', 'plateau', 'plateau-scribs-{v}-ebauche', 'the eyrie of the augurs high in the sky: flat platforms of sand-coloured stone with carved rune circles, joined by wooden rope bridges hung with red cloth, feathers here and there; below each platform a short floating rock with little clouds'),
    ('necro', 'plateau', 'plateau-necro-{v}-extension', 'the ossuary of souls: a floor of dark slate with glowing cyan runes, a gothic crypt chapel with a glowing cyan window, gravestones and iron railings around; below, dark stone walls set with skulls and glowing cyan falls'),
    ('hexapoda', 'plateau', 'plateau-hexapoda-{v}', 'the amber hive of the insect samurai: a hexagonal arena with a floor of fine golden sand, honeycomb motifs and pools of amber resin, a low rim of sandstone blocks; below, an insect hotel of clay, wood and hollow stems, rope and paper lanterns, amber resin dripping'),
]

def plateau_prompt(desc, v, empty=False, ground='cracks, stains, worn patches', long=False, landmark=True):
    t = f"""STRICT LAYOUT RULES (most important, check them before anything else):
1. The FIRST attached image is the exact layout guide: the output has the same size and framing, and the playing
   grid lands on exactly the same pixels. Do not move, enlarge, shrink, re-frame or tilt it.
2. Same isometric game camera as the guide: the four corners of the square playing grid point straight UP, DOWN,
   LEFT and RIGHT of the picture, exactly as in the guide. The camera turned by a full quarter turn (90°) or half
   turn (180°), NEVER by an angle in between: the board is never seen at a slant, never as a tilted rectangle.
3. The playing grid is BARE GROUND ONLY. Paint the texture of the ground itself and its flat details ({ground}),
   and nothing that rises from it: no columns, statues, rocks, trees, ice blocks, crates, boats, totems, barrels,
   bones, reeds, rune stones or props of any kind, even if the second image shows some. Those are separate game
   pieces, drawn on their own in four views and placed by the game on a cell, which then becomes blocking: any
   object painted on the grid would wrongly look like an obstacle.
4. Do NOT redraw the second image: the island has turned. The big landmark at the back of the second image
   (its tallest feature: a gate, a mountain, a tower) is now {WHERE[v]}. Whatever tall scenery stands at the
   back of the new picture (in the guide's back zone, if any) is a NEW part of the place, never that landmark
   again. If the landmark is still at the top of the picture, the image is wrong.

This is the SAME floating island arena as the second attached image ({desc}), seen after the camera
walked {TURN[v]}. Repaint it on the FIRST attached image, which is an exact layout guide for this new point of view.

Keep the guide's geometry exactly: same image size and framing, same position, outline and isometric angle of the
top, same thickness edge, same overall shape of the mass below. Do not copy the outline, framing or camera angle of
the second image: it is a reference for materials, colours, ground texture, details and style only, so that both
images clearly show the same place from two different sides.

The flat top surface of the playing grid is one continuous ground exactly like the reference: no tiles, no
flagstones, no square pattern and no grid lines (the game draws its own grid on top). It stays flat and clearly
walkable, evenly lit, with nothing standing on it and no characters: only the ground and what is painted into it. Coloured cells of the guide are instructions,
not colours to keep: grey checker cells are plain ground; a coloured cell only marks where a flat detail of the
reference lies on the ground (a dais, a vent, a rune, a pool), painted flat on that exact cell; no colour of the
guide must remain visible. Everything outside the grid (rim, walls, railings, non-walkable ground, background
scenery) keeps the materials and the style of the reference, rearranged to fit the guide's outline.
The side faces of the thickness and the mass below now show OTHER sides of the island than the reference: paint
them in the same style with new but matching details, never a copy of the reference's sides.
The light still comes from the upper left of the image, as in the reference.
Keep the pure magenta (#FF00FF) background flat and untouched everywhere outside the island, with no shadow, glow,
dust, sparks or clouds on it.

Output: the largest resolution available (at least 3072 px wide, ideally 4096 px), crisp and fully detailed at
that size, with no blur, no upscaling artifacts and no compression noise. No text, no letters, no frame."""
    if not landmark:  # Atelier : la tour est le plateau lui-même, pas un repère à déplacer.
        t = t.replace(t[t.index('4. Do NOT redraw'):t.index('\n\n', t.index('4. Do NOT redraw')) + 1], '')
    if long:  # Étage 1 de l'Atelier : un bloc en long, qui se couche dans l'autre sens d'un quart de tour à l'autre.
        t = t.replace("\nThis is the SAME", f"""{5 if landmark else 4}. The block is LONGER in the OTHER direction than in the second image: its long side now runs from the top
   corner down to the LEFT corner, exactly as in the guide. Follow the guide's outline, never the reference's.

This is the SAME""", 1)
    if empty:  # Plateau voulu vide : un seul miroir de glace, rien dessus, pas même les détails plats.
        t = t.replace(t[t.index('3. The playing grid is BARE'):t.index('4. Do NOT')], EMPTY_RULE)
        t = t.replace(t[t.index('The flat top surface'):t.index('Everything outside the grid')], EMPTY_TOP)
    return t

EMPTY = {'devian'}
# Détails plats du sol jouable, seuls permis sur la grille (le reste est un décor en 4 vues posé par le jeu).
GROUND = {
    'nain': 'packed mine rock, gold flecks and small mithril glints set in the rock, the flat gold dais',
    'kawap': 'sand ripples, wind-blown sand in the joints of the sandstone, fine cracks, the flat sun emblem',
    'devian': 'frost, cracks and reflections in the ice',
    'elfe': 'grass, fallen petals or leaves, frost or snow lying flat, a few stones flush with the ground',
    'gnome': 'planks, rivets, oil stains, round vents flush with the deck',
    'drakko': 'glowing orange lava cracks, small molten pools flush with the ground, rivets and scorch marks',
    'nalga': 'moss, mud, puddles, flat floating lily pads, light ripples',
    'scribs': 'carved rune circles, worn stone, a few feathers lying flat',
    'necro': 'cracked slate, glowing cyan runes engraved in the stone',
    'hexapoda': 'fine golden sand, honeycomb motifs and amber resin pools flush with the ground',
}
EMPTY_RULE = """3. The playing grid is completely EMPTY: one single continuous sheet of clear blue ice with soft cracks and light
   reflections, and absolutely nothing on it: no rune stones, no boat, no ice blocks, no snow mounds, no rocks, no
   bubble holes, no orange or coloured patches, no runes, no dais, no props of any kind, even if the second image
   shows some. Ignore the coloured cells of the guide: paint them as the same plain ice.
"""
EMPTY_TOP = """The flat top surface of the playing grid is one continuous, perfectly plain ice sheet from edge to edge: no tiles,
no square pattern, no grid lines (the game draws its own grid on top), no flat details, evenly lit, no characters.
No colour of the guide must remain visible. """


def ext(path):
    for e in ('.webp', '.png'):
        if os.path.exists(os.path.join(ROOT, path + e)): return path + e
    return path + '.png'

out = []
w = out.append
w("""# Quatre vues : tous les prompts, prêts à copier

**Un bloc = une image à générer.** Pour chaque bloc : toucher les liens « Joindre » pour enregistrer les images,
les joindre **dans l'ordre**, puis copier le prompt (bouton de copie en haut à droite du bloc) et le coller tel quel :
il n'y a rien à modifier. M'envoyer ensuite l'image obtenue : je la découpe, je l'installe et je vérifie en jeu.

Le jeu prend chaque image dès qu'elle est installée : on peut avancer dans l'ordre qu'on veut, et s'arrêter n'importe
où. Ordre conseillé : **décors de priorité haute** (§ 1), puis **plateaux** (§ 2), arène par arène.

Réglages du générateur, pour tout : **la plus haute définition proposée** (2K ou 4K). Sinon, passer l'image obtenue
dans une IA d'agrandissement ×2 (bouton « Upscale » du générateur, ou un logiciel comme Upscayl) avant de me
l'envoyer. Le but : rester net jusqu'au zoom 200 %.

Si une image part de travers (mauvaise forme, mauvais angle), la refaire une fois ; si ça recommence, me l'envoyer
quand même : je sais en redresser beaucoup.
""")
w("## 1. Décors : nouveau style + 4 vues\n")
w("""Chaque planche redessine le décor dans le style et le rendu des héros et des plateaux (4 images à joindre : le
gabarit, le décor, un héros de la faction, le plateau de l'arène ; moins de petits détails, formes plus franches) et le montre
sous les angles qui manquent. Le gabarit vert pose le décor pile sur sa case, sous l'angle du plateau.
« Style seulement » : le décor se ressemble sous tous les angles, seule la vue de face est redessinée.
""")
order = {'haute': 0, 'moyenne': 1, 'style': 2, 'basse': 3}
n = 0
for a, img, size, kind, desc, prio in sorted(DECORS, key=lambda d: order[d[5]]):
    n += 1
    g = f'decor-{size}x{size}-vues.png'
    front = ext(f'src/assets/tiles/{a}/{img}')
    hero = f'src/assets/heroes/{a}/{HERO[a]}-se.png'
    label = {'asym': '4 vues', 'sym': '4 vues', 'face': 'style seulement'}[kind]
    w(f"### 1.{n} · {ARENA[a]} · {img} ({label}, priorité {prio})\n")
    board = ext(f'src/assets/tiles/{a}/plateau')
    w(f"Joindre : 1) [{g}](gabarits/{g}) · 2) [{img}](../{front}) · 3) [{HERO[a]}](../{hero}) · "
      f"4) [plateau](../{board})\n")
    w("```text\n" + decor_prompt(desc, kind, size) + "\n```\n")
w("""Pas de planche pour les décors ronds (rochers, buissons, coraux, glaçons…) : ils se ressemblent sous tous les
angles. Les décors posés à plat (rune et épave du Lac givré, pics des Terres de lave) attendent leur tour.
""")
w("## 2. Plateaux : vues 90, 180 et 270\n")
done = lambda a, name, v: any(os.path.exists(os.path.join(ROOT, f'src/assets/tiles/{a}/{name}-{v}{e}')) for e in ('.png', '.webp'))
left = [(a, name, v) for a, name, _, _ in PLATEAUX for v in (90, 180, 270) if not done(a, name, v)]
w(f"""Pour chaque plateau, trois images : la vue tournée d'un quart de tour à droite (90), la vue opposée (180), la vue
tournée d'un quart de tour à gauche (270). Joindre le **gabarit de la vue**, puis le **plateau actuel**.
**Il en reste {len(left)}** ; les vues déjà dans le jeu sont marquées ✅ et n'ont plus de prompt.

**Le sol reste vierge de décors.** Sur la grille jouable, seul le sol est peint, avec ses détails à plat (le givre et
les fissures de la glace, les veines de lave d'un sol volcanique, le sable, la mousse…). Tout ce qui se dresse
(colonnes, rochers, arbres, statues, caisses, ossements, roseaux…) est un décor généré à part en quatre vues (§ 1),
que l'on pose nous-mêmes sur une case, qui devient alors bloquante. Chaque prompt le rappelle (règle 3).
""")
n = 0
for a, name, gab, desc in PLATEAUX:
    ref = ext(f'src/assets/tiles/{a}/{name}')
    todo = [v for v in (90, 180, 270) if not done(a, name, v)]
    w(f"### {ARENA[a]} · {name}" + (' ✅' if not todo else f" (reste : {', '.join(map(str, todo))})") + "\n")
    for v in (90, 180, 270):
        n += 1
        if v not in todo:
            w(f"- ✅ 2.{n} · vue {v} : déjà faite\n")
            continue
        g = gab.format(v=v) + '.png'
        w(f"#### 2.{n} · {ARENA[a]} · {name}, vue {v}\n")
        w(f"Joindre : 1) [{g}](gabarits/{g}) · 2) [{name}](../{ref})\n")
        w("```text\n" + plateau_prompt(desc, v, a in EMPTY, GROUND.get(a, 'cracks, stains, worn patches'), long=(name == 'plateau-etage-1' and v != 180), landmark=(a != 'gnome')) + "\n```\n")
w("""## 3. Pour moi : installation

- Décor : `python3 scripts/vues-sheet.py --face <planche> <arène> <image>` (écrit `<image>-90/-180/-270.png` et
  remplace la vue de face, l'ancienne archivée dans `docs/archives/decors/`).
- Plateau : `python3 scripts/plateau-sheet.py --vue=<90|180|270> [--nom=<plateau-ete|plateau-bas|plateau-etage-2…>]
  [--x1] <image> <arène>` ; si le sol ne tombe pas pile sur la grille : `scripts/croix-coins.py` puis
  `scripts/croix-redresse.py`.
- Gabarits : `node scripts/plateau-gabarit.mjs <options> --vue=<angle> <arène>`, `node scripts/atelier-maquette.mjs
  <étage> <angle>`, `node scripts/decor-gabarit.mjs [--taille=2]`. Régénérer ce document :
  `python3 scripts/prompts-vues.py`.
- Le jeu : une image `<nom>-<angle>` est prise dès qu'elle existe ; un côté de décor manquant (90 ou 270) est le
  côté opposé en miroir ; sinon, l'image de face (et pour un plateau, le sol de face tourné).
""")
open(os.path.join(ROOT, 'docs', 'prompts-vues.md'), 'w').write('\n'.join(out))
print('décors', len(DECORS), 'plateaux', len(PLATEAUX) * 3)
