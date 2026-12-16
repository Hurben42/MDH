/**
 * Fiche d'une arène (bouton de la carte, en haut à gauche) : le lieu, en quelques mots, et ce qui la distingue,
 * lu sur la carte elle-même (portails, bannières, pics, saisons…) pour rester juste si la carte change.
 * Chaque particularité : { kind: 'bonus' | 'malus' | 'regle', glyph, title, text, points? } : `text`, une phrase qui
 * dit ce qui se passe ; `points`, les chiffres qui comptent, en puces courtes (le détail est dans le Livre des règles).
 * Les saisons à part (`seasons`).
 */
import { SEASONS } from '../engine/core.js';
import { BANNER_MAX_MOVE, BANNER_BONUS, PICKUP_COST, PLANT_COST, PORTAL_COST, RETURN_COST } from '../engine/game.js';

/** Le lieu de chaque arène, en une ou deux phrases. */
const PLACES = {
  nain: 'Au cœur de la montagne, une galerie de mithril gardée par un colosse de pierre et ses statues.',
  kawap: 'Une arène ronde au cœur des plaines, ses murs peints de bisons, de chevaux et d\'aigles, où l\'esprit du bison sacré charge à chaque tour.',
  devian: 'Un lac pris par les glaces, où l\'épave d\'un drakkar dort au milieu des pierres runiques.',
  elfe: 'Une clairière sacrée bordée de forêt et de colonnes anciennes, où les saisons passent au rythme des combats.',
  gnome: 'Le monte-charge d\'une tour de fer riveté : quatre étages, et l\'arène grandit en montant.',
  drakko: 'Cinq plateformes de fer au-dessus d\'un océan de lave, reliées par des passerelles et des portes forgées.',
  nalga: 'Un marécage à deux niveaux : une île de vase à la surface, une cité engloutie dans les profondeurs, où le combat plonge un tour sur deux.',
  scribs: 'Un sanctuaire de grès flottant au-dessus des nuages, où les chamanes lisent l\'avenir dans le vol d\'un esprit d\'aigle.',
  necro: 'Une nécropole close de grilles rouillées, où les morts tendent les mains vers les vivants qui s\'attardent sur les zones maudites.',
  hexapoda: 'Une ruche d\'ambre, ses cocons et ses obélisques brisés.',
  zamba: 'Une savane d\'herbes hautes sous un acacia géant, que traverse au galop un troupeau de zébus.',
  kosmo: 'Une verrière suspendue dans la nuit, pavée de constellations, où les météorites tombent du ciel.',
};

/**
 * `full` (page « Arènes ») : ajoute les décors hauts. Les éléments qu'on retrouve d'un plateau à l'autre (décors,
 * orbes, bannières, portails) portent `group: 'plateau'` ; le reste est propre à l'arène.
 */
