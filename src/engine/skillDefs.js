/**
 * Traduction des compétences des cartes (HerosData.json) en effets jouables.
 * Clé : "Héros|Compétence". Chaque entrée a une `note` qui explique l'interprétation
 * retenue quand la carte est ambiguë — à relire et corriger au besoin.
 *
 * Champs :
 *  target   'self' | 'enemy' | 'ally' (autre allié) | 'allyOrSelf' | 'cell' | 'freeCell'
 *  range    nombre de cases, ou 'DIST' | 'CAC' | 'MOUV' (stat effective du lanceur)
 *  los      ligne de vue requise (défaut : oui, sauf portée CàC et 'self')
 *  area     { shape: 'radius', r (nombre | 'CAC'), at: 'self' } — autour du lanceur
 *           { shape: 'square', size, precision: true } — zone visée (jet de précision)
 *           { shape: 'line', length } — ligne depuis le lanceur vers la case visée
 *           affects : 'enemies' | 'allies' | 'all' (tous sauf le lanceur)
 *  effects  appliqués à la cible ou à chaque héros de la zone
 *  self     appliqués au lanceur
 *  leap     'toTarget' : le lanceur bondit à côté de la cible ; 'cell' : sur la case visée
 *  moveTarget  la cible est déplacée sur une case choisie (≤ n, ou 'MOUV' du lanceur)
 *  teleport le bond est une téléportation (affichage)
 *  sprits   nombre de Sprits à poser (Alfred) : l'action porte `sprits: [{ x, y, kind: 'feu' | 'air' }]`
 *  trap     la zone devient un piège déclenché par le premier ennemi qui y entre
 *  passive  identifiant de passive gérée par le moteur
 *  activePassive  passive à déclencher soi-même (gratuite, 1 fois par tour)
 *  variants choix proposés au joueur
 *  manual   effet trop flou pour être automatisé (affiché seulement)
 *
 * Effets : dmg (PV directs), heal, arm, cond (+ turns), mod {stat, v, scope}, pe, cleanse,
 *          next (prochaine attaque), push, pull (au contact), pullBy (n cases vers le lanceur), engage,
 *          strike { kind, dice, extraDice, critMin, critBonus, ignoreArmor, healOnKill }, invisible, bonusMove, flee.
 */

const M = (stat, v, scope) => ({ mod: { stat, v, scope } });
const MOUV = (v) => M('MOUV', v);

