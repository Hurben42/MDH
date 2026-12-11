/**
 * Fiche d'une arène (bouton de la carte, en haut à gauche) : le lieu, en quelques mots, et ce qui la distingue,
 * lu sur la carte elle-même (portails, bannières, pics, saisons…) pour rester juste si la carte change.
 * Chaque particularité : { kind: 'bonus' | 'malus' | 'regle', glyph, title, text } ; les saisons à part (`seasons`).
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
  scribs: 'Le sommet d\'une montagne sacrée au-dessus des nuages : cinq pitons reliés par des ponts de cordes.',
  necro: 'Une nécropole close de grilles rouillées, où les morts tendent les mains vers les vivants qui s\'attardent sur les zones maudites.',
  hexapoda: 'Une ruche d\'ambre, ses cocons et ses obélisques brisés.',
};

export function arenaInfo(map, tdj = 0) {
  const rules = [];
  // Saisons (Clairière) : à part, affichées en ligne dans la fiche, la saison du tour en évidence.
  const current = map.seasons && tdj > 0 ? SEASONS[(tdj - 1) % SEASONS.length] : null;
  const seasons = map.seasons ? SEASONS.map((se) => ({ ...se, current: current?.id === se.id })) : null;
  if (map.gate) {
    rules.push({
      key: 'gate', kind: 'malus', glyph: '⚠', title: 'Pics qui remontent',
      text: 'Les pics du centre et des îles s\'abaissent un tour sur deux. Un héros qui se tient dessus quand ils remontent perd 2 PV et est repoussé (sur une île depuis le centre).',
    });
  }
  if (map.bison) {
    rules.push({
      key: 'bison', kind: 'malus', glyph: '🐃', iconKey: 'arenes/bison', title: 'Charge du Bison-Esprit',
      text: 'Dès le tour 2, au début de chaque tour, le bison esprit jaillit d\'une des quatre portes du toril (au hasard) et traverse l\'arène par le centre jusqu\'à la porte d\'en face. Chaque héros sur la bande des 2 cases du milieu perd 2 PV et a son mouvement divisé par 2 (arrondi au supérieur) jusqu\'à la fin du tour. C\'est un esprit : il traverse tout, rien n\'arrête la charge.',
    });
  }
  if (map.hands) {
    rules.push({
      key: 'hands', kind: 'malus', glyph: '✋', iconKey: 'arenes/mains', title: 'Étreinte des Trépassés',
      text: 'Quatre zones maudites de 3 × 3 cases sont marquées au sol : A et B d\'un côté, C et D de l\'autre. Dès le tour 2, au début de chaque tour, une zone de chaque côté s\'éveille au hasard : des mains de morts-vivants sortent de terre et immobilisent jusqu\'à la fin du tour les héros qui s\'y tiennent. La zone tremble et crépite le reste du tour.',
    });
  }
  if (map.iceStorm) {
    rules.push({
      key: 'storm', kind: 'malus', glyph: '❄', iconKey: 'arenes/tempete', title: 'Tempête des glaces',
      text: 'Dès le tour 2, au début de chaque tour, des pics de glace s\'abattent sur deux zones de 5 × 5 cases tirées au hasard (elles ne se chevauchent pas). Chaque héros qui s\'y tient perd 1 PV et 1 de mouvement jusqu\'à la fin du tour.',
    });
  }
  if (map.depths) {
    rules.push({
      key: 'vague', kind: 'bonus', glyph: '🌊', iconKey: 'arenes/vague', title: 'La Grande Vague',
      text: 'Le combat descend dans les profondeurs les tours pairs. À chaque descente (dès le tour 2), une vague part d\'un côté du plateau au hasard et le balaie jusqu\'au côté opposé : tous les héros regagnent 1 PV.',
    });
    rules.push({
      key: 'souffle', kind: 'bonus', glyph: '🌬', iconKey: 'arenes/souffle', title: 'Le Souffle des Marais',
      text: 'À chaque remontée à la surface (dès le tour 3), un souffle d\'air repart du côté où la vague a fini et traverse le plateau en sens inverse : +1 mouvement à tous les héros jusqu\'à la fin du tour.',
    });
    rules.push({
      key: 'murs', kind: 'regle', glyph: '▟', title: 'Barrières et colonnes',
      text: 'Quatre décors en L entourent le centre, la pointe tournée vers lui : barrières de bois pourri à la surface, colonnes d\'acropole dans les profondeurs. Ils bloquent le passage et la vue aux deux niveaux : on s\'abrite dans leur creux en arrivant des côtés.',
    });
  }
  if (map.lift) {
    rules.push({
      key: 'lift', kind: 'regle', glyph: '⇕', title: 'Monte-charge',
      text: 'Un étage par tour : 0, 1, 2, 3, puis on redescend. L\'arène grandit en montant (ailes, puis coins) et rétrécit en descendant : qui reste sur un palier qui s\'en va saute sur la plate-forme et perd 1 PV.',
    });
    rules.push({
      key: 'vents', kind: 'malus', glyph: '♨', title: 'Grilles à vapeur',
      text: 'À l\'étage 0, elles soufflent en fin de tour : −1 PV à qui s\'y tient.',
    });
  }
  if (map.portals?.length) {
    rules.push(map.portalCost
      ? {
        key: 'portals', kind: 'regle', glyph: '⟳', title: 'Portes',
        text: `Passer une porte coûte ${map.portalCost} PE. Une seule porte par héros et par tour, et chaque porte se ferme pour le reste du tour une fois franchie.`,
      }
      : {
        key: 'portals', kind: 'regle', glyph: '⟳', title: 'Portails',
        text: `Un portail mène à son jumeau, pour ${PORTAL_COST} PE. À la sortie, le héros est immobilisé jusqu'à la fin du tour ; 1D6 : sur 1 ou 2, il est aussi désorienté (aveuglé jusqu'à la fin du tour). Les résistances (mage, tireur : 4+) et insensibilités jouent.`,
      });
  }
  if (map.bases?.length) {
    rules.push({
      key: 'bases', kind: 'regle', glyph: '⚑', title: 'Capture de bannière',
      text: `Ramassez la bannière adverse (gratuit sur sa base, ${PICKUP_COST} PE au sol ; renvoyer la vôtre tombée au sol coûte de 1 à ${RETURN_COST} PE selon son éloignement de votre base : 2 cases ou moins 1 PE, 3-4 cases 2 PE, 5-8 cases 3 PE, au-delà ${RETURN_COST} PE) et plantez-la d'un clic sur votre base (${PLANT_COST} PE) : toute votre équipe gagne +1 dé sur sa meilleure stat d'attaque (ATT ou TIR, ATT en cas d'égalité), +1 DEF, +1 SORT et +${BANNER_BONUS.PV} PV jusqu'à la fin de la partie. Le porteur ne court pas, ne fait que ${BANNER_MAX_MOVE} cases au plus, ne peut pas être immobilisé, et lâche la bannière sous la moitié de ses PV. Une bannière dressée sur sa base bloque la case.`,
    });
  }
  if (map.orbCells?.length) {
    rules.push({
      key: 'orbs', kind: 'regle', glyph: '◆', title: 'Orbes',
      text: `${map.orbCells.length} case${map.orbCells.length > 1 ? 's' : ''} à orbes : des orbes peuvent y apparaître au début de chaque tour.`,
    });
  }
  if (map.obstacles.some((o) => o.low && !o.void)) {
    rules.push({ key: 'low', lowKinds: [...new Set(map.obstacles.filter((o) => o.low && !o.void).map((o) => o.kind))], kind: 'regle', glyph: '◌', title: 'Décors bas', text: 'Certains décors (buissons, tas d\'os, souches…) bloquent le passage, mais on voit et on tire par-dessus.' });
  }
  return { nom: map.nom, faction: map.faction, size: `${map.width} × ${map.height}`, place: PLACES[map.id] ?? '', rules, seasons };
}