export function arenaInfo(map, tdj = 0, { full = false } = {}) {
  const rules = [];
  // Saisons (Clairière) : à part, affichées en ligne dans la fiche, la saison du tour en évidence.
  const current = map.seasons && tdj > 0 ? SEASONS[(tdj - 1) % SEASONS.length] : null;
  const seasons = map.seasons ? SEASONS.map((se) => ({ ...se, current: current?.id === se.id })) : null;
  if (map.gate) {
    rules.push({
      key: 'gate', kind: 'malus', glyph: '⚠', title: 'Pics qui remontent',
      text: 'Les pics du centre et des îles s\'abaissent un tour sur deux.',
      points: ['Debout dessus quand ils remontent : −2 PV', 'Le héros est repoussé (sur une île depuis le centre)'],
    });
  }
  if (map.augure) {
    rules.push({
      key: 'augure', kind: 'regle', glyph: '◈', title: 'Rouleau des augures',
      text: 'Un tir à la corde : l\'augure plane sur la voie, du camp bleu au camp rouge. L\'augure s\'éveille au tour 2 et annonce un présage ; au début du tour suivant (dès le 3), il frappe le camp de son côté, avec la force de son cran (1 à 3), puis l\'augure revient au centre.',
      points: ['Neuf pylônes : les 4 pierres levées, les 4 mâts à l\'aigle et l\'œuf du Grand nid', 'Héros juste à côté : cliquez le pylône pour pousser gratuitement l\'augure d\'un cran vers le camp de son choix', 'Chaque pylône sert une fois par tour : il s\'éteint et garde la marque du camp qui l\'a activé', 'Bonus : Ibis blanc (soin), Aigle royal (+MOUV)', 'Malus : Serpent d\'encre (−PV), Vautours (−PE)'],
    });
  }
  if (map.migration) {
    rules.push({
      key: 'migration', kind: 'malus', glyph: '', title: 'La grande migration',
      text: 'Dès le tour 2, un troupeau de zébus traverse la savane au galop, du camp bleu vers le camp rouge, sur une bande de 4 rangées tirée au hasard.',
      points: ['Dans la bande : −1 PV', '−2 MOUV jusqu\'à la fin du tour', 'La bande change à chaque tour, sans prévenir', 'Les décors ne protègent pas'],
    });
  }
  if (map.bison) {
    rules.push({
      key: 'bison', kind: 'malus', glyph: '🐃', iconKey: 'arenes/bison', title: 'Charge du Bison-Esprit',
      text: 'Dès le tour 2, le bison esprit traverse l\'arène par le centre, d\'une porte du toril à celle d\'en face.',
      points: ['Sur les 2 cases du milieu : −2 PV', 'Mouvement divisé par 2 jusqu\'à la fin du tour', 'Rien n\'arrête la charge'],
    });
  }
  if (map.hive) {
    // Deux événements, un seul par tour : chacun sa carte. Le film (hexapoda-hive) est celui de l'Éclosion.
    rules.push({
      key: 'miel', kind: 'malus', glyph: '🍯', tile: 'coulee-de-miel', title: 'Coulée de miel',
      text: 'Dès le tour 2, l\'un des deux éveils de la ruche, au hasard à chaque tour : deux nappes de miel de 3 × 3 se répandent sur le plateau.',
      points: ['Dans une nappe : immobilisé jusqu\'à la fin du tour', 'Son camp perd 1 PE par héros pris'],
    });
    rules.push({
      key: 'eclosion', clip: 'hive', kind: 'malus', glyph: '✺', tile: 'eclosion', title: 'Éclosion',
      text: 'L\'autre éveil de la ruche : un des deux cocons libère une nuée de lucioles d\'ambre, qui éclate dans son angle du plateau.',
      points: ['Zone de 5 × 5 dans l\'angle du cocon', 'Dans la zone : −2 PV et Poison'],
    });
  }
  if (map.hands) {
    rules.push({
      key: 'hands', kind: 'malus', glyph: '✋', iconKey: 'arenes/mains', title: 'Étreinte des Trépassés',
      text: 'Quatre zones maudites de 3 × 3 : dès le tour 2, une zone de chaque côté s\'éveille au hasard.',
      points: ['Les héros qui s\'y tiennent sont immobilisés jusqu\'à la fin du tour'],
    });
  }
  if (map.iceStorm) {
    rules.push({
      key: 'storm', kind: 'malus', glyph: '❄', iconKey: 'arenes/tempete', title: 'Tempête des glaces',
      text: 'Dès le tour 2, des pics de glace s\'abattent sur deux zones de 5 × 5 tirées au hasard.',
      points: ['Dans une zone : −1 PV et −1 MOUV jusqu\'à la fin du tour'],
    });
  }
  if (map.crates) {
    rules.push({
      key: 'crates', kind: 'bonus', glyph: '📦', iconKey: 'hangar/chaine', title: 'Chaîne de montage',
      text: 'Aux tours 2, 5, 8 et 11, trois caisses de matériel tombent : une près de chaque camp, une au centre. Les trappes visées clignotent un tour avant.',
      points: ['Ouvrir une caisse au contact : 1 PE, un objet à usage unique (bonus, arme ou zone), gratuit à jouer', 'Sous une caisse qui tombe : −1 PV · les caisses oubliées sont reprises à la livraison suivante'],
    });
  }
  if (map.meteors) {
    rules.push({
      key: 'meteors', kind: 'malus', glyph: '☄', title: 'Pluie de météorites',
      text: 'Dès le tour 2, trois météorites frappent chacune une zone de 3 × 3 tirée au hasard.',
      points: ['Sous une météorite : −1 PV et Aveuglement (les Kosmo ne sont jamais aveuglés)', 'Protection étoilée : si l\'une d\'elles frappe une étoile, les Kosmo ne subissent rien ce tour'],
    });
  }
  if (map.depths) {
    rules.push({
      key: 'vague', kind: 'bonus', glyph: '🌊', iconKey: 'arenes/vague', title: 'La Grande Vague',
      text: 'Le combat plonge dans les profondeurs les tours pairs : une vague balaie le plateau.',
      points: ['Tous les héros : +1 PV'],
    });
    rules.push({
      key: 'souffle', kind: 'bonus', glyph: '🌬', iconKey: 'arenes/souffle', title: 'Le Souffle des Marais',
      text: 'À chaque remontée (dès le tour 3), un souffle d\'air traverse le plateau.',
      points: ['Tous les héros : +1 MOUV jusqu\'à la fin du tour'],
    });
    rules.push({
      key: 'murs', group: 'plateau', kind: 'regle', glyph: '▟', title: 'Barrières et colonnes',
      text: 'Quatre décors en L entourent le centre, aux deux niveaux.',
      points: ['Ils bloquent le passage et la vue', 'On s\'abrite dans leur creux'],
    });
  }
  if (map.lift) {
    rules.push({
      key: 'lift', kind: 'regle', glyph: '⇕', title: 'Monte-charge',
      text: 'Un étage par tour : 0, 1, 2, 3, puis on redescend. L\'arène grandit en montant.',
      points: ['Resté sur un palier qui s\'en va : −1 PV'],
    });
    rules.push({
      key: 'vents', kind: 'malus', glyph: '♨', title: 'Grilles à vapeur',
      text: 'À l\'étage 0, elles soufflent en fin de tour.',
      points: ['Debout dessus : −1 PV'],
    });
  }
  if (map.portals?.length) {
    rules.push(map.portalCost
      ? {
        key: 'portals', group: 'plateau', kind: 'regle', glyph: '⟳', title: 'Portes',
        text: `Passer une porte coûte ${map.portalCost} PE.`,
        points: ['Une seule porte par héros et par tour', 'Une porte franchie se ferme jusqu\'à la fin du tour'],
      }
      : {
        key: 'portals', group: 'plateau', kind: 'regle', glyph: '⟳', title: 'Portails',
        text: `Un portail mène à son jumeau, pour ${PORTAL_COST} PE.`,
        points: ['À la sortie : immobilisé jusqu\'à la fin du tour', '1D6 sur 1 ou 2 : aussi aveuglé', 'Mages et tireurs résistent sur 4+'],
      });
  }
  if (map.bases?.length) {
    rules.push({
      key: 'bases', group: 'plateau', kind: 'regle', glyph: '⚑', title: 'Capture de bannière',
      text: `Volez la bannière adverse et plantez-la sur votre base (${PLANT_COST} PE).`,
      points: [
        `Toute l'équipe : +1 dé d'attaque, +1 DEF, +1 SORT, +${BANNER_BONUS.PV} PV`,
        `Porteur : ${BANNER_MAX_MOVE} cases au plus, lâche la bannière sous la moitié de ses PV`,
        `Ramasser : gratuit sur sa base, ${PICKUP_COST} PE au sol ; renvoyer la vôtre : 1 à ${RETURN_COST} PE`,
      ],
    });
  }
  if (map.orbCells?.length) {
    rules.push({
      key: 'orbs', group: 'plateau', kind: 'regle', glyph: '◆', title: 'Orbes',
      text: `${map.orbCells.length} case${map.orbCells.length > 1 ? 's' : ''} à orbes : des orbes peuvent y apparaître au début de chaque tour.`,
    });
  }
  if (map.obstacles.some((o) => o.low && !o.void)) {
    rules.push({ key: 'low', group: 'plateau', lowKinds: [...new Set(map.obstacles.filter((o) => o.low && !o.void).map((o) => o.kind))], kind: 'regle', glyph: '◌', title: 'Décors bas', text: 'Certains décors (buissons, tas d\'os, souches…) bloquent le passage, mais on voit et on tire par-dessus.' });
  }
  const highKinds = [...new Set(map.obstacles.filter((o) => !o.low && !o.void && !o.pit && o.kind).map((o) => o.kind))];
  if (full && highKinds.length) {
    rules.push({ key: 'high', group: 'plateau', highKinds, kind: 'regle', glyph: '▲', title: 'Décors hauts', text: 'Les grands décors bloquent le passage et la vue.', points: ['On ne les traverse pas', 'On ne tire pas à travers : ils servent d\'abri'] });
  }
  return { nom: map.nom, faction: map.faction, size: `${map.width} × ${map.height}`, place: PLACES[map.id] ?? '', rules, seasons };
}