export const SKILL_DEFS = {
  // ---------------------------------------------------------------- Scribs
  'Sukel|Gribouillage': { passive: 'gribouillage', note: '+1 DMG à chaque ennemi touché par ses sorts de dégâts, si un allié est dans sa portée DIST.' },
  'Sukel|Pluie contagieuse': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'all' },
    effects: [MOUV(-2), { cond: 'Poison' }],
    note: '« Tous les héros » autour de vous : alliés compris.',
  },
  'Sukel|Piqure': { passive: 'piqure', note: 'Choix automatique : Aveuglement si l\'attaquant tirait à distance, sinon Immobilisation. 1 fois par tour.' },
  'Sukel|Chemin de croix': { target: 'self', self: [M('MOUV', 'BASE'), M('SORT', 1)], note: 'MOUV doublé (+MOUV de base) et +1D SORT jusqu\'à la fin du tour.' },
  'Sukel|Tempête de l\'ombre': { target: 'enemy', range: 'DIST', effects: [{ dmg: 3 }, { cond: 'Aveuglement' }] },

  'Kujom|Oeil du faucon': { target: 'self', self: [M('TIR', 2)], note: '+2 dés de tir.' },
  'Kujom|Griffes acérées': { target: 'self', self: [M('DIST', 2), M('DMG_ONCE', 2, 'ranged')] },
  'Kujom|Bec et ongle': { passive: 'becEtOngle', note: 'Quand un ennemi termine un déplacement à 2 cases ou moins : 2D ATT sans jet de défense. 1 fois par tour.' },
  'Kujom|Migration': { target: 'self', self: [MOUV(2)] },
  'Kujom|Vol plané': { target: 'enemy', range: 'DIST', effects: [{ dmg: 3 }, MOUV(-3)] },

  'Koav|Vélocité': { target: 'self', self: [M('DEF', 1), M('ATT', 1)] },
  'Koav|Regard sournoi': { passive: 'regardSournois', note: 'Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ recule automatiquement de 2 cases. 1 fois par tour.' },
  'Koav|Eclaboussure': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Epuisement' }, { cond: 'Immobilisation' }] },
  'Koav|Mauvais présage': { target: 'self', self: [MOUV(2)] },
  'Koav|Nid de vipères': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, precision: true, affects: 'enemies' },
    effects: [{ dmg: 2 }, { cond: 'Poison' }], note: 'Taille non précisée : zone 2×2 visée.',
  },

  // ---------------------------------------------------------------- Nalga
  'Aata|Souffre douleur': { target: 'enemy', range: 'CAC', effects: [{ dmg: 2 }, { cond: 'Immobilisation' }] },
  'Aata|Regain victorieux': { passive: 'regainVictorieux', note: '+1 PV quand vous faites un critique. 1 fois par tour.' },
  'Aata|Saccageur': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'all' },
    effects: [{ dmg: 2 }], note: '« L\'intégralité des héros » à 2 cases : alliés compris.',
  },
  'Aata|Hurlements anciens': { target: 'self', self: [{ arm: 1 }, M('CAC', 1)] },
  'Aata|Tranchoir courroucé': {
    activePassive: true, target: 'enemy', range: 'CAC',
    variants: [
      { label: '3D ATT gratuits', effects: [{ strike: { dice: 3, kind: 'melee' } }] },
      { label: '-2 MOUV et -1 PV', effects: [MOUV(-2), { dmg: 1 }] },
      { label: '+2D ATT (prochaine attaque)', effects: [], self: [{ next: { att: 2 } }] },
    ],
    note: 'Passive à déclencher soi-même sur un ennemi au CàC, 1 fois par tour, gratuite.',
  },

  'Hunapo|Saut brutal': {
    target: 'freeCell', range: 3, los: false, leap: 'cell',
    area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Immobilisation' }],
    note: 'Bond (ignore les obstacles) ; les ennemis adjacents à l\'arrivée sont immobilisés.',
  },
  'Hunapo|Rage': { target: 'self', self: [MOUV(2)] },
  'Hunapo|Regain victorieux': { passive: 'regainVictorieux' },
  'Hunapo|Bain de sang': {
    target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' },
    effects: [{ dmg: 2 }, MOUV(-2), { cond: 'Saignement' }],
    self: [{ cond: 'Immobilisation' }, M('DEF', -1)],
  },

  'Marama|Tapi dans l\'ombre': { target: 'self', self: [{ invisible: true }, MOUV(2)], note: 'Invisible : ne peut pas être ciblée jusqu\'à sa prochaine activation ou jusqu\'à ce qu\'elle attaque.' },
  'Marama|Regain victorieux': { passive: 'regainVictorieux' },
  'Marama|Poudre d\'escampette': { target: 'self', self: [{ flee: true }], note: 'Fuite de 1D3 cases ; 1D4 : 1 = loin de l\'ennemi le plus proche, 2 = vers lui, 3 = gauche, 4 = droite.' },
  'Marama|Griffes acérées': { target: 'self', self: [M('DMG_ONCE', 2, 'melee')] },
  'Marama|Sombre vengence': { passive: 'sombreVengeance', manual: true, note: 'Effet non décrit sur la carte : non automatisé.' },

  // ---------------------------------------------------------------- Nains
  'Faria|Riposte rageuse': { passive: 'riposteRageuse', note: 'Un ennemi qui finit son déplacement dans votre allonge subit 2D ATT. 1 fois par tour.' },
  'Faria|Traquenard': {
    target: 'cell', range: 'DIST', trap: true, area: { shape: 'square', size: 3, affects: 'enemies' },
    effects: [MOUV(-3), { cond: 'Poison' }], note: 'Piège 3×3 posé à portée ; se déclenche sur le premier ennemi qui y entre.',
  },
  'Faria|Hébétement': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Epuisement' }] },
  'Faria|Camouflage': { target: 'self', self: [MOUV(2), M('DMG_ONCE', 1), { invisible: true }] },
  'Faria|Salve ravageuse': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Saignement' }], self: [{ next: { att: 2 } }, M('DIST', 2)] },

  'Baldur|Tir frénétique': { target: 'self', self: [M('DMG_ONCE', 1, 'ranged')] },
  'Baldur|Visée ajustée': { passive: 'viseeAjustee', note: 'Relance automatique d\'1 dé d\'ATT raté à distance.' },
  'Baldur|Brume': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Aveuglement' }] },
  'Baldur|Combustion': { target: 'self', self: [M('DMG_EACH', 1, 'ranged')] },
  'Baldur|Pétarade': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, precision: true, affects: 'all' },
    effects: [{ dmg: 2 }, { cond: 'Brûlure' }], note: 'Zone 2×2 visée ; touche tout le monde (règle des AOE).',
  },

  'Thorak|Allonge': { target: 'self', self: [M('CAC', 1)] },
  'Thorak|Cri barbare': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ push: 3 }] },
  'Thorak|Double tranchant': { target: 'enemy', range: 'CAC', effects: [{ cond: 'Saignement' }] },
  'Thorak|Frisson': { target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'allies' }, effects: [M('ATT', 1)], note: 'Thorak n\'a pas de DIST : « à portée » = 3 cases.' },

  // ---------------------------------------------------------------- Kawap
  'Gramdah|Vent violent': { target: 'self', self: [MOUV(2)] },
  'Gramdah|À bout de souffle': { target: 'enemy', range: 'DIST', effects: [MOUV(-3), { pe: -1 }] },
  'Gramdah|Illumination': { target: 'enemy', range: 5, effects: [{ cond: 'Aveuglement' }] },
  'Gramdah|Purificateur': { target: 'ally', range: 'DIST', effects: [{ cleanse: 'all' }], self: [{ heal: 1 }], note: 'Le +1 PV va au lanceur (cf. factions.json).' },
  'Gramdah|Colère des dieux': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, precision: true, affects: 'all' },
    effects: [{ dmg: 3 }, { cond: 'Brûlure' }],
  },

  'Kaliana|Rayon brûlant': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }] },
  'Kaliana|Totem ancestral': { passive: 'totemAncestral', note: 'Après une attaque au CàC subie : se désengage et recule automatiquement (≤ 4). 1 fois par tour.' },
  'Kaliana|Afflux de mana': { passive: 'affluxMana', note: '+2 DMG à chaque ennemi touché par ses sorts de dégâts.' },

  'Bawal|insaisissable': { passive: 'insaisissable', note: '1D6 à chaque attaque subie (1 fois par tour) : sur 4+, l\'attaque est annulée.' },
  'Bawal|Chef de meute': { target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'enemies' }, effects: [{ push: 2 }], note: 'Rayon non précisé : ennemis à 3 cases ou moins.' },
  'Bawal|Charge électrique': { target: 'self', self: [M('DMG_ONCE', 1)] },
  'Bawal|Court-jus': {
    target: 'enemy', range: 5, los: false, leap: 'toTarget',
    effects: [{ dmg: 1 }, { cond: 'Epuisement' }], self: [{ next: { att: 1 } }],
    note: 'Charge : bondit à côté de la cible (≤ 5).',
  },

  // ---------------------------------------------------------------- Gnomes
  'Muryn|Défense renforcée': { passive: 'defenseRenforcee', note: 'L\'attaquant relance automatiquement un de ses dés réussis.' },
  'Muryn|Déluge': { target: 'self', self: [{ next: { dmgOnce: 2, conds: ['Saignement'] } }], note: 'S\'applique à la prochaine attaque.' },
  'Muryn|Assaut': { target: 'self', self: [MOUV(1), M('DMG_ONCE', 1, 'melee')] },
  'Muryn|Détermination sanglante': { target: 'self', self: [M('DMG_EACH', 2, 'ranged')] },
  'Muryn|Pluie explosive': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, precision: true, affects: 'all' },
    effects: [{ dmg: 3 }, { cond: 'Brûlure' }],
  },

  'Berim|Grappin': { target: 'enemy', range: 3, effects: [{ pull: true }, { dmg: 1 }] },
  'Berim|Rage au ventre': { passive: 'rageAuVentre', note: '+1 DMG par critique.' },
  'Berim|Coup de tête': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Saignement' }] },
  'Berim|Jeu de jambe': { target: 'self', self: [M('DEF', 1)] },
  'Berim|Tremblements': { target: 'enemy', range: 3, effects: [{ dmg: 2 }, MOUV(-2), { cond: 'Immobilisation' }], self: [M('DEF', 1)] },

  'Duna|Double lame': { target: 'self', self: [{ mod: { stat: 'REROLL', v: 2 }, until: 'activation' }] },
  'Duna|Casse genoux': { target: 'enemy', range: 'MOUV', los: false, leap: 'toTarget', effects: [{ dmg: 1 }, MOUV(-4)], note: 'Charge à portée de MOUV.' },
  'Duna|Droit dans les yeux': { target: 'enemy', range: 3, effects: [{ cond: 'Immobilisation' }], note: 'Duna n\'a pas de DIST : portée 3 avec ligne de vue.' },

  // ---------------------------------------------------------------- Elfes
  'Malfuri|Don de mère nature': { passive: 'donMereNature', note: '+1 PV à la fin de chacune de ses activations.' },
  'Malfuri|Métamorphose': {
    target: 'self', self: [{ heal: 2 }, M('ATT', 2), M('DMG_EACH', 1)],
    note: 'Forme d\'ours : +2 PV, puis jusqu\'à la fin du tour +2 dés d\'ATT et +1 DEG sur chaque dé réussi (toutes ses attaques).',
  },
  'Malfuri|Enraciner': { target: 'enemy', range: 'MOUV', effects: [{ cond: 'Immobilisation' }] },
  'Malfuri|Griffure infectée': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Saignement' }] },
  'Malfuri|Rugissement': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, MOUV(-2)] },

  'Nerdaël|Eau de source': { target: 'allyOrSelf', range: 3, effects: [{ cleanse: 'all' }] },
  'Nerdaël|Rapidité féline': { target: 'ally', range: 'DIST', effects: [MOUV(2)], self: [MOUV(2)] },
  'Nerdaël|Aura naturelle': { passive: 'auraNaturelle', note: 'Les alliés dans sa portée DIST gagnent +1 DMG (une fois) par attaque.' },
  'Nerdaël|Reflet lunaire': { target: 'self', self: [M('SORT', 1)], note: '+1 dé pour le soin de ce tour.' },
  'Nerdaël|Sommeil réparateur': { target: 'ally', range: 'DIST', effects: [{ heal: 1 }, { cond: 'Immobilisation' }] },

  'Galmir|Flèche mortelle': { target: 'self', self: [{ next: { dmgOnce: 1, conds: ['Poison'] } }] },
  'Galmir|Paralysie': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, precision: true, affects: 'enemies' },
    effects: [{ pe: -1 }, { cond: 'Immobilisation' }],
  },
  'Galmir|Marcheur avisé': { target: 'self', self: [MOUV(2)] },
  'Galmir|Visée chirurgicale': { target: 'enemy', range: 'DIST', effects: [{ dmg: 2 }, { cond: 'Saignement' }] },
  'Galmir|Tir multiple': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, precision: true, affects: 'all' },
    effects: [{ dmg: 2 }], self: [{ bonusMove: 2 }], note: 'Après le tir, un déplacement gratuit de 2 cases est disponible.',
  },

  // ---------------------------------------------------------------- Drakko
  'Trakna|Piège de feu': {
    target: 'cell', range: 'DIST', trap: true, area: { shape: 'square', size: 2, affects: 'enemies' },
    effects: [{ dmg: 1 }, { cond: 'Brûlure' }],
  },
  'Trakna|Aura protectrice': { passive: 'auraProtectrice', note: 'Les critiques adverses comptent comme de simples touches.' },
  'Trakna|Oeil du dragon': { passive: 'oeilDuDragon', note: 'Après un critique à distance : +1 DMG à la prochaine attaque. 1 fois par tour.' },
  'Trakna|Souffle aveuglant': {
    target: 'cell', range: 3, area: { shape: 'line', length: 3, affects: 'all' },
    effects: [{ dmg: 2 }, { cond: 'Aveuglement' }], note: 'Ligne de 3 cases dans la direction visée, alliés compris.',
  },
  'Trakna|Feu de joie': { target: 'self', self: [{ cond: 'Brûlure' }, { cond: 'Immobilisation' }], area: { shape: 'radius', r: 99, at: 'self', affects: 'allies' }, effects: [M('ATT', 3)] },

  'Jikh|Enflammade': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Brûlure' }] },
  'Jikh|Aura protectrice': { passive: 'auraProtectrice' },
  'Jikh|Bombardement': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, precision: true, affects: 'all' },
    effects: [{ cond: 'Brûlure' }, { cond: 'Immobilisation' }, { dmg: 1 }],
  },
  'Jikh|Fuite': { passive: 'fuite', note: 'Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ fuit automatiquement de 3 cases. 1 fois par tour.' },
  'Jikh|Cri intimidant': { target: 'self', area: { shape: 'radius', r: 4, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Immobilisation' }], self: [M('DMG_ONCE', 1)] },

  'Brakkar|Piège de feu': {
    target: 'cell', range: 'DIST', trap: true, area: { shape: 'square', size: 2, affects: 'enemies' },
    effects: [{ dmg: 1 }, { cond: 'Brûlure' }],
  },
  'Brakkar|Aura protectrice': { passive: 'auraProtectrice' },
  'Brakkar|Couverture émaillée': { passive: 'couvertureEmaillee', note: 'Ignore l\'armure au CàC.' },
  'Brakkar|Enfumage': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Aveuglement' }, { cond: 'Immobilisation' }] },
  'Brakkar|Regain': { target: 'allyOrSelf', range: 5, effects: [{ heal: 1 }, { cleanse: 'all' }] },

  // ---------------------------------------------------------------- Dévian
  'Hönur|Brise glaciale': { passive: 'briseGlaciale', note: 'Après son déplacement, les ennemis adjacents prennent -4 MOUV. 1 fois par tour.' },
  'Hönur|Porte étendard': { target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'allies' }, effects: [M('ATT', 1)] },
  'Hönur|Chaud devant': { target: 'self', self: [MOUV(2)] },
  'Hönur|Hurlement barbare': { target: 'self', self: [M('DMG_ONCE', 2)] },
  'Hönur|Donnant donnant': {
    target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraFromTarget: true } }, { dmg: 2 }, { cond: 'Immobilisation' }],
    note: 'Attaque avec ATT + ATT de la cible, puis -2 PV et Immobilisation.',
  },

  'Virgil|Balafre': { target: 'self', self: [{ dmg: 2 }, { next: { dmgOnce: 3, conds: ['Saignement'] } }], note: 'Prochaine attaque : +3 DMG et Saignement.' },
  'Virgil|Perse muraille': { passive: 'perseMuraille', note: 'Au CàC après s\'être déplacé : un dé de défense adverse est ignoré.' },
  'Virgil|Mutilation': { target: 'self', self: [{ dmg: 1 }, { next: { dmgOnce: 2 } }] },
  'Virgil|Paix intérieure': { target: 'self', self: [M('ATT', 1), M('DMG_ONCE', 1), { cond: 'Immobilisation' }], note: 'L\'immobilisation s\'applique à Virgil.' },
  'Virgil|Bond dévastateur': {
    target: 'enemy', range: 4, los: false, leap: 'toTarget',
    area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, MOUV(-4)],
  },

  'Frigg|Mauvais présage': { target: 'enemy', range: 'DIST', moveTarget: 4, effects: [{ cond: 'Epuisement' }] },
  'Frigg|Purgatoire': { target: 'allyOrSelf', range: 'DIST', moveTarget: 2, effects: [{ cleanse: 2 }] },
  'Frigg|Dormez!': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Immobilisation' }, { cond: 'Epuisement' }] },
  'Frigg|Chant envoutant': { target: 'enemy', range: 'DIST', moveTarget: 'MOUV', effects: [], note: 'Vous déplacez la cible (jusqu\'à votre MOUV).' },

  // ---------------------------------------------------------------- Nécro
  'Alfred|Pas spectral': { passive: 'pasSpectral', note: 'Se téléporte (jusqu\'à MOUV cases, distance de déplacement) au lieu de marcher : ignore obstacles, héros, engagement et pièges.' },
  'Alfred|Sprit errant': {
    target: 'freeCell', range: 1, los: false, sprits: 1,
    note: '1 Sprit (feu ou air) sur une case libre du carré 3×3 autour d\'Alfred, sans ligne de vue ; explosion 3×3 : feu -1 PV aux ennemis, air +1 PV aux alliés.',
  },
  'Alfred|Téléportation majeure': {
    target: 'freeCell', range: 99, los: false, leap: 'cell', teleport: true,
    self: [{ dmg: 1 }, { cond: 'Immobilisation', turns: 2 }],
    note: 'N\'importe quelle case libre ; -1 PV et Immobilisation jusqu\'à la fin du tour de jeu suivant.',
  },
  'Alfred|Marionnette': { target: 'enemy', range: 'DIST', moveTarget: 3, effects: [], note: 'Déplace la cible de 3 cases au choix (effet magique).' },
  'Alfred|Pluie nécrotique': {
    target: 'freeCell', range: 2, los: false, sprits: 3,
    note: '3 Sprits sur 3 cases libres différentes du carré 5×5 autour d\'Alfred ; ils explosent ensemble (3×3 chacun, les zones se cumulent).',
  },

  'Herni|Grognement': { passive: 'grognement', note: 'Après sa première attaque au CàC du tour : +1D DEF jusqu\'à la fin du tour de jeu.' },
  'Herni|Croc de chaîne': { target: 'enemy', range: 4, effects: [{ pull: true }, { engage: true }], note: 'Tire la cible au contact (ligne de vue, 4 cases) ; ils sont engagés.' },
  'Herni|Ventre spectral': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' },
    effects: [{ pullBy: 1 }, MOUV(-2)], note: 'Ennemis à 2 cases (distance de déplacement) : attirés d\'1 case vers Herni, -2 MOUV.',
  },
  'Herni|Hachoir': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, critBonus: 1 } }] },
  'Herni|Festin d\'âmes': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', ignoreArmor: true, healOnKill: 4 } }] },

  'Slam|Fracas': { passive: 'fracas', note: 'Critique au CàC : Immobilisation aux ennemis sur 3×3 autour de la cible.' },
  'Slam|Ruée': {
    target: 'enemy', range: 'MOUV', los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee' } }, { engage: true }],
    note: 'Charge à portée de MOUV (ignore l\'engagement), puis attaque au CàC.',
  },
  'Slam|Tourbillon rouillé': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ strike: { kind: 'melee' } }] },
  'Slam|Exécution': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 3, critMin: 5 } }], note: '+3D ATT, critique sur 5+.' },
};

export const skillKey = (heroNom, skillNom) => `${heroNom}|${skillNom}`;

/**
 * Traits innés : des passives propres à un héros, hors de ses cartes de compétence, actives dès le départ.
 * `id` : passive du moteur (hasPassive) ; `nom` et `description` : affichés comme ses autres passifs.
 */
/** Passif d'armée des Nécro : chaque héros de la faction l'a. */
const VOILE_NECROTIQUE = {
  id: 'voileNecrotique', nom: 'Voile nécrotique', glyph: '👻',
  description: 'Passif d\'armée. Chaque fois qu\'un effet **magique** ennemi le vise ou le prend dans sa zone, lance **1D6** : sur **5+**, il l\'ignore.',
};

export const INNATE_PASSIVES = {
  Malfuri: [{
    id: 'venin', nom: 'Venin', glyph: '🧪',
    description: 'Après chacune de ses attaques, lance **1D6** : sur **4+**, la cible subit la condition **poison**.',
  }],
  Alfred: [VOILE_NECROTIQUE],
  Herni: [VOILE_NECROTIQUE],
  Slam: [VOILE_NECROTIQUE, {
    id: 'fardeauMaudit', nom: 'Fardeau maudit', glyph: '⛓',
    description: 'Défaut. **Une fois par tour de jeu**, quand un ennemi lui inflige un **critique** au corps à corps, son équipe **perd 1 orbe**.',
  }],
};
/** Traits innés du héros (nom du héros), ou []. */
export const innatePassives = (heroNom) => INNATE_PASSIVES[heroNom] ?? [];

/** Position (0-based) sur la carte du héros de la compétence qui porte la passive `id`, ou -1. */
export const passiveIndex = (h, id) => (h.competences ?? []).findIndex((c) => SKILL_DEFS[skillKey(h.nom, c.nom)]?.passive === id);
