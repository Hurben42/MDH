/**
 * Traduction des compétences des cartes (HerosData.json) en effets jouables.
 * Clé : "Héros|Compétence". Chaque entrée a une `note` qui explique l'interprétation
 * retenue quand la carte est ambiguë — à relire et corriger au besoin.
 *
 * Champs :
 *  target   'self' | 'enemy' | 'ally' (autre allié) | 'allyOrSelf' | 'other' (tout autre héros) | 'cell' | 'freeCell'
 *  oncePerTarget  une seule réussite par partie sur un même héros (Précision chirurgicale)
 *  range    nombre de cases, ou 'DIST' | 'DIST/2' (moitié arrondie au-dessus) | 'CAC' | 'MOUV' (stat effective du lanceur)
 *  los      ligne de vue requise (défaut : oui, sauf portée CàC et 'self')
 *  area     { shape: 'radius', r (nombre | 'CAC'), at: 'self' } — autour du lanceur
 *           { shape: 'square', size } — zone visée (jet de précision)
 *           { shape: 'cone', length, width } — éventail devant le lanceur, vers la case visée (Gueule de l'enfer) ;
 *           `blast` : chaque héros touché recule d'autant de cases dans le sens du tir ; `recoil` : le lanceur recule
 *           { shape: 'line', length } — ligne depuis le lanceur vers la case visée ; `both` : aussi dans son dos (Volte-face)
 *           affects : 'enemies' | 'allies' | 'all' (tous sauf le lanceur)
 *           healAllies : chaque allié de la zone récupère le total des PV perdus par les héros touchés
 *           allies : effets appliqués au lanceur et à ses alliés de la zone (Cercle des Nornes)
 *           selfIfAllies : effets appliqués en plus au lanceur si au moins un allié est dans la zone
 *  effects  appliqués à la cible ou à chaque héros de la zone
 *  self     appliqués au lanceur
 *  leap     'toTarget' : le lanceur bondit à côté de la cible ; 'cell' : sur la case visée
 *  moveTarget  la cible est déplacée sur une case choisie (≤ n, ou 'MOUV' du lanceur)
 *  drainTo     les PV retirés à la cible vont à un allié choisi, à n cases du lanceur au plus (lui compris)
 *  teleport le bond est une téléportation (affichage)
 *  pillage  Korso : vole une compétence active éveillée d'un ennemi à portée et la lance (skills.js, lootOptions)
 *  sprits   nombre de Sprits à poser (Alfred) : l'action porte `sprits: [{ x, y, kind: 'feu' | 'air' }]`
 *  pit      les cases choisies reçoivent une fosse (Oktav) : obstacle bas indestructible ; la valeur est le nombre maximal de
 *           fosses en jeu (les plus anciennes se comblent) ; `pits` : fosses par lancer, n'importe où à portée (action `cells`)
 *  coral    avec `pit`/`pits` : les obstacles posés sont des coraux (Toa), qui durent 2 tours de jeu et éclatent au second
 *  coralTide  { dmg, heal } : tous les coraux du lanceur éclatent aussitôt (Marée de corail)
 *  face     'jour' | 'nuit' : compétence d'Elyth qui ne se lance que sous cette face
 *  maxPv    la cible doit avoir au plus ce nombre de PV (Point final de Blac)
 *  bury     la cible doit être voisine d'une fosse, qui est comblée (Mise en terre)
 *  needsCond  la cible doit subir cette condition (Grand cru : Saignement)
 *  scar     Scarification (Skara) : PV que l'allié va perdre ; il doit lui en rester au moins 1, et il ne doit pas déjà être scarifié ce tour de jeu
 *  rewind   la cible retourne sur sa case du début du tour de jeu (Œil d'Urd) ; `enemyCost` : coût en PE sur un ennemi
 *  dejaVu   la cible subit de nouveau les dégâts de la dernière attaque reçue ce tour de jeu, ce nombre au plus
 *  swap     le lanceur et la cible échangent leurs cases (Zefyn) ; `enemyCost` : coût en PE sur un ennemi
 *  crates   Caisse larguée (Zefyn) : chaque variante pose la caisse de sa sorte (`crate` : 'melee', 'tir' ou 'degats'),
 *           obstacle bas à 1 PV qui reste jusqu'à ce qu'on le brise ; une par tour de jeu, une de chaque sorte en jeu.
 *           Bonus aux alliés voisins par un côté : voir crateBonus (combat.js)
 *  detonate la case visée porte une de ses caisses, posée à un tour de jeu précédent : elle saute (Détonateur)
 *  multiSame  avec `multi` : la même cible peut être prise plusieurs fois ; une seule cible choisie les reçoit toutes
 *  multiDice  avec `multi` : dés imposés à l'attaque (`strike`) de chaque cible, dans l'ordre (Double détente : 5 puis 3)
 *  repeat   passive à déclencher (`activePassive`) sans limite d'usages par tour
 *  bomb     la zone visée est marquée en secret (s.bombs) ; la bombe tombe quand son lanceur le décide (action
 *           DROP_BOMB), à partir du tour de jeu suivant. Une seule en attente par héros
 *  dune     la case visée reçoit une dune : obstacle bas (bloque le passage, pas la vue), détruit par une attaque
 *  trap     à la pose, les ennemis dans la zone prennent tous les effets ; puis la zone reste un piège qui
 *           applique ses effets sans dégâts (`dmg`) au premier ennemi qui y entre
 *  twin     éveil jumelé : nom de la compétence du même héros qui s'éveille en même temps, pour le même point
 *           (Elyth : son rang II de jour et celui de nuit)
 *  beforeAttack  impossible si le héros a déjà attaqué pendant cette activation (Crépuscule)
 *  passive  identifiant de passive gérée par le moteur
 *  activePassive  passive à déclencher soi-même (gratuite, 1 fois par tour)
 *  stance   posture : le joueur choisit une des `variants` au début de l'activation du héros, avant toute autre
 *           action (gratuit). La variante (`stance`) vaut pour son attaque au corps à corps de cette activation, et
 *           elle seule : cost (son coût en PE, 0 = gratuite ; 1 par défaut), dice (dés imposés à la place de l'ATT),
 *           extraDice (dés en plus), onHit (effets sur la cible si l'attaque passe). Ce n'est pas une attaque en plus.
 *  variants choix proposés au joueur
 *  lastAttack  dernière attaque de l'activation : ensuite, plus d'attaque de base ni de compétence qui frappe ou blesse
 *  exclusive  groupe d'exclusion : une seule compétence du groupe par activation, les autres sont alors « épuisées »
 *           (les trois assauts de Slam). L'attaque de base reste possible.
 *  wingZones / wingZone  Grande envergure (Kuntur) : quatre variantes, une par zone de 3 × 2 autour de lui (WING_ZONES, combat.js)
 *  drainDice  avec `drainTo` : { dice, need }, 1 PV drainé par dé réussi (Drain de lumière)
 *  curse      effet : états maudits (`cap` charges au plus ; `stack` : états qui s'empilent aussi sans être posés) ; allyStrike : l'allié choisi frappe la cible (À la curée)
 *  needs      besace d'Ohma : 6, 1 ou 'any' requis ; effets spend (6 ou 1), surge (PV par 6), arc ({ jumps, reach })
 *  prism    Prisme (Lirièn) : { need }, autant de dés que la cible porte d'états, 1 PV retiré par dé réussi
 *  curee    Curée (Kuntur) : { dice } dés, chaque 4 ou 5 lui rend 1 PV, chaque 6 lui en rend 2
 *  manual   effet trop flou pour être automatisé (affiché seulement)
 *  afterRun true | false : permise ou non après une course, à la place de la règle automatique (usableAfterRun :
 *           compétences de soutien, sans dégâts, attaque ni état sur un adversaire)
 *
 * Effets : dmg (PV directs), heal, arm, tempArm (armure et maximum relevés jusqu'à la fin du tour de jeu), veil (magie
 *          ennemie ignorée sur 5+ jusqu'à la fin du tour de jeu), breakArmor (armure à 0 jusqu'à la fin du tour de jeu), cond (+ turns ; chance : 1D6 à réussir, ex. 4 = 4+), disengage (quitte le CàC), mod {stat, v, scope}, pe, cleanse,
 *          next (prochaine attaque : att, dmgOnce, dmgEach, critBonus, conds, ignoreArmor), push, pull (au contact ; 'around' : diagonales comprises), pullBy (n cases vers le lanceur),
 *          engage ('contact' : même en diagonale),
 *          double ('spawn' | 'guard' | 'swap' | 'burst' | 'swarm' : Wyrn et son double, voir castDouble),
 *          strike { kind, dice, extraDice, critMin, critBonus, ignoreArmor, healOnKill, healOnCrit (au moins un critique : le lanceur récupère ce nombre de PV), healAllyOnHit (si la cible est blessée : l'allié le plus mal en point à 2 cases récupère ce nombre de PV), pushOnHit (cases, si la cible est blessée), condOnHit (état, si la cible est blessée), lifesteal (le lanceur récupère les PV retirés) }, invisible, bonusMove,
 *          fly (vol jusqu'à la fin de l'activation), cleanseCond (retire cet état), scarify (Scarification de Skara : n PV, saignement, dés d'attaque), rempart (jusqu'à la fin du tour, chaque attaque contre la cible frappe le lanceur sur 3+), shredArmor (n points d'armure en moins jusqu'à la fin du tour de jeu), surgical (Précision chirurgicale).
 */

const M = (stat, v, scope) => ({ mod: { stat, v, scope } });
const MOUV = (v) => M('MOUV', v);

/** Les trois assauts de Slam s'excluent : la note commune de leurs infobulles. */
const SLAM_ASSAUT = 'Une seule de ses trois attaques spéciales (Ruée, Tourbillon rouillé, Exécution) par activation ; son attaque au CàC reste possible.';

/** Synchronie (Hotaru) : +1D en ATT (le tir en profite), en SORT et en DEF jusqu'à la fin du tour de jeu. */
const SYNC = ['ATT', 'SORT', 'DEF'].map((stat) => ({ ...M(stat, 1), until: 'tdj' }));

export const SKILL_DEFS = {
  // ---------------------------------------------------------------- Objets des caisses (Hangar à vapeur, crates.js)
  // Gratuits, à usage unique : la compétence prêtée disparaît une fois jouée.
  'Objet|Burette d\'huile': { target: 'self', objet: 'burette', icon: 'hangar/burette', self: [{ ...MOUV(2), until: 'tdj' }, { disengage: true }], afterRun: true },
  'Objet|Plaque de blindage': { target: 'self', objet: 'blindage', icon: 'hangar/blindage', self: [{ tempArm: 2 }], afterRun: true },
  'Objet|Thermos de chauffe': { target: 'self', objet: 'thermos', icon: 'hangar/thermos', self: [{ heal: 2 }, { cleanse: 1 }], afterRun: true },
  'Objet|Ressort tendu': { target: 'self', objet: 'ressort', icon: 'hangar/ressort', self: [{ next: { att: 2 } }], afterRun: true },
  'Objet|Clé à molette': { target: 'enemy', range: 'CAC', objet: 'cle', icon: 'hangar/cle', effects: [{ strike: { kind: 'melee', dice: 4, critMin: 5 } }] },
  'Objet|Pistolet à rivets': { target: 'enemy', range: 5, objet: 'rivets', icon: 'hangar/rivets', effects: [{ strike: { kind: 'ranged', dice: 3, ignoreArmor: true } }] },
  'Objet|Lance-grappin': { target: 'enemy', range: 4, objet: 'grappin', icon: 'hangar/grappin', effects: [{ pullBy: 3 }] },
  'Objet|Marteau-piqueur': { target: 'enemy', range: 'CAC', objet: 'marteau', icon: 'hangar/marteau', effects: [{ strike: { kind: 'melee', dice: 3, pushOnHit: 2, condOnHit: 'Immobilisation' } }] },
  'Objet|Grenade fumigène': { target: 'cell', range: 5, los: false, objet: 'fumigene', icon: 'hangar/fumigene', area: { shape: 'square', size: 3, affects: 'allies' }, fog: {}, afterRun: true },
  'Objet|Bombe à vapeur': { target: 'cell', range: 4, objet: 'bombe', icon: 'hangar/bombe', area: { shape: 'square', size: 2, affects: 'enemies' }, effects: [{ dmg: 2 }, { cond: 'Brûlure' }] },
  'Objet|Mine magnétique': { target: 'cell', range: 1, objet: 'mine', icon: 'hangar/mine', trap: true, area: { shape: 'square', size: 1, affects: 'enemies' }, effects: [{ cond: 'Immobilisation' }] },
  'Objet|Flaque de graisse': { target: 'cell', range: 4, objet: 'graisse', icon: 'hangar/graisse', area: { shape: 'square', size: 3, affects: 'enemies' }, effects: [MOUV(-2), M('DEF', -1)] },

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

  'Kujom|Oeil du faucon': { target: 'self', self: [M('TIR', 2)], note: '+2D de tir.' },
  'Kujom|Griffes acérées': { target: 'self', self: [M('DIST', 2), M('DMG_ONCE', 2, 'ranged')] },
  'Kujom|Bec et ongle': { passive: 'becEtOngle', note: 'Quand un ennemi termine un déplacement à 2 cases ou moins : 2D ATT sans jet de défense. 1 fois par tour.' },
  'Kujom|Migration': { target: 'self', self: [MOUV(2)] },
  'Kujom|Vol plané': { target: 'enemy', range: 'DIST', effects: [{ dmg: 3 }, MOUV(-3)] },

  'Koav|Vélocité': { target: 'self', self: [M('DEF', 1), M('ATT', 1)] },
  'Koav|Regard sournoi': { passive: 'regardSournois', note: 'Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ recule automatiquement de 2 cases. 1 fois par tour.' },
  'Koav|Eclaboussure': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Epuisement' }, { cond: 'Immobilisation' }] },
  'Koav|Mauvais présage': { target: 'self', self: [MOUV(2)] },
  'Koav|Nid de vipères': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, affects: 'enemies' },
    effects: [{ dmg: 2 }, { cond: 'Poison' }], note: 'Taille non précisée : zone 2×2 visée.',
  },

  'Blac|Rature': { passive: 'rature', note: 'Seulement pour Blac : jet d\'attaque d\'un ennemi qui le vise, ou jet de défense d\'un ennemi qu\'il attaque. Se déclenche sur le premier jet où au moins la moitié des dés réussissent. 1 fois par tour de jeu.' },
  'Blac|Biffure': { target: 'enemy', range: 'DIST', effects: [M('DEF', -2)] },
  'Blac|Papyrus volants': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'enemies' },
    effects: [{ dmg: 1 }, MOUV(-2)],
  },
  'Blac|Point final': { target: 'enemy', range: 'DIST', maxPv: 4, effects: [{ ko: true }], note: 'Seulement sur un ennemi à 4 PV ou moins : il est mis KO, quelle que soit son armure.' },

  'Oka|Plumage de l\'oracle': { passive: 'plumageOracle', note: 'Attaques à distance seulement (tir, attaque magique) : critiques comptés comme touches simples, aucun état infligé par l\'attaque. Les compétences ciblées ne sont pas concernées.' },
  'Oka|Coupe-papier': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', ignoreArmor: true } }] },
  'Oka|Vol silencieux': { target: 'freeCell', range: 5, los: false, leap: 'cell' },
  'Oka|Verdict gravé': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, critMin: 5 } }] },

  // Maboa : le boa mord, serre et distille son venin.
  'Maboa|Venin du boa': {
    variants: [
      {
        label: 'Antidote', detail: 'Choisissez 1 ou 2 alliés (n\'importe où) : un dé chacun, sur 5+ il récupère +1 PV.',
        art: { icons: ['ui/soin'], title: 'Antidote', sub: '1 ou 2 alliés : +1 PV sur 5+' },
        target: 'allyOrSelf', range: 99, los: false, multi: 2, diceRoll: { n: 2, need: 5 }, effects: [{ heal: 1 }],
      },
      {
        label: 'Morsure lente', detail: 'Choisissez 1 ou 2 ennemis (n\'importe où) : un dé chacun, sur 5+ il est empoisonné.',
        art: { icons: ['states/poison'], title: 'Morsure lente', sub: '1 ou 2 ennemis : poison sur 5+' },
        target: 'enemy', range: 99, los: false, multi: 2, diceRoll: { n: 2, need: 5 }, effects: [{ cond: 'Poison' }],
      },
    ],
    note: 'Sur tout le plateau, sans ligne de vue. Un dé par héros choisi (2 au plus) : le 1er dé pour le 1er choisi, le 2e pour le 2e.',
  },
  'Maboa|Constriction': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Immobilisation' }] },
  'Maboa|Coup de boa': { target: 'enemy', range: 2, effects: [{ strike: { kind: 'melee', condOnHit: 'Poison' } }], note: 'Attaque au CàC à 2 cases, sans changer son allonge ; poison si elle blesse.' },
  'Maboa|Envol du vautour': { target: 'self', self: [MOUV(2), { fly: true }], note: '+2 MOUV ; il vole par-dessus héros et obstacles jusqu\'à la fin de son activation.' },
  'Maboa|Charognard': { passive: 'charognard', note: '+1D ATT et +1D TIR contre un ennemi à la moitié de ses PV ou moins.' },

  // Skara : elle scarifie ses alliés, qui frappent plus fort tant que la plaie est fraîche.
  'Skara|Pacte de sang': { passive: 'pacteDeSang', note: 'Chaque critique d\'attaque d\'un allié scarifié lui rend 1 PV, dans la limite des PV de sa scarification, jusqu\'à la fin du tour de jeu.' },
  'Skara|Cicatrisation': { target: 'allyOrSelf', range: 'DIST', effects: [{ heal: 1 }, { cleanseCond: 'Saignement' }] },
  'Skara|Parade de l\'ara': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement' }] },
  'Skara|Scarification': {
    variants: [1, 2, 3].map((n) => ({
      label: `-${n} PV : ${n === 1 ? '+1D' : n === 2 ? '+1 à 3 dés' : '+2 à 4 dés'}`,
      detail: `Un allié, n'importe où sur le plateau, perd ${n} PV et saigne. Il gagne ${n === 1 ? '1 dé' : n === 2 ? '1 à 3 dés (1D3)' : '2 à 4 dés (1D3+1)'} d'attaque jusqu'à la fin du tour de jeu.`,
      target: 'ally', range: 99, los: false, scar: n, effects: [{ scarify: n }],
    })),
    pickHint: 'Choisissez l\'entaille, puis l\'allié',
    note: 'Sur tout le plateau, sans ligne de vue. Dés pour l\'ATT (Tank, Guerrier, Assassin), le TIR (Archer) ou le SORT (Mage) ; Chasseur et Soutien : chacune de leurs attaques. Une seule par allié et par tour de jeu ; l\'allié doit garder au moins 1 PV.',
  },
  'Skara|Poupée d\'encre': { target: 'enemy', range: 'DIST', effects: [{ dmg: 1 }, { cond: 'Saignement' }] },

  // Kuntur : le condor, tank des Scribs. Il couvre les siens de ses ailes et se nourrit au contact.
  'Kuntur|Rempart de plumes': { passive: 'rempartDePlumes', note: 'Attaque de base au corps à corps d\'un ennemi sur un allié à 3 cases ou moins de lui (diagonales comprises) : la question est posée avant les dés. Refuser ne dépense pas le Rempart. Ni l\'allié ni Kuntur ne subissent l\'engagement en bougeant.' },
  'Kuntur|Grande envergure': {
    wingZones: true, pickHint: 'Choisissez la zone couverte',
    variants: [0, 1, 2, 3].map((z) => ({
      label: `Zone ${z + 1}`, detail: 'Les alliés de cette zone sont couverts des tirs et de la magie', target: 'self', wingZone: z,
    })),
    note: 'Les quatre zones se partagent le carré de 2 cases autour de lui. Tirs et attaques magiques (attaque de base ou compétence qui lance des dés) ; les dégâts directs d\'une compétence ne sont pas détournés. Le jet se fait à chaque attaque.',
  },
  'Kuntur|Curée': { target: 'enemy', range: 1, curee: { dice: 3 }, afterRun: false, note: 'L\'ennemi ne perd pas de PV. Jamais plus que ses PV de départ.' },
  'Kuntur|Sifflement du condor': {
    target: 'self', area: { shape: 'square', size: 9, at: 'self', affects: 'enemies' }, effects: [{ shredArmor: 3 }],
    note: 'L\'armure retirée revient à la fin du tour de jeu.',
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
    stance: true,
    variants: [
      { label: 'Attaque gratuite', detail: 'Son attaque au CàC ne coûte pas de PE et se lance à 3 dés.', stance: { cost: 0, dice: 3 }, art: { icons: ['actions/melee', 'stats/pe'], title: '3 dés · 0 PE', sub: 'Son attaque au corps à corps est gratuite' } },
      { label: '-2 MOUV et -1 PV', detail: 'Si son attaque au CàC passe, la cible subit aussi -2 MOUV et -1 PV.', stance: { onHit: [MOUV(-2), { dmg: 1 }] }, art: { icons: ['states/mouv-malus', 'stats/pv'], title: '−2 MOUV · −1 PV', sub: 'Pour la cible, si son attaque passe' } },
      { label: 'Attaque à 5D ATT pour 2 PE', detail: 'Son attaque au CàC se lance à 5 dés et coûte 2 PE au lieu de 1.', stance: { cost: 2, dice: 5 }, art: { icons: ['actions/melee', 'ui/des'], title: '5 dés · 2 PE', sub: 'Son attaque au corps à corps frappe plus fort' } },
    ],
    note: 'À choisir au début de l\'activation d\'Aata, gratuitement : vaut pour son attaque au CàC de ce tour, pas une attaque en plus.',
  },

  'Hunapo|Saut brutal': {
    target: 'freeCell', range: 3, los: false, leap: 'cell',
    area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Saignement' }],
    note: 'Bond (ignore les obstacles) ; les ennemis adjacents à l\'arrivée saignent.',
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
  'Marama|Poudre d\'escampette': {
    target: 'self', escape: 3,
    note: 'Quitte le corps à corps, puis 1D3 : Marama se téléporte sur la case libre de votre choix, à ce nombre de cases ou moins (diagonales comprises).',
  },
  'Marama|Griffes acérées': { target: 'self', self: [M('DMG_ONCE', 2, 'melee')] },
  'Marama|Folie furieuse': {
    target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', dice: 'LOST_PV', noCrit: true } }],
    note: 'Autant de dés que de PV perdus (PV de départ moins PV actuels). Aucun critique : les 6 comptent comme des touches simples.',
  },
  'Marama|Pluie sanglante': {
    target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, critBonus: 2 } }],
    note: 'Attaque au corps à corps avec +2D ATT ; +2 dégâts sur chaque critique.',
  },
  'Marama|Sombre vengence': { passive: 'sombreVengeance', note: 'Un ennemi qui la blesse subit aussitôt 2D ATT sans défense. 1 fois par tour.' },

  'Kraama|Regain victorieux': { passive: 'regainVictorieux' },
  'Kraama|Pas de l\'ombre': { target: 'freeCell', range: 3, los: false, leap: 'cell', teleport: true, unveil: true, note: 'Téléportation : ignore les obstacles et quitte le corps à corps. Seul moment où Kraama perçoit l\'invisible : les cases voisines d\'un ennemi invisible à portée sont signalées, et cet ennemi redevient visible si elle s\'y pose.' },
  'Kraama|Bombe d\'encre': { target: 'enemy', range: 2, effects: [{ dmg: 1 }, { cond: 'Aveuglement' }] },
  'Kraama|Lacération': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Saignement' }] },
  'Kraama|Danse des abysses': {
    target: 'cell', range: 3, area: { shape: 'square', size: 4, affects: 'enemies' },
    effects: [{ dmg: 2 }], note: 'Zone de 4 × 4 visée à 3 cases au plus ; Kraama revient à son point de départ, il ne change donc pas de case.',
  },

  'Vanatü|Carapace de récif': { passive: 'carapaceRecif', note: '1D6 à chaque tir ou attaque magique subi : sur 5+, l\'attaque est annulée.' },
  'Vanatü|Force des marées': { passive: 'forceDesMarees', note: '1D6 à chaque condition reçue : sur 4+, elle est ignorée.' },
  'Vanatü|Lame de fond': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }, { push: 1 }],
  },
  'Vanatü|Pluie battante': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }, MOUV(-2)],
  },
  'Vanatü|Donnant donnant': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies', healAllies: true }, effects: [{ dmg: 2 }],
    note: 'Chaque allié de la zone récupère le total des PV perdus par les ennemis. Vanatü ne se soigne pas lui-même.',
  },

  'Tavaké|Sonar': {
    target: 'cell', range: 99, los: false, area: { shape: 'square', size: 5, affects: 'enemies' }, effects: [{ reveal: true }],
    afterRun: true, note: 'Zone de 5 × 5 n\'importe où, sans ligne de vue : les ennemis invisibles redeviennent visibles.',
  },
  'Tavaké|Onde mentale': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, affects: 'enemies' },
    effects: [{ dmg: 2 }, { ...M('ATT', -1), until: 'tdj' }],
  },
  'Tavaké|Suggestion': { target: 'enemy', range: 'DIST', moveTarget: 2, effects: [], note: 'Vous déplacez la cible de 2 cases.' },
  'Tavaké|Coup de melon': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 1, pushOnHit: 1, condOnHit: 'Aveuglement' } }] },
  'Tavaké|Écholocation': { passive: 'echolocation', note: 'Jamais aveuglé ; il voit et vise les ennemis invisibles à 3 cases ou moins.' },

  // Toa : l'axolotl à la conque et ses barrières de corail.
  // Onu : la tortue des courants. Ses bulles d'air sont des pièges (zones au sol `bubble`), ses courants y jettent l'ennemi.
  'Onu|À contre-courant': { passive: 'aContreCourant' },
  'Onu|Bulle d\'air': {
    target: 'cell', range: 4, los: false, area: { shape: 'square', size: 3, affects: 'none' }, bubble: { max: 2 }, afterRun: true,
    note: 'La bulle se pose sur n\'importe quelle case, occupée ou non. Elle ne fait rien tant qu\'un courant d\'Onu n\'y jette personne. Une bulle posée par activation. Avec deux bulles en jeu, on désigne d\'abord celle qui disparaît, ou les deux.',
  },
  'Onu|Ressac': {
    target: 'cell', los: false, suck: { reach: 4, pull: 3 },
    note: 'On désigne une de ses bulles, où qu\'elle soit. Chaque ennemi avance tout seul, case par case, vers le centre de la bulle (les plus proches d\'abord) : on ne choisit pas sa case d\'arrivée, le plateau la montre avant de lancer. Un obstacle ou un héros sur sa route l\'arrête ; un inébranlable ne bouge pas ; un ennemi déjà dans la bulle est pris aussi. Un dé par ennemi pris. La bulle n\'éclate que si elle a pris quelqu\'un.',
  },
  'Onu|Marteau de corail': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', pushOnHit: 2 } }] },
  'Onu|Maelström': {
    target: 'self', suck: { reach: 3, pull: 2, all: true, heal: 1 },
    note: 'Les alliés (Onu compris) qui se tiennent dans une bulle regagnent 1 PV avant qu\'elle n\'aspire.',
  },

  'Toa|Peau neuve': { passive: 'peauNeuve', note: '+1 PV au début de chaque tour de jeu.' },
  'Toa|Barrière de corail': {
    target: 'freeCell', range: 2, los: false, pit: 5, pits: 3, coral: true,
    note: 'Cases libres, pas forcément voisines. Obstacles bas : ils bloquent le passage, pas la vue, et Toa et ses alliés les traversent. 1 PV chacun : une attaque adverse réussie (un dé à 4+) ou des dégâts de zone le brisent, sans le faire éclater. Armé dès la fin de l\'activation de Toa : il éclate dès qu\'un ennemi est sur une case voisine (diagonales comprises), -1 PV aux ennemis voisins, +1 PV aux alliés voisins. Sinon il disparaît à la fin du tour N+1.',
  },
  'Toa|Remous': { target: 'enemy', range: 3, effects: [{ push: 2 }] },
  'Toa|Chant de la conque': { target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'allies' }, effects: [M('DEF', 1), { cleanse: 1 }] },
  'Toa|Marée de corail': { target: 'self', coralTide: { dmg: 2, heal: 1 }, note: 'Tous ses coraux en jeu éclatent, armés ou non : -2 PV aux ennemis voisins, +1 PV aux alliés voisins (par corail voisin).' },

  // ---------------------------------------------------------------- Nains
  'Faria|Riposte rageuse': { passive: 'riposteRageuse', note: 'Un ennemi qui finit son déplacement dans votre allonge subit 2D ATT. 1 fois par tour.' },
  'Faria|Traquenard': {
    target: 'cell', range: 'DIST', trap: true, area: { shape: 'square', size: 3, affects: 'enemies' },
    effects: [MOUV(-3), { cond: 'Poison' }], note: 'Piège 3×3 posé à portée : frappe les ennemis déjà dedans, puis le premier ennemi qui y entre.',
  },
  'Faria|Hébétement': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Epuisement' }] },
  'Faria|Oracle de l\'Ours': { target: 'self', self: [MOUV(2), M('DMG_ONCE', 1)] },
  'Faria|Salve ravageuse': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Saignement' }], self: [{ next: { att: 2 } }, M('DIST', 2)] },

  'Baldur|Tir frénétique': { target: 'self', self: [M('DMG_ONCE', 1, 'ranged')] },
  'Baldur|Visée ajustée': { passive: 'viseeAjustee', note: 'Relance automatique d\'1 dé d\'ATT raté à distance.' },
  'Baldur|Brume': { target: 'enemy', range: 'DIST/2', effects: [{ cond: 'Aveuglement' }] },
  'Baldur|Combustion': { target: 'self', self: [M('DMG_EACH', 1, 'ranged')] },
  'Baldur|Pétarade': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, affects: 'all' },
    effects: [{ dmg: 2 }, { cond: 'Brûlure' }], note: 'Zone 2×2 visée ; touche tout le monde (règle des AOE).',
  },

  'Thorak|Allonge': { target: 'self', self: [M('CAC', 2), M('CAC_MAX', 1)], note: 'Allonge de 3 cases jusqu\'à la fin du tour de jeu.' },
  'Thorak|Cri barbare': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ push: 3 }] },
  'Thorak|Double tranchant': { target: 'enemy', range: 'CAC', effects: [{ cond: 'Saignement' }] },
  'Thorak|Frisson': { target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'allies' }, effects: [M('ATT', 1)], note: 'Thorak n\'a pas de DIST : « à portée » = 3 cases.' },

  'Frym|Cœur de braise': { passive: 'coeurDeBraise', note: 'Seule l\'immobilisation est ignorée ; les malus de MOUV s\'appliquent.' },
  'Frym|Sang bouillant': { passive: 'sangBouillant', note: '+2D ATT au corps à corps tant qu\'il a 7 PV ou moins.' },
  'Frym|Hache embrasée': { target: 'self', self: [{ next: { critMin: 5, conds: ['Brûlure'] } }], note: 'S\'applique à la prochaine attaque.' },
  'Frym|Cornes du balrog': {
    target: 'enemy', range: 2, los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee', pushOnHit: 2 } }],
    note: 'Charge jusqu\'au contact, puis attaque ; la Rage dévorante s\'applique.',
  },
  'Frym|Souffle du balrog': {
    target: 'cell', range: 4, area: { shape: 'line', length: 4, affects: 'enemies' },
    effects: [{ dmg: 3 }, { cond: 'Brûlure' }], note: 'Ligne de 4 cases dans la direction visée ; les alliés sont épargnés.',
  },

  'Brenna|Fille de la forge': { passive: 'filleDeLaForge', note: 'Ni aveuglement ni immobilisation ; les malus de MOUV s\'appliquent.' },
  'Brenna|Rosée': {
    target: 'allyOrSelf', range: 'DIST', effects: [{ rosee: true }],
    note: 'Jusqu\'à la fin du tour de jeu : +1 PV par critique réussi en attaquant (corps à corps ou tir). Une seule Rosée par lanceuse : la précédente tombe.',
  },
  'Brenna|Souffle de braise': {
    target: 'cell', range: 3, area: { shape: 'line', length: 3, affects: 'all' },
    effects: [{ dmg: 2 }, { cond: 'Brûlure', chance: 3 }], note: 'Ligne de 3 cases dans la direction visée ; les alliés sont touchés aussi. Un dé par héros touché.',
  },
  'Brenna|Danse des enclumes': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'allies' }, effects: [{ arm: 1 }],
    note: 'Alliés à 2 cases ou moins, sans dépasser leur armure de départ. Brenna n\'a pas d\'armure : elle n\'y gagne rien.',
  },
  'Brenna|Trempe': {
    target: 'other', range: 'DIST', effects: [{ trempe: { dmg: 2, burning: 2, heal: 2 } }],
    note: 'Ennemi : -2 PV, et -2 de plus s\'il brûle (la Brûlure est retirée). Allié : +2 PV et toutes ses conditions retirées. Pas sur elle-même.',
  },

  'Merlo|Vendange': { passive: 'vendange', note: '+1 PE pour son équipe quand la Main-crochet réussit son jet, 1 fois par tour de jeu.' },
  'Merlo|Tournée générale': {
    target: 'self', area: { shape: 'square', size: 3, at: 'self', affects: 'allies' }, effects: [M('ATT', 1), { next: { critMin: 5 } }],
    // Soutien pur (bonus aux alliés) : permise après une course, malgré le `next` que la règle automatique prend pour une attaque.
    afterRun: true, note: 'Alliés voisins, diagonales comprises ; pas Merlo. Leur prochaine attaque critique sur 5+. Utilisable après une course.',
  },
  'Merlo|Vin renversé': {
    target: 'cell', range: 3, area: { shape: 'line', length: 3, affects: 'enemies' },
    effects: [{ cond: 'Epuisement' }], note: 'Ligne de 3 cases dans la direction visée : Épuisement (-1 PE) par ennemi touché.',
  },
  'Merlo|Cadavre de bouteille': { target: 'enemy', range: 3, effects: [{ dmg: 1 }, { cond: 'Saignement' }], note: 'Ligne de vue requise. Le saignement vient de la bouteille, pas du crochet : pas de Vendange.' },
  'Merlo|Grand cru': { target: 'enemy', range: 'CAC', needsCond: 'Saignement', effects: [{ dmg: 3 }], self: [{ heal: 3 }], note: 'La cible doit saigner.' },

  'Bromm|Sceau de pureté': { target: 'allyOrSelf', range: 'DIST', effects: [{ heal: 1 }, { cleanse: 1 }] },
  'Bromm|Sceau de protection': { target: 'allyOrSelf', range: 'DIST', effects: [{ ...M('DEF', 1), until: 'tdj' }, { tempArm: 1 }] },
  'Bromm|Marteau consacré': {
    target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', healAllyOnHit: 2 } }],
    note: 'Si l\'attaque blesse, l\'allié le plus mal en point à 2 cases ou moins récupère +2 PV (à défaut, Bromm s\'il est blessé).',
  },
  'Bromm|Sceau du châtiment': {
    target: 'cell', range: 'DIST', trap: true, trapDmg: true, area: { shape: 'square', size: 1, affects: 'enemies' },
    effects: [{ dmg: 2 }, { cond: 'Aveuglement' }], note: 'Sceau-piège sur une case : le premier ennemi qui y entre subit -2 PV et aveuglement.',
  },
  'Bromm|Grand sceau sacré': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'allies' },
    effects: [{ heal: 1 }, { ...M('ATT', 1), until: 'tdj' }, { ...M('DEF', 1), until: 'tdj' }], self: [{ heal: 1 }, { ...M('ATT', 1), until: 'tdj' }, { ...M('DEF', 1), until: 'tdj' }],
  },
  // Korso (nain pirate).
  'Korso|Sabre et pistolet': { passive: 'sabreEtPistolet', note: 'Après un tir, sa première attaque au corps à corps de l\'activation gagne +1D ; après une attaque au corps à corps, son premier tir.' },
  'Korso|Pied marin': { passive: 'inebranlable' },
  'Korso|Pillage': {
    pillage: true, target: 'enemy', range: 'DIST',
    note: 'Ne se volent pas : les passifs, les postures, et les compétences liées à un état propre à leur héros (double, Sprits, fosses, coraux, totems, faces, fuite, options au choix).',
  },
  'Korso|Supplice de la planche': { target: 'enemy', range: 'CAC', effects: [{ dmg: 2 }, { push: 2 }] },
  'Korso|Abordage': { target: 'enemy', range: 3, los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee', extraDice: 1 } }, { engage: true }] },
  'Korso|Barre toute !': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, { push: 2 }] },

  // ---------------------------------------------------------------- Kawap
  // Komoh, le tambour de guerre : sa cadence (h.cadence) est le rayon de son aura et la portée de ses battements.
  'Komoh|Cadence': { passive: 'cadence', note: 'Aura en carré autour de lui (diagonales comprises). Bonus donnés au début du tour, aux alliés qui s\'y trouvent alors.' },
  'Komoh|Langue fourchue': { passive: 'langueFourchue', note: 'Comme les Oreilles dressées de Kito, sur toute l\'aura.' },
  'Komoh|Battement de marche': {
    target: 'self', area: { shape: 'radius', r: 'CADENCE', at: 'self', affects: 'allies' }, effects: [{ ...MOUV(2), until: 'tdj' }], self: [{ ...MOUV(2), until: 'tdj' }],
  },
  'Komoh|Battement de guerre': {
    target: 'self', area: { shape: 'radius', r: 'CADENCE', at: 'self', affects: 'allies' },
    effects: [{ ...M('ATT', 1, 'melee'), until: 'tdj' }], self: [{ ...M('ATT', 1, 'melee'), until: 'tdj' }],
  },
  'Komoh|Roulement final': {
    target: 'ally', range: 'CADENCE', los: false, cadenceMin: 3, cadenceCost: 2, freshOnly: true, effects: [{ extraMelee: true }],
    note: 'L\'allié doit encore avoir son activation à jouer ce tour.',
  },
  // Wakinya : le sorcier du nuage d'orage. Il vole et voit par-dessus tout.
  'Wakinya|Nuage d\'orage': { passive: 'nuageDorage', note: 'Il traverse héros et décors, hauts comme bas, et finit sur une case libre ; il reste soumis à l\'engagement. Avec la bannière, il marche comme tout le monde.' },
  'Wakinya|Brume': {
    target: 'cell', range: 'DIST', los: false, area: { shape: 'square', size: 2, affects: 'allies' }, fog: { need: 3 }, afterRun: true,
    note: 'Sur 1 ou 2, la brume ne prend pas et les PE sont dépensés. L\'invisibilité suit la règle habituelle : jusqu\'à la prochaine activation de chacun, ou sa prochaine attaque.',
  },
  'Wakinya|Foudre': {
    target: 'cell', range: 'DIST', los: false, area: { shape: 'square', size: 6, affects: 'all' }, bolts: { n: 3, size: 2, blind: 4 },
    effects: [{ dmg: 1 }],
    note: 'Les trois éclairs tombent au hasard dans la zone, sans se recouvrir. Wakinya lui-même n\'est pas touché. Un dé par éclair, lancé seulement s\'il touche quelqu\'un.',
  },
  'Wakinya|Grande brume': {
    target: 'cell', range: 'DIST', los: false, area: { shape: 'square', size: 4, affects: 'allies' }, fog: {}, afterRun: true,
  },

  'Gramdah|Vent violent': { target: 'self', self: [MOUV(2)] },
  'Gramdah|À bout de souffle': { target: 'enemy', range: 'DIST', effects: [MOUV(-3), { pe: -1 }] },
  'Gramdah|Illumination': { target: 'enemy', range: 5, effects: [{ cond: 'Aveuglement' }] },
  'Gramdah|Purificateur': { target: 'ally', range: 'DIST', effects: [{ cleanse: 'all' }], self: [{ heal: 1 }], note: 'Le +1 PV va au lanceur (cf. factions.json).' },
  'Gramdah|Colère des dieux': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'all' },
    effects: [{ dmg: 3 }, { cond: 'Brûlure' }],
  },

  'Kaliana|Rayon brûlant': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }] },
  'Kaliana|Totem ancestral': { passive: 'totemAncestral', note: 'Après une attaque au CàC subie : se désengage et recule automatiquement (≤ 4). 1 fois par tour.' },
  'Kaliana|Planté totémique': {
    target: 'freeCell', range: 1, los: false, totems: true,
    variants: [
      { label: 'Totem de feu', detail: '+1 ATT aux alliés à 2 cases ou moins du totem.', totem: 'feu' },
      { label: 'Totem d\'eau', detail: '+1 SORT aux alliés à 2 cases ou moins du totem.', totem: 'eau' },
      { label: 'Totem de foudre', detail: '+1 dégât par critique aux alliés à 2 cases ou moins du totem.', totem: 'foudre' },
      { label: 'Totem de terre', detail: '+1 DEF aux alliés à 2 cases ou moins du totem.', totem: 'terre' },
    ],
    note: 'Sur une case libre juste autour d\'elle (diagonales comprises). Le totem bloque le passage, pas la vue ; il a 1 PV (une attaque ennemie qui touche l\'abat), sinon il reste. Un totem par tour de jeu, jamais deux du même type en jeu. Bonus aux alliés (Kaliana comprise) à 2 cases ou moins, tant qu\'ils y sont.',
  },
  'Kaliana|Afflux de mana': { passive: 'affluxMana', note: '+1 DMG à chaque ennemi touché par ses sorts de dégâts.' },

  'Bawal|insaisissable': { passive: 'insaisissable', note: '1D6 à chaque attaque subie (1 fois par tour) : sur 5+, l\'attaque est annulée.' },
  'Bawal|Chef de meute': { target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'enemies' }, effects: [{ push: 2 }], note: 'Rayon non précisé : ennemis à 3 cases ou moins.' },
  'Bawal|Charge électrique': { target: 'self', self: [M('DMG_ONCE', 1)] },
  'Bawal|Court-jus': {
    target: 'enemy', range: 5, los: false, leap: 'toTarget',
    effects: [{ dmg: 1 }, { cond: 'Epuisement' }], self: [{ next: { att: 1 } }],
    note: 'Charge : bondit à côté de la cible (≤ 5).',
  },

  'Nahuk|Esprit du vent': {
    target: 'self', self: [{ invisible: true }, { windWalk: true }],
    note: 'Invisible ; jusqu\'à la fin de son activation il se téléporte au lieu de marcher, jamais à 2 cases ou moins d\'un ennemi.',
  },
  'Nahuk|Collet du vent': {
    target: 'cell', range: 'DIST', trap: true, trapDmg: true, area: { shape: 'square', size: 1, affects: 'enemies' },
    effects: [{ dmg: 2 }, { cond: 'Immobilisation' }],
  },
  'Nahuk|Lance des tempêtes': { target: 'enemy', range: 'DIST', effects: [{ strike: { kind: 'ranged', dmgOnce: 2, pushOnHit: 2 } }] },
  'Nahuk|Bourrasque': { target: 'cell', range: 3, area: { shape: 'line', length: 3, affects: 'enemies' }, effects: [{ push: 1 }, MOUV(-2)] },
  'Nahuk|Traqueur': { passive: 'traqueur', note: 'Attaque lancée en étant invisible : +1D et +1 DMG.' },

  'Krimah|Bouclier vivant': { passive: 'bouclierVivant', note: 'Protège ses alliés adjacents (diagonales comprises), pas lui-même : l\'attaque absorbée est annulée, dégâts des compétences compris. Un jet par attaque.' },
  'Krimah|Brise-armure': { target: 'enemy', range: 1, los: false, effects: [{ breakArmor: true }] },
  'Krimah|Posture guerrière': {
    target: 'self', self: [{ tempArm: 5 }, { veil: true }],
    note: '+5 armure (le maximum monte d\'autant) et magie ennemie ignorée sur 5+, jusqu\'à la fin du tour de jeu.',
  },

  'Séí|Corps de sable': { passive: 'pasSpectral', note: 'Se téléporte (jusqu\'à MOUV cases) au lieu de marcher : ignore obstacles, héros, engagement et pièges.' },
  'Séí|Dune': { target: 'freeCell', range: 3, los: false, dune: true, pits: 2, note: 'Jusqu\'à 2 dunes par lancer, chacune sur sa case. On ne peut ni la traverser à pied ni s\'y poser ; bonds et téléportations passent par-dessus. Sans limite de durée. 1 PV : une attaque de base qui touche la détruit ; un héros imposant voisin peut aussi la casser (1 PE, une fois par tour de jeu).' },
  'Séí|Bac à sable': {
    target: 'cell', duneMove: 4, los: false, repeatable: true, afterRun: true,
    note: 'Choisissez une de ses dunes, où qu\'elle soit, puis une case libre à 4 cases ou moins de Séí : la dune s\'y déplace. Autant de fois que voulu pendant l\'activation, 2 PE à chaque fois.',
  },
  'Séí|Tempête de sable': {
    target: 'self', area: { shape: 'square', size: 5, at: 'self', affects: 'enemies', duneStorm: true }, effects: [{ cond: 'Aveuglement' }],
    note: 'Carré de 5 × 5 centré sur Séí. Chaque ennemi dedans perd 1 PV par dune de Séí sur le plateau ; toutes ses dunes disparaissent.',
  },
  'Séí|Ensevelissement': { target: 'enemy', range: 'CAC', effects: [{ dmg: 3 }, { cond: 'Immobilisation' }] },

  // ---------------------------------------------------------------- Gnomes
  'Muryn|Défense renforcée': { passive: 'defenseRenforcee', note: 'L\'attaquant relance automatiquement un de ses dés réussis.' },
  'Muryn|Déluge': { target: 'self', self: [{ next: { dmgOnce: 2, conds: ['Saignement'] } }], note: 'S\'applique à la prochaine attaque.' },
  'Muryn|Assaut': { target: 'self', self: [MOUV(1), M('DMG_ONCE', 1, 'melee')] },
  'Muryn|Détermination sanglante': { target: 'self', self: [M('DMG_EACH', 2, 'ranged')] },
  'Muryn|Pluie explosive': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'all' },
    effects: [{ dmg: 2 }, { cond: 'Brûlure' }],
  },

  'Berim|Grappin': { target: 'enemy', range: 3, effects: [{ pull: true }, { dmg: 1 }] },
  'Berim|Rage au ventre': { passive: 'rageAuVentre', note: '+1 DMG par critique.' },
  'Berim|Coup de tête': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Saignement' }] },
  'Berim|Jeu de jambe': { target: 'self', self: [M('DEF', 1)] },
  'Berim|Tremblements': { target: 'enemy', range: 3, effects: [{ dmg: 2 }, MOUV(-2), { cond: 'Immobilisation' }], self: [M('DEF', 1)] },

  'Brumin|Inébranlable': { passive: 'inebranlable', note: 'Aucun ennemi ne peut le repousser, l\'attirer ni le déplacer.' },
  'Brumin|Salve rotative': {
    target: 'cell', range: 4, area: { shape: 'line', length: 4, affects: 'enemies' },
    effects: [{ dmg: 2 }], note: 'Ligne de 4 cases dans la direction visée ; les alliés sont épargnés.',
  },
  'Brumin|Poing mécanique': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { push: 2 }] },
  'Brumin|Ancrage': { target: 'self', self: [M('DEF', 2), { cond: 'Immobilisation' }] },

  'Groum|Flaque gluante': {
    target: 'cell', range: 4, area: { shape: 'square', size: 2, affects: 'enemies' },
    effects: [{ cond: 'Immobilisation' }, { cond: 'Poison', chance: 4 }],
    note: 'Empoisonnement : 1D6 par ennemi touché, réussi sur 4+.',
  },
  // `drainTo` : les PV retirés à l'ennemi vont ensuite à un allié choisi, à n cases du lanceur au plus (lui compris).
  'Groum|Drain mécanique': {
    target: 'enemy', range: 4, drainTo: 4, effects: [{ dmg: 2 }],
    note: 'Les PV drainés vont à un allié à 4 cases de Groum au plus, Groum compris.',
  },
  'Groum|Immunisé': { passive: 'immunisePoison', note: 'Ne peut pas être empoisonné.' },
  'Groum|Bottes à ressort': { target: 'self', self: [MOUV(2), { disengage: true }] },
  'Groum|Surpression': {
    target: 'cell', range: 4, area: { shape: 'line', length: 4, affects: 'enemies' },
    effects: [{ dmg: 1 }, { cond: 'Poison' }],
  },

  'Duna|Double lame': { passive: 'doubleLame', note: 'Deux dés ratés relancés à chacune de ses attaques, de base ou par compétence.' },
  'Duna|Casse genoux': { target: 'enemy', range: 'MOUV', los: false, leap: 'toTarget', effects: [{ dmg: 1 }, MOUV(-4)], note: 'Charge à portée de MOUV.' },
  'Duna|Droit dans les yeux': { target: 'enemy', range: 3, effects: [{ cond: 'Immobilisation' }], note: 'Duna n\'a pas de DIST : portée 3 avec ligne de vue.' },
  'Duna|Volte-face': {
    target: 'cell', range: 2, area: { shape: 'line', length: 2, both: true, affects: 'enemies' }, effects: [{ strike: { kind: 'melee' } }],
    note: 'Ligne droite qui la traverse : 2 cases devant, 2 cases derrière. Son allonge passe à 2 pour cette frappe ; Double lame relance à chaque attaque.',
  },

  'Fenka|Fumigène à vapeur': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, affects: 'enemies' }, smoke: true, effects: [{ cond: 'Aveuglement' }],
    note: 'Jusqu\'à la fin du tour de jeu, Fenka traverse les obstacles de la zone (sans s\'y arrêter) et voit à travers.',
  },
  'Fenka|Lame à ressort': { target: 'enemy', range: 2, effects: [{ strike: { kind: 'melee', dmgOnce: 1 } }], note: 'Attaque au CàC à 2 cases, +1 DMG.' },
  'Fenka|Visée mécanique': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', dice: 'HALF', critMin: 3 } }], note: 'Moitié de ses dés d\'ATT (arrondie au-dessus), critique sur 3+.' },
  'Fenka|Jet de vapeur': { target: 'enemy', range: 2, effects: [{ ...M('DEF', -1), until: 'tdj' }, { ...MOUV(-2), until: 'tdj' }] },
  'Fenka|Vol à la tire': { passive: 'volALaTire', note: '1 fois par tour de jeu, en blessant au CàC : vole 1 PE à l\'équipe adverse.' },
  'Fenka|Tapis dans l\'ombre': { passive: 'tapisDansLOmbre', note: 'Un critique sur un ennemi durant un tour de jeu : +1D DEF pendant tout le tour de jeu suivant.' },
  // Zefyn, l'aérostier : il gère le plateau (places, passages, zones annoncées), sans soin ni bonus.
  'Zefyn|Nacelle': { passive: 'nacelle', note: 'Il traverse les décors bas et les héros sans s\'y arrêter. Avec la bannière, il marche comme tout le monde.' },
  'Zefyn|Échange': {
    target: 'other', range: 3, swap: true, enemyCost: 3,
    note: '2 PE sur un allié, 3 PE sur un ennemi. Les deux héros quittent leurs corps à corps ; un ennemi échangé est aussitôt engagé avec les alliés de Zefyn voisins de sa case d\'arrivée. Inébranlable et Insensible au charme y résistent ; un héros immobilisé peut être échangé. Jamais avec l\'allié qui porte la bannière, ni quand Zefyn la porte.',
  },
  'Zefyn|Caisse larguée': {
    crates: true, target: 'freeCell', range: 'DIST',
    variants: [
      { crate: 'melee', label: 'Caisse d\'assaut', detail: 'Zefyn et ses alliés à 2 cases ou moins de la caisse lancent +1D à leurs attaques au corps à corps.', art: { icons: ['gnome/caisse-melee'], title: 'Caisse d\'assaut', sub: '+1D au corps à corps' } },
      { crate: 'tir', label: 'Caisse de visée', detail: 'Zefyn et ses alliés à 2 cases ou moins de la caisse lancent +1D à leurs tirs.', art: { icons: ['gnome/caisse-tir'], title: 'Caisse de visée', sub: '+1D au tir' } },
      { crate: 'degats', label: 'Caisse de munitions', detail: 'Zefyn et ses alliés à 2 cases ou moins de la caisse font +1 dégât quand leur attaque passe.', art: { icons: ['gnome/caisse-degats'], title: 'Caisse de munitions', sub: '+1 dégât si l\'attaque passe' } },
    ].map((v) => ({ ...v, target: 'freeCell', range: 'DIST' })),
    pickHint: 'Choisissez la caisse, puis sa case',
    note: 'Une caisse par tour de jeu, une seule de chaque sorte en jeu. Obstacle bas à 1 PV : il bloque le passage, pas la vue, et reste tant qu\'il n\'est pas brisé (attaque ennemie au corps à corps, ou zone à dégâts directs). Bonus pour Zefyn et ses alliés à 2 cases ou moins de la caisse, diagonales comprises. Brisée par une attaque ou une zone (pas par Zefyn), elle explose : -1 PV à tout héros sur les 8 cases autour d\'elle. Jamais sur une bannière au sol ni sur une orbe.',
  },
  'Zefyn|Détonateur': {
    passive: 'detonateur', activePassive: true, repeat: true, target: 'cell', range: 99, los: false, detonate: true, afterRun: true,
    note: 'Gratuit, sans limite de portée ni de nombre : il fait sauter une de ses caisses posée à un tour de jeu précédent (pas celle du tour en cours). La caisse disparaît sans blesser personne et sa sorte redevient disponible.',
  },
  'Zefyn|Siphon': {
    target: 'enemy', range: 'DIST', effects: [{ siphon: true }],
    note: 'Jusqu\'à la fin de la prochaine activation de la cible. Un critique siphonné ne compte pour rien d\'autre (Chant de la terre, Rage au ventre, Tapis dans l\'ombre…). Sans effet si Zefyn est hors de combat.',
  },
  'Zefyn|Bombardement': {
    target: 'cell', range: 5, area: { shape: 'square', size: 3, affects: 'all' }, bomb: true, effects: [{ dmg: 3 }, { cond: 'Brûlure' }],
    note: 'La case visée est le centre de la zone de 3 × 3. Pas de jet de précision. La zone est secrète : seul le camp de Zefyn la voit. La bombe attend : pendant une de ses activations, à partir du tour de jeu suivant, Zefyn la largue gratuitement en recliquant sur la compétence. Une seule bombe à la fois ; elle le touche aussi s\'il est dedans.',
  },

  // ---------------------------------------------------------------- Elfes
  'Malfuri|Don de mère nature': { passive: 'donMereNature', note: '+1 PV à la fin de chacune de ses activations.' },
  'Malfuri|Métamorphose': {
    target: 'self', self: [{ heal: 2 }, M('ATT', 2), M('DMG_EACH', 1)],
    note: 'Forme d\'ours : +2 PV, puis jusqu\'à la fin du tour +2D d\'ATT et +1 DEG sur chaque dé réussi (toutes ses attaques).',
  },
  'Malfuri|Enraciner': { target: 'enemy', range: 'MOUV', effects: [{ cond: 'Immobilisation' }] },
  'Malfuri|Griffure infectée': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Saignement' }] },
  'Malfuri|Âme de l\'ours': { passive: 'ameDeLOurs', note: 'Passif de rang III : à éveiller avec un point du palier de 6 XP. Ensuite permanent : +1D d\'ATT, critique sur 5+ (cumulable avec les autres bonus de critique).' },

  // Lirièn, mage blanche des Elfes (blaireau). `drainDice` : avec `drainTo`, les PV retirés se jouent aux dés
  // ({ dice, need } : 1 PV par dé réussi). `prism` : autant de dés que la cible porte d'états (stateCount, core.js),
  // 1 PV retiré par dé à `need` ou plus.
  'Lirièn|Aura étincelante': { passive: 'auraEtincelante', note: 'Elle n\'est jamais aveuglée. Un allié à 1 case d\'elle (diagonales comprises) ignore l\'Aveuglement tant qu\'il y reste : la condition demeure et reprend s\'il s\'éloigne.' },
  'Lirièn|Drain de lumière': {
    target: 'enemy', range: 4, drainTo: 4, drainDice: { dice: 3, need: 4 }, effects: [],
    note: '3 dés, 1 PV drainé par 4+. Les PV vont à un allié à 4 cases de Lirièn au plus, Lirièn comprise. PV directs, sans armure.',
  },
  'Lirièn|Éclat d\'aube': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Aveuglement' }] },
  'Lirièn|Prisme': {
    target: 'enemy', range: 'DIST', prism: { need: 5 },
    note: 'États comptés : chaque condition active, plus chaque bonus et chaque malus de caractéristique en cours (un par caractéristique et par sens). Sans état sur la cible, la compétence ne se lance pas. PV directs, sans armure.',
  },
  'Lirièn|Aube blanche': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies', allies: [{ heal: 2 }, { cleanse: 'all' }] }, effects: [{ cond: 'Aveuglement' }],
    note: 'Lirièn et ses alliés à 2 cases : +2 PV et toutes leurs conditions retirées. Ennemis à 2 cases : Aveuglement.',
  },
  'Nerdaël|Eau de source': { target: 'allyOrSelf', range: 3, effects: [{ cleanse: 'all' }, { heal: 1 }] },
  'Nerdaël|Rapidité féline': { target: 'ally', range: 'DIST', effects: [MOUV(2)], self: [MOUV(2)] },
  'Nerdaël|Aura naturelle': { passive: 'auraNaturelle', note: 'Les alliés dans sa portée DIST gagnent +1 DMG (une fois) par attaque.' },
  'Nerdaël|Reflet lunaire': { target: 'self', self: [M('SORT', 1)], afterRun: true, note: '+1D pour le soin de ce tour (le soin reste permis après une course).' },
  'Nerdaël|Sommeil réparateur': { target: 'ally', range: 'DIST', effects: [{ heal: 1 }, { cond: 'Immobilisation' }] },

  'Wyrn|Force du double': { passive: 'forceDuDouble' },
  'Wyrn|Dédoublement': { target: 'freeCell', range: 1, los: false, double: 'spawn' },
  'Wyrn|Reflet sacrifié': { target: 'self', double: 'guard', note: 'Jusqu\'à la fin du tour de jeu : la première attaque ou compétence ennemie qui vise Wyrn frappe son double à sa place. Le double disparaît, Wyrn ne subit rien.' },
  'Wyrn|Spores trompeuses': { target: 'self', double: 'burst', effects: [{ dmg: 2 }, { cond: 'Aveuglement' }] },
  'Wyrn|Essaim de papillons': { target: 'self', double: 'swarm' },
  'Wyrn|Volte-face': { target: 'self', double: 'swap', note: 'Wyrn quitte ses corps à corps en changeant de case ; son double garde les siens.' },

  'Elowen|Garde du loup': { passive: 'gardeDuLoup' },
  'Elowen|Appel de la meute': { target: 'ally', range: 'DIST', effects: [M('ATT', 1)] },
  'Elowen|Œil du chasseur': { target: 'allyOrSelf', range: 'DIST', effects: [M('CRIT', 1)] },
  'Elowen|Lâcher le loup': { target: 'enemy', range: 'DIST', effects: [{ dmg: 3 }, { cond: 'Immobilisation', chance: 4 }], note: 'Les 3 PV sont perdus à coup sûr ; l\'immobilisation se joue sur 1D6 : 4 ou plus.' },

  'Vivécorce|Lancer de tronc': { passive: 'lancerDeTronc', note: 'Premier critique à distance du tour de jeu : 2 XP au lieu d\'1.' },
  'Vivécorce|Piétinement': {
    target: 'self', area: { shape: 'square', size: 3, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, { pe: -1 }],
    note: 'Ennemis voisins, diagonales comprises : -2 PV, et -1 PE à leur équipe par ennemi touché.',
  },
  'Vivécorce|Racines': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Immobilisation' }, { ...M('DEF', -1), until: 'tdj' }] },
  'Vivécorce|Étreinte des branches': {
    target: 'enemy', range: 'CAC', effects: [{ ...MOUV(-2), until: 'tdj' }, { engage: true }, { hold: true }],
    note: 'La cible ne peut pas se désengager de Vivécorce jusqu\'à la fin du tour de jeu.',
  },
  'Vivécorce|Bois sec': { passive: 'boisSec', note: 'Faiblesse : la brûlure lui coûte 2 PV par tour de jeu.' },

  // Elyth : l'esprit du renard, une face de jour et une face de nuit imposées par le tour de jeu.
  'Elyth|Esprit du renard': { passive: 'espritDuRenard', note: 'Jour aux tours de jeu impairs (+2 MOUV), nuit aux tours pairs (+2D DEF). La face se règle au début du tour de jeu. Éveil jumelé : ses deux compétences de rang II s\'éveillent ensemble, pour un seul point ; ses paliers d\'éveil sont à 4 et 7 XP (Maîtrise toujours à 10).' },
  'Elyth|Lames de belladone': { passive: 'lamesDeBelladone', note: 'Au moins un dé critique sur une attaque au CàC (de base ou de compétence) : poison, même si l\'attaque ne blesse pas.' },
  'Elyth|Frappe éclair': { face: 'jour', target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', dice: 3, critMin: 3 } }], note: 'Toujours 3 dés, quels que soient ses dés d\'ATT ; chaque 3 ou plus est un critique.' },
  'Elyth|Bond du renard': {
    face: 'jour', twin: 'Lianes étrangleuses', target: 'enemy', range: 4, los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee' } }, { engage: true }],
    note: 'Bondit au contact (ignore l\'engagement), puis attaque au CàC. Éveil jumelé : s\'éveille avec Lianes étrangleuses, pour un seul point.',
  },
  'Elyth|Pas de velours': { face: 'nuit', target: 'self', self: [{ invisible: true }, { bonusMove: 4 }], note: 'Invisible : ne peut pas être ciblé jusqu\'à sa prochaine activation ou jusqu\'à ce qu\'il attaque. Puis 4 cases de déplacement gratuit, même engagé ou déjà déplacé.' },
  'Elyth|Lianes étrangleuses': { face: 'nuit', twin: 'Bond du renard', target: 'enemy', range: 2, effects: [{ dmg: 2 }, { cond: 'Poison' }, { cond: 'Immobilisation' }], note: 'Éveil jumelé : s\'éveille avec Bond du renard, pour un seul point.' },
  'Elyth|Crépuscule': { target: 'self', self: [{ dusk: true }], afterRun: false, beforeAttack: true, note: 'Change de face jusqu\'à la fin du tour de jeu ; sa prochaine attaque de base au CàC de ce tour ne coûte pas de PE. La bascule arme sa prochaine attaque de ce tour : +2D ATT en passant au jour, critique sur 5+ en passant à la nuit. Impossible s\'il a déjà attaqué pendant cette activation.' },

  'Galmir|Flèche mortelle': { target: 'self', self: [{ next: { dmgOnce: 1, conds: ['Poison'] } }] },
  'Galmir|Paralysie': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'enemies' },
    effects: [{ pe: -1 }, { cond: 'Immobilisation' }],
  },
  'Galmir|Marcheur avisé': { target: 'self', self: [MOUV(2)] },
  'Galmir|Visée chirurgicale': { target: 'enemy', range: 'DIST', effects: [{ dmg: 2 }, { cond: 'Saignement' }] },
  'Galmir|Tir multiple': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'all' },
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
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, affects: 'all' },
    effects: [{ cond: 'Brûlure' }, { cond: 'Immobilisation' }, { dmg: 1 }],
  },
  'Jikh|Fuite': { passive: 'fuite', note: 'Quand un ennemi arrive à 2 cases ou moins : 1D6, sur 4+ fuit automatiquement de 3 cases. 1 fois par tour.' },
  'Jikh|Cri intimidant': { target: 'self', area: { shape: 'radius', r: 4, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Immobilisation' }], self: [M('DMG_ONCE', 1)] },

  'Brakkar|Piège de feu': {
    target: 'cell', range: 'DIST', trap: true, area: { shape: 'square', size: 2, affects: 'enemies' },
    effects: [{ dmg: 1 }, { cond: 'Brûlure' }],
  },
  'Brakkar|Aura protectrice': { passive: 'auraProtectrice' },
  'Kalha|Aura protectrice': { passive: 'auraProtectrice' },
  'Kalha|Crevasse de lave': { target: 'cell', range: 2, area: { shape: 'line', length: 2, affects: 'enemies' }, effects: [{ dmg: 1 }, { cond: 'Brûlure' }] },
  'Kalha|Coup de massue': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 1, pushOnHit: 2 } }] },
  'Kalha|Éruption': { target: 'self', area: { shape: 'square', size: 3, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, { cond: 'Brûlure' }, { push: 1 }] },
  // Ohma : la mage à condensateur. Sa besace garde des 6 et des 1 (Batterie, combat.js) qu'elle rejoue.
  'Ohma|Batterie': { passive: 'batterie', note: 'Un 6 et un 1 obtenus à ses jets d\'attaque sont copiés dans sa besace (5 dés au plus).' },
  'Ohma|Arc électrique': { target: 'enemy', range: 'DIST', effects: [{ arc: { jumps: 2, reach: 2 } }], note: 'Attaque magique qui saute sur 2 autres ennemis à 2 cases, un dé de moins à chaque saut, tant qu\'elle blesse.' },
  'Ohma|Marchandage': {
    target: 'self', needs: 'any', afterRun: true,
    variants: [
      { label: 'Un 6 contre 1 PE', detail: 'Elle dépense un 6 de sa besace : son équipe gagne +1 PE.', self: [{ barter: 6 }] },
      { label: 'Un 1 contre 1 orbe', detail: 'Elle dépense un 1 de sa besace : son équipe gagne +1 orbe.', self: [{ barter: 1 }] },
    ],
    note: 'Gratuite. Un 6 de la besace contre +1 PE pour l\'équipe, ou un 1 contre +1 orbe. Une fois par activation.',
  },
  'Ohma|Décharge': { target: 'allyOrSelf', range: 'DIST', needs: 6, effects: [{ spend: 6 }] },
  'Ohma|Court-circuit': { target: 'enemy', range: 'DIST', needs: 1, effects: [{ spend: 1 }] },
  'Ohma|Surtension': { target: 'enemy', range: 'DIST', needs: 'any', effects: [{ surge: 2 }] },

  // Malkhor : le démoniste du feu. Il empile les états sur une cible maudite et fait frapper ses alliés.
  'Malkhor|Aura protectrice': { passive: 'auraProtectrice' },
  'Malkhor|Compteurs ouverts': { passive: 'compteursOuverts', note: 'Les états maudits s\'empilent : 1 PV par charge à la fin du tour (core.js, addCondition).' },
  'Malkhor|Malédiction': {
    variants: [
      { label: 'Poison', detail: 'La cible subit le poison ; chaque critique d\'un Drakko ce tour ajoute une charge (3 au plus). Les brûlures de vos alliés s\'empilent aussi.', art: { icons: ['states/poison'], title: 'Poison', sub: 'Jusqu\'à 3 charges' }, target: 'enemy', range: 'DIST', effects: [{ curse: ['Poison'], stack: ['Brûlure'], cap: 3 }] },
      { label: 'Saignement', detail: 'La cible subit le saignement ; chaque critique d\'un Drakko ce tour ajoute une charge (3 au plus). Les brûlures de vos alliés s\'empilent aussi.', art: { icons: ['states/saignement'], title: 'Saignement', sub: 'Jusqu\'à 3 charges' }, target: 'enemy', range: 'DIST', effects: [{ curse: ['Saignement'], stack: ['Brûlure'], cap: 3 }] },
    ],
  },
  'Malkhor|À la curée': { target: 'enemy', range: 'DIST', drainTo: 99, allyStrike: true, effects: [], note: 'L\'ennemi, puis l\'allié qui le frappe aussitôt de son attaque de base (allyStrikeKind).' },
  'Malkhor|Triple malédiction': { target: 'enemy', range: 'DIST', effects: [{ curse: ['Brûlure', 'Poison', 'Saignement'], cap: 2 }] },
  'Flink|Aura protectrice': { passive: 'auraProtectrice' },
  'Flink|Souffle de bannissement': { target: 'cell', range: 3, area: { shape: 'line', length: 3, affects: 'enemies' }, effects: [M('ATT', -1), M('DEF', -1), { push: 1 }] },
  // `drainPe` : -1 PE par équipe touchée (pas par héros).
  'Flink|Tourbillon de colère': { target: 'cell', range: 4, area: { shape: 'square', size: 2, affects: 'all', drainPe: 1 }, effects: [{ dmg: 2 }] },
  'Flink|Lame ensorcelée': { target: 'enemy', range: 'CAC', lastAttack: true, effects: [{ strike: { kind: 'melee', extraDice: 2, lifesteal: true } }] },
  'Brakkar|Couverture émaillée': { passive: 'couvertureEmaillee', note: 'Ignore l\'armure au CàC.' },
  'Brakkar|Enfumage': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' },
    effects: [{ cond: 'Aveuglement' }, { cond: 'Immobilisation' }],
  },
  'Brakkar|Regain': { target: 'allyOrSelf', range: 5, effects: [{ heal: 1 }, { cleanse: 'all' }] },

  'Azrok|Aura protectrice': { passive: 'auraProtectrice' },
  'Azrok|Braise au bec': { passive: 'braiseAuBec', note: 'Tir de base ou par compétence, dès qu\'il fait perdre de l\'armure ou des PV à 2 cases ou moins (diagonales comprises).' },
  'Azrok|Recul': { target: 'freeCell', range: 2, los: false, leap: 'cell', note: 'Bond : ignore les obstacles et l\'engagement.' },
  'Azrok|Coup de crosse': { target: 'enemy', range: 1, los: false, effects: [{ push: 2 }], note: 'Diagonales comprises. Sans effet sur un ennemi que rien ne déplace.' },
  'Azrok|Double détente': {
    target: 'enemy', range: 'DIST', multi: 2, multiSame: true, multiDice: [4, 3], effects: [{ strike: { kind: 'ranged' } }],
    note: 'Deux jets séparés, chacun avec sa défense. Une seule cible choisie : elle reçoit les deux tirs. 4 puis 3 dés, quels que soient ses dés de tir.',
  },
  'Azrok|Gueule de l\'enfer': {
    target: 'cell', range: 2, area: { shape: 'cone', length: 2, width: 3, affects: 'all', blast: 1, recoil: 1 },
    effects: [{ dmg: 2 }, { cond: 'Brûlure', chance: 3 }],
    note: 'On vise une case droit devant lui pour donner la direction. Tous les héros de la zone sont repoussés d\'1 case dans le sens du tir, alliés compris ; lui recule d\'1 case dans l\'autre sens.',
  },
  'Mouza|Aura protectrice': { passive: 'auraProtectrice' },
  'Mouza|Étincelle': { passive: 'etincelle', note: 'Critique sur 5+ (cumulable avec les autres bonus de critique).' },
  'Mouza|Saut du pétard': {
    target: 'enemy', range: 4, los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee' } }, { engage: true }],
    note: 'Bondit au contact (ignore l\'engagement), puis attaque au CàC.',
  },
  'Mouza|Griffes de lanterne': { target: 'self', self: [{ next: { dmgOnce: 2, conds: ['Brûlure'] } }], note: 'S\'applique à la prochaine attaque.' },
  'Mouza|Nuage de poudre': { target: 'self', self: [{ disengage: true }, { invisible: true }, MOUV(2)] },

  // ---------------------------------------------------------------- Dévian
  'Hönur|Brise glaciale': { passive: 'briseGlaciale', note: 'Après son déplacement, les ennemis adjacents prennent -4 MOUV. 1 fois par tour.' },
  // Hönur gagne aussi +1D ATT ; si un allié en profite (dans la zone), il gagne en plus +1 DMG par dé réussi.
  'Hönur|Porte étendard': {
    target: 'self', self: [M('ATT', 1)],
    area: { shape: 'radius', r: 3, at: 'self', affects: 'allies', selfIfAllies: [M('DMG_EACH', 1)] }, effects: [M('ATT', 1)],
  },
  'Hönur|Chaud devant': { target: 'self', self: [MOUV(2)] },
  'Hönur|Hurlement barbare': { target: 'self', self: [M('DMG_ONCE', 2)] },
  'Hönur|Donnant donnant': {
    target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraFromTarget: true } }, { dmg: 2 }, { cond: 'Immobilisation' }],
    note: 'Attaque avec ATT + ATT de la cible, puis -2 PV et Immobilisation.',
  },

  'Virgil|Balafre': { target: 'self', self: [{ dmg: 2 }, { next: { dmgOnce: 3, conds: ['Saignement'] } }], note: 'Prochaine attaque : +3 DMG et Saignement.' },
  'Virgil|Perse muraille': { passive: 'perseMuraille', note: 'Au CàC après s\'être déplacé : deux dés de défense adverses sont ignorés.' },
  'Virgil|Mutilation': { target: 'self', self: [{ dmg: 1 }, { next: { dmgOnce: 2 } }] },
  'Virgil|Paix intérieure': { target: 'self', self: [M('ATT', 1), M('DMG_ONCE', 1), { cond: 'Immobilisation' }], note: 'L\'immobilisation s\'applique à Virgil.' },
  'Virgil|Bond dévastateur': {
    target: 'enemy', range: 4, los: false, leap: 'toTarget',
    area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, MOUV(-4)],
  },

  'Frigg|Mauvais présage': { target: 'enemy', range: 'DIST', moveTarget: 4, effects: [{ cond: 'Epuisement' }] },
  'Frigg|Purgatoire': { target: 'allyOrSelf', range: 'DIST', moveTarget: 2, effects: [{ cleanse: 2 }] },
  'Frigg|Dormez!': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Immobilisation' }, { cond: 'Epuisement' }] },
  'Ulf|Un-deux': { passive: 'unDeux' },
  'Ulf|Poings glacés': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Immobilisation', chance: 3 }], note: '1D6 : sur 3+, la cible est immobilisée.' },
  'Ulf|Uppercut givré': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, pushOnHit: 2 } }, MOUV(-2)] },
  'Ulf|L\'heure du gel': { target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'enemies' }, effects: [{ dmg: 3 }, { cond: 'Immobilisation' }] },
  // Snaer : la panthère des neiges, assassin. Il frappe, disparaît et se retire.
  'Snaer|Patte de velours': { passive: 'patteDeVelours', note: 'Attaque de base ou compétence, pendant son activation. Le déplacement gratuit vaut même engagé. Il ne devient pas invisible s\'il porte la bannière ou s\'il a été débusqué.' },
  'Snaer|Crocs de givre': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee' } }, MOUV(-2)], note: 'Le malus tombe même si l\'attaque est parée.' },
  'Snaer|Lames au venin': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', condOnHit: 'Poison' } }] },
  'Snaer|Saut des cimes': {
    target: 'freeCell', range: 4, los: false, leap: 'cell',
    area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Immobilisation', chance: 4 }],
    note: 'Bond (ignore les obstacles) ; un dé par ennemi au contact de sa case d\'arrivée.',
  },
  'Snaer|Tempête blanche': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }, { cond: 'Aveuglement' }], self: [{ invisible: true }],
  },
  'Stig|Rage des dieux': { passive: 'rageDesDieux' },
  'Stig|Morsure du gel': { target: 'enemy', range: 3, effects: [{ dmg: 1 }, MOUV(-3)] },
  'Stig|Fauchaison': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ strike: { kind: 'melee' } }] },
  'Stig|Mort blanche': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, ignoreArmor: true, healOnKill: 3 } }] },
  'Frigg|Chant envoutant': { target: 'enemy', range: 'DIST', moveTarget: 'MOUV', effects: [], note: 'Vous déplacez la cible (jusqu\'à votre MOUV).' },

  'Grim|Aveugle au présent': { passive: 'aveugleAuPresent', note: 'Aveuglement et immobilisation ne prennent jamais sur lui.' },
  'Grim|Œil d\'Urd': {
    target: 'other', range: 'DIST', rewind: true, enemyCost: 3,
    note: '2 PE sur un allié, 3 PE sur un ennemi. La case du début du tour de jeu doit être libre ; le héros quitte son corps à corps. Inébranlable y résiste.',
  },
  'Grim|Œil de Skuld': { target: 'enemy', range: 'DIST', effects: [{ foreseen: true }], note: 'Un dé raté relancé par attaque, de base ou par compétence, quel que soit l\'attaquant.' },
  'Grim|Déjà-vu': {
    target: 'enemy', range: 'DIST', dejaVu: 3,
    note: 'Compte la dernière attaque (jet de dés) qui lui a retiré de l\'armure ou des PV pendant ce tour de jeu. Dégâts directs, sans jet.',
  },
  'Grim|Cercle des Nornes': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies', allies: [{ ...M('DEF', 1), until: 'tdj' }, { norns: true }] },
    effects: [{ dmg: 2 }],
    note: 'Les alliés dans le cercle au moment du lancer gardent le bonus jusqu\'à la fin du tour de jeu, même s\'ils en sortent.',
  },
  'Ymir|Muraille de stalagmites': {
    target: 'self', stalagmites: true,
    note: 'Une stalagmite sur chaque case libre autour de lui (diagonales comprises) : 1 PV, bloque le passage (sauf pour Ymir), pas la vue ; elles fondent après 2 tours de jeu (celui de la pose et le suivant). Tant qu\'il en reste une à son contact : tirs et magie qui le visent à la moitié de leurs dés, arrondie au supérieur (6 dés → 3, 7 dés → 4).',
  },
  'Ymir|Chute de stalactites': {
    target: 'enemy', range: 2, los: false, multi: 2, coldBlood: true, effects: [{ dmg: 2 }, { cond: 'Immobilisation' }],
    note: 'Jusqu\'à 2 ennemis à 2 cases ou moins, sans ligne de vue.',
  },
  'Ymir|Runes de givre': { passive: 'runesDeGivre', note: '+1 ARMURE par stalagmite encore debout à son contact.' },
  'Ymir|Sang glacé': { passive: 'sangGlace', note: '+2 PV par ennemi immobilisé par ses stalactites.' },
  'Ymir|Poings de glace': { target: 'self', self: [{ ...M('CRIT_DMG', 2, 'melee'), until: 'tdj' }], note: '+2 DMG par critique au corps à corps, jusqu\'à la fin du tour de jeu.' },

  // ---------------------------------------------------------------- Nécro
  // Amanda (vampire tireuse d'élite).
  'Amanda|Ligne de mire': { passive: 'ligneDeMire', note: 'Vaut pour son attaque à distance et ses compétences de tir (Souffle retenu, Veillée funèbre). Flamme témoin et Pluie de cire ne sont pas des tirs.' },
  'Amanda|Sang-froid': { passive: 'sangFroid', note: 'Distance comptée diagonales comprises, au moment du tir.' },
  'Amanda|Mèche courte': { target: 'freeCell', range: 2, los: false, leap: 'cell', note: 'Compte comme un déplacement pour Souffle retenu.' },
  'Amanda|Flamme témoin': { target: 'enemy', range: 'DIST', effects: [{ mark: true }] },
  'Amanda|Pluie de cire': {
    target: 'cell', range: 5, los: false, pits: 3, rain: 2,
    effects: [{ dmg: 1 }, { ...MOUV(-2), until: 'tdj+1' }],
    note: 'De 1 à 3 zones : on choisit la case du coin de chaque zone, qui couvre 2 × 2 cases. Les zones peuvent se chevaucher.',
  },
  'Amanda|Souffle retenu': { target: 'enemy', range: 'DIST', still: true, effects: [{ strike: { kind: 'ranged', plantedDice: 2 } }], note: 'Ne se lance que si elle ne s\'est pas déplacée (ni marche ni Mèche courte) pendant son activation.' },
  'Amanda|Veillée funèbre': { target: 'enemy', range: 'DIST', effects: [{ strike: { kind: 'ranged', dice: 3, critMin: 3, healPerCrit: 1 } }], note: 'Toujours 3 dés, quels que soient ses dés de TIR ; critique sur 3+.' },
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

  // Félix : le nécromancien. Ses invocations sont des pièces sur le plateau (voir MINIONS, core.js).
  'Félix|Cortège': { passive: 'cortege', note: 'Revenants et goule restent à 2 cases ou moins de Félix : s\'il s\'éloigne, ils le rejoignent. On replace un revenant sur une case libre au contact de Félix, la goule à 2 cases ou moins ; le Charnier marche de 4 cases, sauf s\'il est engagé. Les invocations ne rapportent ni XP ni point, ne se soignent pas et tombent toutes avec lui.' },
  'Félix|Levée des morts': { target: 'self', summon: 'revenant', afterRun: true, note: 'Les revenants sortent sur les cases libres les plus proches de lui. Ils peuvent attaquer et se replacer dès ce tour.' },
  'Félix|Renvoi': { target: 'self', dismiss: true, afterRun: true, note: 'Une fois par activation.' },
  'Félix|Goule': { target: 'freeCell', range: 2, los: false, summon: 'goule', afterRun: true },
  'Félix|Charnier': { target: 'freeCell', range: 2, los: false, summon: 'charnier', afterRun: true },
  'Herni|Grognement': { passive: 'grognement', note: 'Après sa première attaque au CàC du tour : +1D DEF jusqu\'à la fin du tour de jeu.' },
  'Herni|Croc de chaîne': {
    target: 'enemy', range: 4, los: false, blindCheck: true, effects: [{ pull: 'around' }, { engage: 'contact' }, { cond: 'Saignement' }],
    note: 'Sans ligne de vue. La cible arrive sur la case libre la plus proche autour d\'Herni ; les deux sont engagés.',
  },
  'Herni|Ventre spectral': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' },
    effects: [{ pullBy: 1 }, MOUV(-3), { dmg: 1 }], note: 'Ennemis à 2 cases (distance de déplacement) : attirés d\'1 case vers Herni, -3 MOUV et -1 PV.',
  },
  'Herni|Hachoir': {
    target: 'self', self: [{ next: { critMin: 5, critBonus: 1 } }],
    note: 'Bonus préparé pour sa prochaine attaque au CàC : critique sur 5+ et +1 DMG par critique. Ce n\'est pas une attaque en plus.',
  },
  'Herni|Festin d\'âmes': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', ignoreArmor: true, healOnCrit: 4 } }] },

  'Slam|Fracas': { passive: 'fracas', note: 'Critique au CàC : Immobilisation aux ennemis sur 3×3 autour de la cible.' },
  'Slam|Ruée': {
    target: 'enemy', range: 'MOUV', los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee' } }, { engage: true }],
    exclusive: 'assaut', note: 'Charge à portée de MOUV (ignore l\'engagement), puis attaque au CàC. ' + SLAM_ASSAUT,
  },
  'Slam|Tourbillon rouillé': {
    target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ strike: { kind: 'melee' } }],
    exclusive: 'assaut', note: SLAM_ASSAUT,
  },
  'Slam|Exécution': {
    target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 3, critMin: 5 } }],
    exclusive: 'assaut', note: '+3D ATT, critique sur 5+. ' + SLAM_ASSAUT,
  },

  'Philipp|Âme en paix': { passive: 'amePaisible', note: 'Ignore toutes les conditions (pas les déplacements forcés ni les malus de dés). +1 PV au début de chacune de ses activations.' },
  'Philipp|Dard spectral': { target: 'enemy', range: 'DIST', effects: [{ dmg: 1 }, { cond: 'Immobilisation', chance: 5 }] },
  'Philipp|Essaim d\'aiguillons': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'enemies' },
    effects: [{ dmg: 2 }],
  },
  'Philipp|Clouage d\'âme': { target: 'enemy', range: 'DIST', effects: [{ dmg: 2 }, { cond: 'Immobilisation', turns: 1 }] },

  'Oktav|Lanterne du veilleur': { passive: 'lanterneVeilleur', note: 'Alliés à 1 case (diagonales comprises), Oktav exclu : +3 PV au maximum et au compteur, Aveuglement ignoré. Les 3 PV repartent quand l\'allié sort de la zone (jamais sous 1 PV).' },
  'Oktav|Fosse': { target: 'freeCell', range: 2, los: false, pit: 5, pits: 3, xp: 1, note: 'Cases libres, pas forcément voisines. Obstacles bas, indestructibles.' },
  'Oktav|Coup de pelle': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 1, pushOnHit: 2 } }] },
  'Oktav|Mise en terre': { target: 'enemy', range: 3, los: false, bury: true, effects: [{ dmg: 4 }, { cond: 'Immobilisation' }], note: 'La cible doit être voisine d\'une fosse (diagonales comprises) ; la fosse la plus proche d\'elle est comblée.' },
  // ---------------------------------------------------------------- Hexapoda
  'Akito|Mandibules': { passive: 'mandibules', note: 'Chaque critique de ses attaques fait saigner la cible, sans jet.' },
  'Akito|Rempart': {
    target: 'ally', range: 99, los: false, effects: [{ rempart: true }],
    note: 'Jet de 1D6 à chaque attaque ennemie (pas les compétences), jusqu\'à la fin du tour de jeu ; l\'allié peut être n\'importe où.',
  },
  'Akito|Étau': { target: 'self', self: [M('ATT', 'BASE')], note: 'ATT doublée (6D) jusqu\'à la fin du tour.' },
  'Akito|Yorikiri': { target: 'enemy', range: 'CAC', effects: [{ push: 3 }, { dmg: 2 }, { cond: 'Immobilisation' }] },

  'Ernest|Insensible au charme': { passive: 'insensibleCharme', note: 'Aucun ennemi ne peut l\'attirer, le repousser ni le déplacer.' },
  'Ernest|Morsure putride': { passive: 'morsurePutride', note: 'Un dé d\'attaque à 5+ et l\'attaque blesse : poison.' },
  'Ernest|Galopade': { target: 'self', self: [{ disengage: true }, MOUV(3)] },
  'Ernest|Galerie d\'os': { target: 'freeCell', range: 4, los: false, leap: 'cell', teleport: true, note: 'Ressort sur une case libre à 4 cases au plus, même engagé.' },
  'Ernest|Ronge-os': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 1, ignoreArmor: true } }] },

  'Shinzu|Pattes collantes': { passive: 'pattesCollantes', note: 'Quand un ennemi à son contact s\'éloigne (marche, poussée, compétence…), son joueur choisit si elle le suit : elle se pose gratuitement à son contact. 1 fois par tour.' },
  'Shinzu|Vol stationnaire': { target: 'self', self: [MOUV(2), { fly: true }], note: '+2 MOUV ; elle vole par-dessus héros et obstacles jusqu\'à la fin de son activation.' },
  'Shinzu|Toujours dans les pattes': {
    target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' },
    effects: [MOUV(-3), { pe: -1 }], note: 'Chaque ennemi à 2 cases ou moins : -3 MOUV, et son équipe perd 1 PE.',
  },
  'Shinzu|Sasumata': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 1, condOnHit: 'Immobilisation' } }] },
  'Shinzu|Coup d\'aiguillon': {
    target: 'enemy', range: 'CAC', effects: [{ dmg: 2 }, M('DIST', 'HALF')],
    note: 'Ennemi à portée de CàC : -2 PV, et sa DIST tombe à la moitié arrondie au supérieur jusqu\'à la fin de sa prochaine activation.',
  },

  'Jindo|Pas feutré': { passive: 'pasFeutre', note: 'Après chacune de ses attaques, 2 cases de déplacement gratuit ; engagée, elle quitte le corps à corps sans PE ni riposte.' },
  'Jindo|Moulinet': { target: 'self', self: [M('ATT', 1)] },
  'Jindo|Embuscade': { target: 'enemy', range: 4, los: false, leap: 'toTarget', self: [M('DMG_ONCE', 2, 'melee')], note: 'Bond au contact d\'un ennemi à 4 cases ou moins, puis +2 DMG sur sa prochaine attaque au CàC du tour.' },
  'Jindo|Plein cœur': { target: 'enemy', range: 'CAC', maxPv: 4, effects: [{ ko: true }], note: 'Seulement sur un ennemi au contact à 4 PV ou moins : il est mis KO, quelle que soit son armure.' },

  'Wagu|En boule': { passive: 'enBoule', note: 'Les malus de MOUV ne le touchent pas (l\'Immobilisation, si).' },
  'Wagu|Précision chirurgicale': {
    target: 'other', range: 3, oncePerTarget: true, effects: [{ surgical: true }],
    note: 'Un héros à 3 cases ou moins. Sur 3+ : -1D DEF à un ennemi, +1D DEF à un allié, jusqu\'à la fin de la partie. Une fois réussie, plus jamais sur le même héros.',
  },
  'Wagu|Fumigène': { target: 'enemy', range: 'CAC', effects: [{ cond: 'Aveuglement' }], self: [{ bonusMove: 3 }], note: 'Puis 3 cases de déplacement gratuit, même engagé (il quitte le corps à corps sans PE).' },
  'Wagu|Nodachi': {
    target: 'cell', range: 1, area: { shape: 'line', length: 3, affects: 'enemies' },
    effects: [{ strike: { kind: 'melee' } }], note: 'Ligne de 3 cases devant lui, dans la direction de la case visée : une attaque au CàC contre chaque ennemi.',
  },
  'Wagu|Cornes du bœuf': { target: 'self', self: [M('CRIT', 2)], note: 'Critiques sur 4+ jusqu\'à la fin du tour.' },

  'Sono|Poudre d\'écailles': { passive: 'poudreEcailles', note: 'Blessé au corps à corps : 1D6, sur 4+ l\'attaquant est aveuglé.' },
  'Sono|Lanterne': { target: 'self', self: [M('DIST', 2), M('SORT', 1)] },
  'Sono|Poussière dorée': { target: 'enemy', range: 'DIST', effects: [{ dmg: 1 }, { cond: 'Aveuglement', chance: 3 }], note: 'Le PV est perdu à coup sûr ; l\'aveuglement se joue sur 1D6, réussi sur 3+.' },
  'Sono|Danse de la lune': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 3, affects: 'enemies' },
    effects: [{ dmg: 3 }, { cond: 'Epuisement' }],
  },
  'Sono|Pluie d\'écailles': {
    target: 'cell', range: 'DIST', area: { shape: 'square', size: 2, affects: 'all' },
    effects: [{ dmg: 1 }], note: 'Zone 2×2 visée ; touche alliés comme ennemis (pas Sono lui-même).',
  },
  'Hotaru|Signal': { target: 'enemy', range: 'DIST', effects: [{ mark: true }], note: 'Jusqu\'à la fin du tour de jeu : plus d\'invisibilité, et +1D ATT pour ses alliés contre lui.' },
  'Hotaru|Faux signal': { target: 'enemy', range: 3, effects: [{ pullBy: 3 }] },
  'Hotaru|Éclair': { target: 'self', area: { shape: 'radius', r: 4, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement' }] },
  'Hotaru|Synchronie': {
    target: 'self',
    area: {
      shape: 'radius', r: 'DIST', at: 'self', affects: 'allies',
      selfIfAllies: SYNC, bonusIfCount: { n: 2, self: true, effects: [{ ...M('DMG_ONCE', 1), until: 'tdj' }] },
    },
    effects: SYNC,
    note: 'Au moins un allié à portée : ses alliés à portée et Hotaru gagnent +1D en ATT (tir compris), SORT et DEF jusqu\'à la fin du tour de jeu. Deux alliés : en plus, +1 DMG sur un dé réussi à chaque attaque.',
  },
  'Hotaru|Feu des lucioles': {
    target: 'enemy', range: 'DIST', glow: { heal: 2 },
    note: 'Dégâts directs, sans armure : 1 PV par état différent de la cible (chaque condition, plus chaque bonus et chaque malus de caractéristique, un par caractéristique et par sens). Un état cumulé (deux saignements, une malédiction à plusieurs charges) ne compte qu\'une fois. Ne comptent pas : l\'engagement et les autres états d\'information, ni les auras passives de groupe (étoiles, Cadence, totems, saison, cycle de l\'oiseau). Hotaru récupère +2 PV.',
  },
  'Hotaru|Toxines': { passive: 'toxines', note: 'Un ennemi qui la blesse au corps à corps est empoisonné.' },
  // Kumado (punaise, acteur de kabuki).
  'Kumado|Aragoto': { passive: 'aragoto', note: 'Sans déplacement (ni marche ni Trappe de scène) pendant son activation : +1D à ses attaques à distance.' },
  'Kumado|Éventail de scène': { target: 'self', self: [M('DEF', 1)] },
  'Kumado|Trappe de scène': { target: 'freeCell', range: 3, los: false, leap: 'cell', teleport: true, note: 'Téléportation : ignore les obstacles et quitte le corps à corps.' },
  'Kumado|Mie': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Epuisement' }] },
  'Kumado|Jet corrosif': { target: 'enemy', range: 'DIST', effects: [{ strike: { kind: 'ranged', critConds: ['Poison', 'Brûlure'] } }] },
  'Kumado|Nuage de punaise': { target: 'cell', range: 4, area: { shape: 'line', length: 4, affects: 'enemies' }, effects: [{ dmg: 2 }, { cond: 'Brûlure' }] },
  // Mitsuki (reine abeille au miroir de bronze) : elle tient le terrain par le miel et la lumière.
  'Mitsuki|Vol de la reine': { passive: 'volDeLaReine', note: 'Elle traverse héros et décors et finit sur une case libre ; elle reste soumise à l\'engagement. Avec la bannière, elle marche comme tout le monde.' },
  'Mitsuki|Gelée royale': { passive: 'geleeRoyale', note: 'Une de ses nappes de miel, au début de son activation.' },
  'Mitsuki|Miel': {
    target: 'cell', range: 'DIST', los: false, area: { shape: 'square', size: 2, affects: 'none' }, honey: { max: 2, mouv: -2 }, afterRun: true,
    note: 'Le miel ne gêne ni le passage ni la vue. Un ennemi n\'est englué qu\'une fois à la fois : le malus dure jusqu\'à la fin de sa prochaine activation. Un héros qui vole ou se téléporte n\'est pris que s\'il se pose dedans.',
  },
  'Mitsuki|Reflet': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Aveuglement', chance: 3 }] },
  'Mitsuki|Alvéole': {
    target: 'enemy', range: 'DIST', effects: [{ cond: 'Immobilisation', chance: 4, honeyChance: 2 }],
    note: 'Un seul dé. Dans le miel de Mitsuki ou d\'une autre reine de son camp, il suffit d\'un 2.',
  },
  'Mitsuki|Soleil levant': {
    target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'enemies', los: true }, effects: [{ cond: 'Aveuglement' }, { dmg: 1 }],
    note: 'Le décor coupe la lumière ; les héros, non.',
  },
  // ---------------------------------------------------------------- Zamba
  // Bogo : le rempart au bouclier.
  'Bogo|Pique-bœufs': { passive: 'piqueBoeufs', note: 'Le plus ancien de ses états part au début de son activation.' },
  'Bogo|Peau de bête': { passive: 'peauDeBete', note: 'Alliés à 1 case de lui, diagonales comprises ; lui-même n\'en profite pas.' },
  'Bogo|Défi': { target: 'enemy', range: 4, effects: [{ defi: true }], note: 'Attaque de base au corps à corps et compétences de corps à corps ; les tirs et les sorts restent libres.' },
  'Bogo|Coup de tête': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { push: 1 }, { cond: 'Immobilisation' }], note: '« Étourdi » : traduit par l\'état Immobilisation.' },
  'Bogo|Troupeau': {
    target: 'cell', range: 4, area: { shape: 'line', length: 4, stopAtWall: true, affects: 'all' }, chargeLine: true,
    effects: [{ dmg: 2 }], note: 'La ligne s\'arrête au premier décor. Les héros ne sont pas déplacés.',
  },

  // Kifaru : le bélier aux poings américains.
  'Kifaru|Cuir tanné': { target: 'self', self: [{ tan: { need: 5, max: 6 } }], afterRun: true, note: 'Une fois par activation. L\'armure gagnée et son maximum restent jusqu\'à la fin de la partie ; à 6 d\'armure, la compétence ne se lance plus.' },
  'Kifaru|Gauche-droite': { passive: 'gaucheDroite', note: 'Un dé raté relancé à chaque attaque au corps à corps, de base ou par compétence.' },
  'Kifaru|Coup de corne': { target: 'enemy', range: 'CAC', armoredOnly: true, effects: [{ strike: { kind: 'melee', ignoreArmor: true } }], note: 'Seulement contre un ennemi qui a encore de l\'armure.' },
  'Kifaru|Charge': {
    target: 'enemy', range: 5, straight: true, leap: 'toTarget', effects: [{ strike: { kind: 'melee', perRun: 2 } }],
    note: 'La cible doit être en ligne droite (rang, colonne ou diagonale), en vue. Le bonus s\'ajoute si l\'attaque passe.',
  },
  'Kifaru|Séisme': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'all' }, effects: [{ dmg: 2 }, MOUV(-2)], note: 'À 2 cases ou moins de lui, alliés compris.' },

  // Takouba : la duelliste.
  'Takouba|Charognarde': { passive: 'charognard', note: '+1D ATT contre un ennemi à la moitié de ses PV ou moins.' },
  'Takouba|Ricanement': { passive: 'ricanement', note: 'Critiques de ses attaques de base et de ses compétences, sur un même ennemi, pendant une même activation.' },
  'Takouba|Duel': { target: 'enemy', range: 4, effects: [{ duel: true }], note: 'Vaut pour toutes leurs attaques. Un nouveau duel remplace le précédent.' },
  'Takouba|Vent de sable': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement' }] },
  'Takouba|Estocade': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, moveOnCrit: true } }], note: 'Sur un critique : un déplacement gratuit de sa MOUV, même engagée.' },

  // Dzata : la traqueuse.
  'Dzata|Proie': { passive: 'proie', note: 'Une seule proie pour toute la partie, même si elle tombe.' },
  'Dzata|Hautes herbes': { target: 'self', self: [{ invisible: true }] },
  'Dzata|Bond': {
    target: 'freeCell', range: 3, los: false, leap: 'cell',
    area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }, { cond: 'Saignement', chance: 4 }],
    note: 'Bond (ignore les obstacles) ; chaque ennemi adjacent à l\'arrivée perd 1 PV, puis 1D6 : sur 4+, il saigne.',
  },
  'Dzata|Sagaie': {
    target: 'enemy', range: 8, rest: 1, effects: [{ strike: { kind: 'ranged', dice: 'ATT' } }],
    note: 'Une attaque à distance, lancée avec ses dés d\'ATT. Elle ne peut pas la relancer au tour de jeu suivant.',
  },
  'Dzata|Mise à mort': { target: 'enemy', range: 'CAC', preyOnly: true, effects: [{ strike: { kind: 'melee', critMin: 4 } }], note: 'Critique sur 4, 5 et 6.' },

  // Kito : le voltigeur.
  'Kito|Oreilles dressées': { passive: 'oreillesDressees', note: 'Il peut viser et attaquer un ennemi invisible à 2 cases ou moins.' },
  'Kito|Moulinet': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ strike: { kind: 'melee' } }], note: 'Un jet d\'attaque par ennemi.' },
  'Kito|Voltige': { target: 'enemy', range: 1, vault: true, effects: [{ strike: { kind: 'melee', extraDice: 1 } }], note: 'La case de l\'autre côté de la cible doit être libre.' },
  'Kito|Lance tournoyante': {
    target: 'cell', range: 3, area: { shape: 'line', length: 3, affects: 'enemies' }, effects: [{ dmg: 1 }, { cond: 'Saignement' }],
  },
  'Kito|Cyclone': {
    target: 'cell', range: 3, area: { shape: 'line', length: 3, stopAtWall: true, affects: 'enemies' }, chargeLine: true,
    effects: [{ strike: { kind: 'melee' } }], note: 'Un jet d\'attaque par ennemi sur la ligne, qui s\'arrête au premier décor.',
  },

  // Sobek : le crocodile du Nil, guerrier d'embuscade.
  'Sobek|Point d\'eau': {
    target: 'cell', range: 3, los: false, area: { shape: 'square', size: 2, affects: 'none' }, pond: true, afterRun: true,
    note: 'Une seule mare à la fois, qui reste jusqu\'à ce qu\'il en creuse une autre. Elle ne gêne ni le passage ni la vue. Sur une de ses cases, Sobek ne reçoit aucun nouvel état ; ceux qu\'il subit déjà restent.',
  },
  'Sobek|Eaux troubles': { target: 'self', self: [{ invisible: true }] },
  'Sobek|Embûche': {
    target: 'enemy', range: 3, leap: 'toTarget', ambush: true,
    effects: [{ strike: { kind: 'melee', dice: 3, critMin: 4, critBonus: 1, critConds: ['Saignement'] } }],
    note: 'Il doit avoir été invisible au début du tour de jeu et l\'être resté jusqu\'à son activation. Il bondit par-dessus les obstacles et retombe au contact de la cible. 3 dés, quels que soient ses bonus d\'ATT.',
  },
  'Sobek|Roulade de la mort': {
    target: 'enemy', range: 'CAC', toss: true, effects: [{ toss: true }, { dmg: 2 }],
    note: 'La case opposée à la cible, de l\'autre côté de Sobek, doit être libre. Inébranlable et Insensible au charme y résistent : la cible ne bouge pas mais perd ses 2 PV.',
  },

  // Bok : l'archer coureur.
  'Bok|Tir en course': { passive: 'tirEnCourse', note: 'Après son attaque à distance de base, s\'il a déjà marché : un second déplacement des cases de MOUV qu\'il lui reste.' },
  'Bok|Cornes': { passive: 'cornes', note: 'Attaque au corps à corps entièrement parée ou ratée.' },
  'Bok|Flèche barbelée': { target: 'enemy', range: 'DIST', effects: [{ strike: { kind: 'ranged', condOnHit: 'Saignement' } }] },
  'Bok|Ruade': { target: 'enemy', range: 'CAC', effects: [{ push: 2 }] },
  'Bok|Volée': { target: 'enemy', range: 'DIST', multi: 3, effects: [{ dmg: 1 }] },

  // Drill : le sorcier aux osselets.
  'Drill|Osselets': { passive: 'osselets', note: 'Le dé est lancé au moment de payer. Sur 1, il paie 1 PE de plus si son équipe l\'a.' },
  'Drill|Rassemblement': { target: 'ally', range: 6, los: false, moveTarget: 'caster', note: 'L\'une des 8 cases autour de Drill.' },
  'Drill|Grimace': { target: 'enemy', range: 'DIST', effects: [{ next: { att: -1 } }], note: 'Sa prochaine attaque, quelle qu\'elle soit.' },
  'Drill|Mauvais œil': { target: 'enemy', range: 'DIST', effects: [{ dmg: 2 }, { drum: true }] },
  'Drill|Transe': {
    target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'allies' }, effects: [M('ATT', 1), M('TIR', 1)],
    self: [M('ATT', 1), M('TIR', 1)],
  },

  // ---------------------------------------------------------------- Kosmo (voir kosmo.js et castKosmo, skills.js)
  // `kosmo` : compétence d'étoile, jouée par castKosmo. `starCells` : les cases visées sont des étoiles alliées
  // ('star'), les cases d'un trait ('trait') ou les étoiles reliées à celle où se tient le lanceur ('dash').
  'Vega|Carte du ciel': { passive: 'carteDuCiel', note: 'Deux étoiles en jeu, posées au besoin dans le même tour ; ses étoiles se relient à 6 cases.' },
  'Vega|Étoile de la Lyre': { kosmo: 'star', target: 'freeCell', range: 3, los: false, repeatStar: true },
  'Vega|Compas': { kosmo: 'compas', target: 'freeCell', range: 'DIST', los: false, note: 'L\'étoile alliée la plus proche de la case choisie vient s\'y poser, si elle est dans le carré de 7 × 7 centré sur cette case.' },
  'Vega|Trait de lumière': { kosmo: 'wall', target: 'cell', starCells: 'trait', range: 'DIST', los: false, note: 'Le mur tient jusqu\'à la fin du tour de jeu : les ennemis ne le traversent pas et ne s\'y posent pas.' },
  'Vega|Constellation': { kosmo: 'constellation', target: 'self' },

  'Altaïr|Œil d\'aigle': { passive: 'oeilDAigle', note: '+2 de portée tant qu\'il se tient sur une étoile ou un trait de son équipe.' },
  'Altaïr|Étoile de l\'Aigle': { kosmo: 'star', target: 'freeCell', range: 3, los: false },
  'Altaïr|Flèche filante': { target: 'enemy', range: 'DIST', los: false, effects: [{ strike: { kind: 'ranged' } }] },
  // Ricochet : ni cible ni portée. Il tire autour de toutes les étoiles alliées (2 cases). `confirm` : le bouton montre
  // d'abord la zone, un second clic (ou Entrée) lance.
  'Altaïr|Ricochet': { kosmo: 'ricochet', target: 'self', confirm: true, afterRun: false },
  'Altaïr|Pluie d\'étoiles': {
    kosmo: 'starRain', target: 'cell', range: 'DIST', afterRun: false,
    area: { shape: 'square', size: 3, affects: 'enemies' },
  },

  'Rigel|Pesanteur': { passive: 'pesanteur', note: 'Compté au début de l\'activation de l\'ennemi, dans le carré de 5 × 5 centré sur l\'étoile de Rigel.' },
  'Rigel|Étoile d\'Orion': { kosmo: 'star', target: 'freeCell', range: 3, los: false },
  'Rigel|Attraction': { kosmo: 'attract', target: 'cell', starCells: 'star', range: 'DIST', los: false, afterRun: false, area: { shape: 'square', size: 5, affects: 'enemies' } },
  'Rigel|Répulsion': { kosmo: 'repel', target: 'cell', starCells: 'star', range: 'DIST', los: false, afterRun: false, area: { shape: 'square', size: 5, affects: 'enemies' } },
  'Rigel|Effondrement': { kosmo: 'collapse', target: 'cell', starCells: 'star', range: 'DIST', los: false, afterRun: false, area: { shape: 'square', size: 3, affects: 'enemies' } },

  'Sirius|Passeur': { passive: 'passeur' },
  'Sirius|Étoile du Grand Chien': { kosmo: 'star', target: 'freeCell', range: 3, los: false },
  'Sirius|Portail': { kosmo: 'portal', target: 'allyOrSelf', range: 'DIST', los: false, moveTarget: 'portal' },
  'Sirius|Conjonction': { kosmo: 'conjunction', target: 'other', range: 'DIST', los: false, multi: 2, exact: 2, note: 'Choisissez deux héros, chacun dans la zone de 3 × 3 d\'une étoile alliée différente.' },
  'Sirius|Péage': {
    target: 'cell', range: 'DIST', los: false, area: { shape: 'square', size: 2, affects: 'none' }, toll: true,
    note: 'Barrière de 2 × 2 cases, n\'importe où à portée, jusqu\'à la fin du tour de jeu suivant ; une seule à la fois. Un ennemi qui s\'y trouve à la pose, y entre ou y commence son activation perd 1 PV (une fois par tour de jeu) ; son équipe subit l\'Épuisement (-1 PE) une seule fois par tour, même si plusieurs ennemis passent.',
  },
  'Sirius|Grand passage': { kosmo: 'passage', target: 'cell', starCells: 'star', range: 99, los: false },

  'Mira|Marée': { passive: 'maree' },
  'Mira|Étoile de la Baleine': { kosmo: 'star', target: 'freeCell', range: 3, los: false },
  'Mira|Clair de lune': { kosmo: 'moonlight', target: 'allyOrSelf', range: 'DIST' },
  'Mira|Voile de nuit': { target: 'ally', range: 'DIST', effects: [{ invisible: true }] },
  'Mira|Pleine lune': { kosmo: 'fullMoon', target: 'self', afterRun: false },

  'Deneb|Sillage': { passive: 'sillage' },
  'Deneb|Étoile du Cygne': { kosmo: 'star', target: 'freeCell', range: 3, los: false },
  'Deneb|Filante': { kosmo: 'dash', target: 'cell', starCells: 'dash', range: 99, los: false, teleport: true, afterRun: false },
  'Deneb|Lame de comète': {
    target: 'cell', range: 4, area: { shape: 'line', length: 4, affects: 'enemies' },
    effects: [{ strike: { kind: 'ranged' } }],
  },
  'Deneb|Impact': { kosmo: 'impact', target: 'freeCell', range: 4, los: false, teleport: true, afterRun: false },

  'Algol|Coque': { passive: 'coque', note: 'Sur la première attaque qui le blesse à chaque tour de jeu.' },
  'Algol|Étoile de Méduse': { kosmo: 'star', target: 'freeCell', range: 3, los: false },
  'Algol|Regard fixe': { target: 'enemy', range: 'DIST', effects: [{ cond: 'Immobilisation', chance: 3 }] },
  'Algol|Éclipse': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement' }] },
  'Wezen|Horizon': { passive: 'horizon', note: 'Compte dès qu\'une case de la ligne entre le tireur et sa cible, eux compris, est dans le carré de 3 × 3 du trou noir.' },
  'Wezen|Singularité': { kosmo: 'star', hole: true, target: 'freeCell', range: 3, los: false },
  'Wezen|Absorption': { kosmo: 'absorb', target: 'enemy', range: 'DIST', note: 'Retire les bonus du moment (dés, mouvement, coup préparé), pas ceux acquis pour la partie.' },
  'Wezen|Lentille': { kosmo: 'lens', target: 'self', needsHole: true, afterRun: false, note: 'Pour le tir et l\'attaque de magie des Kosmo alliés.' },
  'Wezen|Point de non-retour': { kosmo: 'noReturn', target: 'self', needsHole: true, afterRun: false, note: 'Marche et course seulement : une compétence peut encore en faire sortir.' },
  'Algol|Implosion': { kosmo: 'blackHole', target: 'cell', starCells: 'star', range: 'DIST', los: false, afterRun: false, area: { shape: 'square', size: 5, affects: 'enemies' } },
  // Compétences de faction (docs/mecaniques-factions.md) : chaque héros de la faction les a, rang I, 1 PE, une fois
  // par tour de jeu pour toute l'armée (`factionOnce`). Clé « *|nom » : voir FACTION_SKILLS et skillDef (skills.js).
  '*|Courant marin': {
    // Le sens se choisit comme une variante (barre d'action, ou clic sur une des quatre bandes au sol) : `dir`.
    // `currentRadius` : les Nalga alliés à 4 cases ou moins du lanceur sont emportés avec lui, de `current` cases.
    current: 3, currentRadius: 4, currentZones: true, pickHint: 'Choisissez le sens du courant', factionOnce: true, afterRun: false,
    variants: [[1, 0], [-1, 0], [0, 1], [0, -1]].map((dir) => ({ label: 'Courant', detail: 'Lui et les Nalga à 4 cases ou moins avancent de 3 cases', target: 'self', dir })),
    note: 'Le lanceur et chaque Nalga allié à 4 cases ou moins de lui avancent de 3 cases dans le sens choisi, sans MOUV, arrêtés par un obstacle ou un héros. Le joueur choisit, allié par allié, qui il emmène.',
  },
  '*|Plaque de givre': {
    target: 'cell', range: 3, los: false, area: { shape: 'square', size: 2, affects: 'none' }, frost: { mouv: -2 }, factionOnce: true, afterRun: true,
    note: 'Jusqu\'à la fin du tour de jeu suivant. Un ennemi qui y entre ou y commence son activation a -2 MOUV (jusqu\'à la fin de sa prochaine activation, une fois à la fois).',
  },
  // D'ombre en ombre (Shado) : gratuite, une fois par activation et par héros (`shadowSteps`, shado.js), pas par armée.
  '*|D\'ombre en ombre': {
    target: 'freeCell', range: 6, los: false, leap: 'cell', teleport: true, shadowStep: true, repeatable: true, afterRun: true,
    note: 'Debout dans une nappe d\'ombre de son équipe (ou contre Pashmak), il ressort dans une autre nappe libre à 6 cases ou moins. Téléportation : il quitte le corps à corps. Une nappe où se tient un héros est fermée.',
  },
  '*|Sprit gardien': {
    target: 'freeCell', range: 1, los: false, sprits: 1, spritKinds: ['pierre', 'boue'], factionOnce: true,
    note: '1 Sprit (pierre ou boue) sur une case libre du carré 3×3 autour du lanceur ; explosion 3×3 : pierre +1 armure aux alliés, -1 armure aux ennemis ; boue +1 MOUV aux alliés, -1 MOUV aux ennemis.',
  },

  // ---------------------------------------------------------------- Qomirs (13e faction) : le quipu, voir qomirs.js
  // Champs propres : knot (nœud noué en plus du bleu), blood (PV versés par Killari), needKnots, recolor, quipuBurst,
  // sunCount, tieAllies, refresh, capacocha. Les offrandes (premier passif de chacun) sont dans OWN_OFFERING.
  'Rumi|Mur de Sacsayhuamán': { passive: 'offrandeMur', note: 'Offrande rouge, bleu, vert : elle part quand son déplacement noue le troisième nœud.' },
  'Rumi|Jade épais': { passive: 'jadeEpais', note: 'Tant qu\'il lui reste au moins 1 point d\'armure.' },
  'Rumi|Provocation': { target: 'enemy', range: 4, effects: [{ defi: true }], note: 'Attaque de base au corps à corps et compétences de corps à corps ; les tirs et les sorts restent libres.' },
  'Rumi|Coup de masse': { target: 'enemy', range: 'CAC', effects: [{ dmg: 2 }, { push: 2 }] },
  'Rumi|Terrasse': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ dmg: 1 }, MOUV(-2)] },

  'Yupanki|Six perles': { passive: 'sixPerles', note: 'Son quipu garde six nœuds ; une offrande n\'en dénoue que trois. Son offrande à lui, Les Lames d\'Inti : rouge, bleu, rouge.' },
  'Yupanki|Tumis jumeaux': { passive: 'tumisJumeaux', note: 'L\'ennemi sur la case juste derrière lui, à l\'opposé de la cible : un second jet d\'attaque.' },
  'Yupanki|Fil rouge': {
    target: 'self', afterRun: true, pickHint: 'Son dernier nœud devient…',
    variants: [['R', 'Rouge', 'Inti : une attaque'], ['V', 'Vert', 'Pachamama : un déplacement'], ['B', 'Bleu', 'Illapa : une compétence']]
      .map(([recolor, label, detail]) => ({ label, detail: `Son dernier nœud devient ${label.toLowerCase()} (${detail}).`, recolor })),
    note: 'Choisissez la couleur : son dernier nœud la prend, puis le nœud bleu de la compétence se noue derrière lui.',
  },
  'Yupanki|Demi-lune': { target: 'self', area: { shape: 'radius', r: 'CAC', at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }], knot: 'R', note: 'Noue un nœud bleu, puis un rouge.' },
  'Yupanki|Le Compte est bon': { target: 'self', needKnots: 6, quipuBurst: true, note: 'Ennemis à 2 cases ou moins : 1 PV par couleur différente parmi ses six nœuds, puis ils reculent d\'une case. Le quipu est vidé ; aucune offrande ne part.' },

  'Wayra|Vent des cimes': { passive: 'offrandeVent', note: 'Offrande rouge, vert, rouge : elle part quand son tir noue le troisième nœud.' },
  'Wayra|Pied sûr': { passive: 'tirEnCourse', note: 'Après son attaque à distance de base, si elle a déjà marché : un second déplacement des cases de MOUV qu\'il lui reste.' },
  'Wayra|Crachat': { target: 'enemy', range: 4, effects: [{ cond: 'Aveuglement' }] },
  'Wayra|Bolas': { target: 'enemy', range: 5, effects: [{ dmg: 1 }, { cond: 'Immobilisation' }] },
  'Wayra|Grêle de pierres': { target: 'cell', range: 5, area: { shape: 'square', size: 3, affects: 'enemies' }, effects: [{ dmg: 2 }] },

  'Tuta|Nuit sans lune': { passive: 'offrandeNuit', note: 'Offrande vert, rouge, vert : elle part quand son déplacement noue le troisième nœud.' },
  'Tuta|Obsidienne': { passive: 'obsidienne', note: 'Attaque de base seulement.' },
  'Tuta|Pas de velours': { target: 'freeCell', range: 1, los: false, leap: 'cell', knot: 'V', afterRun: true, note: 'Noue un nœud bleu, puis un vert.' },
  'Tuta|Coup au cœur': { target: 'enemy', range: 'CAC', effects: [{ strike: { kind: 'melee', extraDice: 2, critMin: 5 } }], note: 'Critique sur 5 et 6.' },
  'Tuta|Éclipse': { target: 'freeCell', range: 3, los: false, leap: 'cell', self: [{ invisible: true }], note: 'Bond (ignore les obstacles), puis il disparaît.' },

  'Willka|Colère d\'Illapa': { passive: 'offrandeColere', note: 'Offrande bleu, bleu, rouge : elle part quand son attaque noue le troisième nœud.' },
  'Willka|Vol court': { passive: 'volCourt', note: 'Il traverse héros et décors et finit sur une case libre ; il reste soumis à l\'engagement.' },
  'Willka|Rayon': { target: 'enemy', range: 6, effects: [{ dmg: 2 }] },
  'Willka|Éblouissement': { target: 'self', area: { shape: 'radius', r: 2, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement' }] },
  'Willka|Inti Raymi': { target: 'self', sunCount: true, note: 'Ennemis à 6 cases ou moins, sans ligne de vue : 1 PV par nœud rouge porté par les Qomirs de son camp, 3 au plus. Les nœuds sont comptés avant le bleu de cette compétence.' },

  'Killari|Faveur de Mama Killa': { passive: 'offrandeFaveur', note: 'Offrande bleu, rouge, bleu : elle part quand sa compétence noue le troisième nœud.' },
  'Killari|Sang versé': { passive: 'sangVerse', note: 'L\'allié visé par la compétence, s\'il est Qomir. Rien sous la Faveur de Mama Killa (aucun sang versé).' },
  'Killari|Libation': { target: 'ally', range: 4, los: false, blood: 1, effects: [{ next: { att: 2 } }], afterRun: true, note: 'Il lui faut plus de 1 PV.' },
  'Killari|Feuilles de coca': { target: 'ally', range: 4, los: false, blood: 2, refresh: true, effects: [{ ...MOUV(2), until: 'tdj' }], afterRun: true, note: 'L\'allié peut se déplacer de nouveau, avec +2 MOUV jusqu\'à la fin du tour. Il lui faut plus de 2 PV.' },
  'Killari|Capacocha': { target: 'ally', range: 4, los: false, blood: 4, capacocha: true, afterRun: true, note: 'Contre les attaques (de base et par compétence). Il lui faut plus de 4 PV.' },

  'Sinchi|Coup de sabot': { passive: 'offrandeSabot', note: 'Offrande bleu, rouge, vert : elle part quand son déplacement noue le troisième nœud.' },
  'Sinchi|Têtu': { passive: 'inebranlable', note: 'Ni repoussé, ni tiré, ni aspiré : il ne perd donc jamais de nœud.' },
  'Sinchi|Lance longue': { target: 'cell', range: 2, area: { shape: 'line', length: 2, affects: 'enemies' }, effects: [{ dmg: 2 }] },
  'Sinchi|Ruade': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { push: 2 }], knot: 'R', note: 'Noue un nœud bleu, puis un rouge.' },
  'Sinchi|Caravane': {
    target: 'enemy', range: 4, straight: true, leap: 'toTarget', effects: [{ dmg: 2 }], tieAllies: 'V',
    note: 'La cible doit être en ligne droite (rang, colonne ou diagonale), en vue. À l\'arrivée, chaque Qomir allié à son contact noue un nœud vert.',
  },

  'Samay|Sommeil de la Terre': { passive: 'offrandeSommeil', note: 'Offrande bleu, bleu, bleu : elle part quand sa troisième compétence de suite noue le nœud.' },
  'Samay|Rêveur': { passive: 'reveur', note: 'Ses trois compétences ignorent les obstacles et les héros sur la ligne.' },
  'Samay|Torpeur': { target: 'enemy', range: 6, los: false, effects: [MOUV(-2), M('ATT', -1)] },
  'Samay|Lianes': { target: 'enemy', range: 5, los: false, effects: [{ dmg: 2 }, { cond: 'Immobilisation' }] },
  'Samay|Songe': { target: 'enemy', range: 6, los: false, effects: [{ cond: 'Epuisement' }, { next: { att: -2 } }], note: 'Épuisement, et -2D à sa prochaine attaque.' },

  // ---------------------------------------------------------------- Shado (docs/faction-shado.md, shado.js)
  // `shadoFx` : effet propre aux Shado, joué après la compétence (shadoAfter). `needsShadow` : depuis une nappe d'ombre.
  'Fanous|Ombre portée': { passive: 'ombrePortee', note: 'À la fin de son activation : l\'allié le plus proche à 3 cases ou moins ; la case derrière lui, sinon la case libre à son contact la plus éloignée de Fanous.' },
  'Fanous|Veilleur': { passive: 'veilleur', note: 'Ils peuvent être visés et ne bloquent plus la marche par surprise.' },
  'Fanous|Mèche baissée': { target: 'ally', range: 5, los: false, effects: [], shadoFx: 'grey', afterRun: true, note: 'Pour l\'adversaire, l\'allié redevient un chat gris.' },
  'Fanous|Feu follet': { target: 'ally', range: 5, effects: [{ heal: 2 }] },
  'Fanous|Lanterne éteinte': { target: 'self', effects: [], shadoFx: 'lantern', note: 'Ses alliés à 3 cases ou moins (pas lui) : chat gris, nappe d\'ombre sous eux, invisibles jusqu\'à leur prochaine activation (ou leur attaque). Le porteur de la bannière ne disparaît pas.' },
  'Pashmak|Paupières closes': { passive: 'paupieresCloses', note: '+1D DEF tant qu\'il ne s\'est pas déplacé pendant ce tour de jeu.' },
  'Pashmak|Grande ombre': { passive: 'grandeOmbre', note: 'Un Shado à son contact peut passer d\'ombre en ombre comme depuis une nappe, et a le coup de la nuit.' },
  'Pashmak|Regard apaisant': { target: 'enemy', range: 4, effects: [{ defi: true }], note: 'Comme une provocation : au corps à corps, la cible ne frappe plus que Pashmak jusqu\'à la fin du tour de jeu.' },
  'Pashmak|Paumes jointes': { target: 'self', self: [{ tempArm: 2 }], shadoFx: 'paumes', note: 'L\'armure tient jusqu\'à la fin du tour de jeu ; la riposte (-1 PV), jusqu\'à sa prochaine activation.' },
  'Pashmak|Méditation': { target: 'ally', range: 6, los: false, swap: true, self: [{ tempArm: 2 }], note: 'Téléportation : les deux héros quittent leurs corps à corps.' },
  'Nakhoun|Griffes de nuit': { passive: 'griffesDeNuit' },
  'Nakhoun|Retour à l\'ombre': { passive: 'retourALOmbre' },
  'Nakhoun|Trois griffes': { target: 'enemy', range: 'CAC', effects: [{ dmg: 1 }, { cond: 'Saignement', chance: 4 }] },
  'Nakhoun|Bond d\'ombre': { target: 'enemy', range: 5, los: false, leap: 'toTarget', teleport: true, needsShadow: true, effects: [{ strike: { kind: 'melee' } }], note: 'Depuis une nappe d\'ombre (ou contre Pashmak) : il ressort au contact de la cible.' },
  'Nakhoun|Mille griffes': { target: 'self', area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }], shadoFx: 'stepAgain' },
  'Shabnam|Danse des voiles': { passive: 'danseDesVoiles', note: 'Le passage gratuit gagné se joue à sa prochaine activation.' },
  'Shabnam|Deux sabres': { passive: 'deuxSabres', note: 'Seulement pour l\'attaque de base au corps à corps.' },
  'Shabnam|Pas de danse': { target: 'self', self: [{ disengage: true }, { bonusMove: 2 }], afterRun: true },
  'Shabnam|Valse des ombres': { target: 'other', range: 3, los: false, swap: true },
  'Shabnam|Mirage': { target: 'cell', range: 4, los: false, pits: 3, shadoFx: 'mirage', afterRun: true, note: 'De 1 à 3 cases à portée, où elle veut.' },
  'Arash|Nazar': { passive: 'nazar' },
  'Arash|Tir de l\'ombre': { passive: 'tirDeLOmbre', note: 'Son attaque de base à distance, s\'il se tient dans une nappe (ou contre Pashmak).' },
  'Arash|Carreau marqué': { target: 'enemy', range: 'DIST', effects: [{ dmg: 1 }, { mark: true }], note: 'Jusqu\'à la fin du tour de jeu : plus d\'invisibilité, et +1D ATT pour ses alliés contre elle.' },
  'Arash|Ancre et corde': { target: 'freeCell', range: 4, los: false, leap: 'cell', afterRun: true },
  'Arash|Pluie de carreaux': { target: 'cell', range: 6, area: { shape: 'square', size: 3, affects: 'enemies' }, effects: [{ dmg: 2 }] },
  'Shararé|Acrobate': { passive: 'volCourt', note: 'Il passe par-dessus héros et décors et finit sur une case libre ; il reste soumis à l\'engagement.' },
  'Shararé|Rebond': { passive: 'rebond', note: 'Une case de déplacement gratuite après son attaque de base, même engagé.' },
  'Shararé|Gerbe d\'étincelles': { target: 'self', area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement', chance: 4 }] },
  'Shararé|Crochet': { target: 'enemy', range: 3, effects: [{ dmg: 1 }, { pullBy: 2 }] },
  'Shararé|Saut de flamme': {
    target: 'freeCell', range: 5, los: false, leap: 'cell',
    area: { shape: 'radius', r: 1, at: 'self', affects: 'enemies' }, effects: [{ dmg: 2 }, { cond: 'Aveuglement' }],
  },
  'Palang|Rosettes': { passive: 'rosettes' },
  'Palang|Regard du léopard': { passive: 'regardDuLeopard', note: 'Après son attaque de base au corps à corps : la cible ne peut plus finir un déplacement hors de son allonge ce tour de jeu.' },
  'Palang|Fer de lune': { target: 'cell', range: 2, area: { shape: 'line', length: 2, affects: 'enemies' }, effects: [{ dmg: 2 }] },
  'Palang|Garde perse': { target: 'self', effects: [], shadoFx: 'garde', note: 'Une attaque de base gratuite sur le premier ennemi qui finit un déplacement dans son allonge, avant sa prochaine activation.' },
  'Palang|Bond du léopard': { target: 'enemy', range: 4, los: false, leap: 'toTarget', effects: [{ strike: { kind: 'melee', extraDice: 2 } }] },
  'Sayeh|Ombre longue': { passive: 'ombreLongue', note: 'Sous le héros visé, ou sur la case visée.' },
  'Sayeh|L\'ombre d\'abord': { passive: 'ombreDAbord', note: 'Elle ne se montre pas si elle se tient dans une nappe, ou si la cible est hors de sa propre portée.' },
  'Sayeh|Fil d\'ombre': { target: 'enemy', range: 6, effects: [{ dmg: 2 }] },
  'Sayeh|Faux-semblant': { target: 'enemy', range: 6, effects: [], shadoFx: 'feint', note: 'Sa prochaine attaque (de base ou par une compétence qui frappe), jusqu\'à la fin du tour de jeu suivant. Arash (Nazar) n\'y est pas sensible.' },
  'Sayeh|La nuit tombe': {
    target: 'self', area: { shape: 'radius', r: 3, at: 'self', affects: 'enemies' }, effects: [{ cond: 'Aveuglement' }], shadoFx: 'nightfall',
    note: 'Les nappes de son équipe durent un tour de jeu de plus ; chaque Shado redevient gris et gagne un passage d\'ombre en ombre (tout de suite pour Sayeh, à leur prochaine activation pour les autres).',
  },
};

export const skillKey = (heroNom, skillNom) => `${heroNom}|${skillNom}`;

/** Compétences de faction, ajoutées à chaque héros de la faction (makeHero) : définition sous la clé « *|nom ». */
export const FACTION_SKILLS = {
  nalga: {
    nom: 'Courant marin', pe: '1 PE', rang: 1, faction: true, icon: 'nalga/courant-marin',
    description: 'Choisissez une direction : le héros et chaque **Nalga** à **4 cases ou moins** de lui **avancent de 3 cases** dans ce sens, sans dépenser de MOUV. **Une fois par tour de jeu** pour toute l\'armée.',
  },
  'dévian': {
    nom: 'Plaque de givre', pe: '1 PE', rang: 1, faction: true, icon: 'devian/plaque-de-givre',
    description: 'Choisissez une case à **3 cases ou moins** : une plaque de givre de **2 × 2** s\'y forme jusqu\'à la fin du tour de jeu suivant. Un ennemi qui y entre ou y commence son activation a **−2 MOUV**. **Une fois par tour de jeu** pour toute l\'armée.',
  },
  shado: {
    nom: 'D\'ombre en ombre', pe: '0 PE', rang: 1, faction: true, icon: 'shado/ombre-en-ombre',
    description: 'Debout dans une **nappe d\'ombre**, le héros plonge et ressort dans une autre nappe libre à **6 cases** ou moins (téléportation). **Une fois par activation**, sans PE. Une nappe où se tient un héros est fermée.',
  },
  'nécro': {
    nom: 'Sprit gardien', pe: '1 PE', rang: 1, faction: true, icon: 'necro/sprit-gardien',
    description: 'Invoque un Sprit sur une case libre juste autour du héros ; il explose aussitôt sur **1 case autour de lui**. **Sprit de pierre** : **+1 ARMURE** aux Nécro, **−1 ARMURE** aux ennemis. **Sprit de boue** : **+1 MOUV** aux Nécro, **−1 MOUV** aux ennemis. **Une fois par tour de jeu** pour toute l\'armée.',
  },
};
/** Compétence de faction du héros (copie, marquée `faction`), ou null. */
export const factionSkillOf = (raw) => (FACTION_SKILLS[raw?.faction] ? { ...FACTION_SKILLS[raw.faction] } : null);

/**
 * Traits innés : des passives propres à un héros, hors de ses cartes de compétence, actives dès le départ.
 * `id` : passive du moteur (hasPassive) ; `nom` et `description` : affichés comme ses autres passifs.
 */
/** Passif d'armée des Nécro : chaque héros de la faction l'a. */
const VOILE_NECROTIQUE = {
  id: 'voileNecrotique', nom: 'Voile nécrotique', glyph: '👻',
  description: 'Passif d\'armée. Chaque fois qu\'un effet **magique** ennemi le vise ou le prend dans sa zone, lance **1D6** : sur **6+**, il l\'ignore.',
};

/**
 * Passif d'armée des Nalga : chaque héros de la faction l'a. Aata, Hunapo, Marama et Kraama le portent dans leurs
 * compétences ; les autres (Vanatü, Tavaké, Toa) le reçoivent ici, avec la même icône.
 */
const REGAIN_VICTORIEUX = {
  id: 'regainVictorieux', nom: 'Regain victorieux', glyph: '💚', icon: 'nalga/aata-2',
  description: 'Passif d\'armée des Nalga : tous les Nalga l\'ont. Lorsqu\'il réalise un coup critique, il régénère **+1 PV** (1 fois par tour).',
};

/** Passifs d'armée des Zamba : chaque héros de la faction a les deux. */
const TAMBOUR_DE_GUERRE = {
  id: 'tambourDeGuerre', nom: 'Tambour de guerre', glyph: '🥁', icon: 'zamba/tambour-de-guerre',
  description: 'Passif d\'armée des Zamba. **+1D** à son attaque de base contre un ennemi **déjà visé ce tour de jeu** par une attaque de base de son camp (corps à corps, tir ou magie). Les compétences ne comptent pas.',
};
const CHANT_DE_LA_TERRE = {
  id: 'chantDeLaTerre', nom: 'Chant de la terre', glyph: '🔥', icon: 'zamba/chant-de-la-terre',
  description: 'Passif d\'armée des Zamba. Si les Zamba font **4 critiques ou plus** dans un tour de jeu, la **première touche** de chacun au tour suivant fait **+1 dégât**. S\'ils en **subissent 4 ou plus**, cette première touche ne fait **aucun dégât**. Les deux s\'annulent.',
};
const ZAMBA = [TAMBOUR_DE_GUERRE, CHANT_DE_LA_TERRE];

/** Kosmo : les passifs d'armée (la lune, les étoiles, jamais aveuglés) et le défaut commun (aucun corps à corps), sur chaque héros de la faction. */
const POUVOIR_LUNAIRE = {
  id: 'pouvoirLunaire', nom: 'Pouvoir lunaire', glyph: '☾', icon: 'kosmo/pouvoir-lunaire',
  description: 'Passif d\'armée des Kosmo. La lune change à chaque tour de jeu. **Nouvelle lune** : impossible de le viser à plus de 4 cases. **Lune croissante** : poser son étoile est gratuit. **Pleine lune** : **+1D** à ses tirs et à sa magie près d\'une étoile. **Lune décroissante** : son armée a **+1 PE** pour ce tour de jeu.',
};
const ETOILES = {
  id: 'etoiles', nom: 'Étoiles', glyph: '✦', icon: 'kosmo/etoiles',
  description: '**Toutes les étoiles de son équipe sont reliées entre elles** par des traits. Dans leur zone (**3 × 3** autour de chaque étoile, **une case de chaque côté** de chaque trait), les alliés gagnent un bonus et les ennemis subissent le malus inverse, selon le nombre d\'étoiles en jeu. **1 étoile** : ±1 MOUV. **2 étoiles** : ±1D de SORT en plus. **3 étoiles** : ±1D d\'ATT en plus (corps à corps et tir). Un ennemi qui **franchit un trait ou s\'y arrête** perd **1 PV** (une fois par tour de jeu). Sur une étoile ou sur un trait, il gagne **+1D en défense**. Un ennemi qui termine son déplacement sur une étoile l\'éteint.',
};
const KOSMO_SANS_ARME = {
  id: 'sansArme', nom: 'Sans arme', glyph: '✖', icon: 'kosmo/sans-arme',
  description: 'Défaut des Kosmo. Il n\'a **pas d\'attaque au corps à corps**, et ne peut pas prendre un Portail **au contact d\'un ennemi**.',
};
const YEUX_DE_NUIT = {
  id: 'yeuxDeNuit', nom: 'Yeux de nuit', glyph: '◉', icon: 'kosmo/yeux-de-nuit',
  description: 'Passif d\'armée des Kosmo. Nés de la nuit, ils ne sont **jamais aveuglés** : l\'**Aveuglement** ne prend pas sur eux, d\'où qu\'il vienne.',
};
const KOSMO = [POUVOIR_LUNAIRE, ETOILES, YEUX_DE_NUIT, KOSMO_SANS_ARME];

/** Passifs d'armée des Shado (docs/faction-shado.md) : leurs règles sont dans shado.js. */
const NAPPES_D_OMBRE = {
  id: 'nappesDOmbre', nom: 'Nappes d\'ombre', glyph: '◐', icon: 'shado/nappe-d-ombre',
  description: 'Passif d\'armée des Shado. Quand un Shado se déplace, la case qu\'il quitte devient une **nappe d\'ombre** (une par activation), jusqu\'à la fin du tour de jeu suivant ; **six au plus** par équipe. Un **ennemi** dans une nappe lance **1D de moins**. Un effet de zone ennemi qui la touche la **dissipe**.',
};
const CHATS_GRIS = {
  id: 'chatsGris', nom: 'La nuit, tous les chats sont gris', glyph: '?', icon: 'shado/chats-gris',
  description: 'Passif d\'armée des Shado. Pour l\'adversaire, un Shado qui ne s\'est pas montré est un **chat gris** : ni nom, ni rôle, ni PV. Il se montre en **attaquant**, en lançant une compétence qui **touche un ennemi** ou en **perdant des PV**. Il **redevient gris** au début du tour de jeu s\'il se tient dans une nappe d\'ombre ou si aucun ennemi n\'est à son contact.',
};
const COUP_DE_LA_NUIT = {
  id: 'coupDeLaNuit', nom: 'Coup de la nuit', glyph: '✶', icon: 'shado/coup-de-la-nuit',
  description: 'Passif d\'armée des Shado. Son attaque de base lance **+1D** s\'il frappe **depuis une nappe d\'ombre** ou s\'il est **encore gris** (+1D en tout).',
};
const SHADO = [NAPPES_D_OMBRE, CHATS_GRIS, COUP_DE_LA_NUIT];

/** Passif d'armée des Dévians : chaque héros de la faction l'a. */
const ENGELURE = {
  id: 'engelure', nom: 'Engelure', glyph: '❄', icon: 'devian/engelure',
  description: 'Passif d\'armée des Dévians. Un ennemi qui lui inflige un **critique** perd **1 MOUV** par critique, jusqu\'à la fin du tour de jeu. Les pertes **se cumulent** tout le tour.',
};

/** Passif d'armée des Scribs : le cycle de l'oiseau, une phase par tour de jeu (birdCycle, game.js). */
const CYCLE_DE_L_OISEAU = {
  id: 'cycleDeLOiseau', nom: 'Cycle de l\'oiseau', glyph: '🥚', icon: 'scribs/cycle-de-l-oiseau',
  description: 'Passif d\'armée des Scribs. Une phase par tour de jeu, dans l\'ordre. **Grande envolée** : **+1 MOUV**. **Ponte** : il récupère **1 PV** au début du tour. **Garde du nid** : **+1 ARMURE**. **Naissance** : **+1D** à sa première attaque du tour. Puis le cycle reprend.',
};

/** Passif d'armée des Hexapoda : chaque héros de la faction l'a. */
const ESSAIM = {
  id: 'essaim', nom: 'Essaim', glyph: '🐝',
  description: 'Passif d\'armée. Quand **un autre Hexapoda** est aussi au contact de l\'ennemi qu\'il attaque au corps à corps, il gagne **+1D ATT**.',
};

/** Passif d'armée des Hexapoda : l'Insecti-cycle, une roue de cinq crans (hexapoda.js). */
const INSECTI_CYCLE = {
  id: 'insectiCycle', nom: 'Insecti-cycle', glyph: '🐛', icon: 'hexapoda/insecti-cycle',
  description: 'Passif d\'armée des Hexapoda. Une roue de cinq crans, un par tour de jeu : le tirage, avant la pose des héros, donne le cran du tour 1 parmi les quatre premiers, ils tournent dans l\'ordre à partir de lui, et l\'**Essaimage** vient toujours en **cinquième** (tours 5 et 10). **Couvée** : **+1D DEF** au contact d\'un autre Hexapoda. **Voracité** : l\'Essaim compte dès qu\'un autre Hexapoda est **à 2 cases** de la cible. **Mue** : il perd **ses états** au début du tour et n\'en reçoit **aucun** ce tour. **Envol** : **+2 MOUV**, désengagement **gratuit**. **Essaimage** : l\'Essaim fait aussi **+1 DMG** et critique sur **5+**. **Une fois par partie**, à la fin d\'un tour, le joueur peut **avancer ou reculer d\'un cran** le cran du tour suivant (jamais revenir sur l\'Essaimage).',
};

export const INNATE_PASSIVES = {
  Félix: [VOILE_NECROTIQUE, {
    id: 'sansCourse', nom: 'Pas compté', glyph: '✖',
    description: 'Défaut. Il ne peut pas **courir** : son cortège ne suivrait pas.',
  }],
  Flink: [{
    id: 'ailesDuDemon', nom: 'Ailes du démon', glyph: '🦇',
    description: 'Il se déplace **en volant** : il passe **par-dessus les héros et les obstacles**, même bloquants, et se pose sur une case libre.',
  }],
  Malkhor: [{
    id: 'ailesDuDemon', nom: 'Ailes du démon', glyph: '🦇',
    description: 'Il se déplace **en volant** : il passe **par-dessus les héros et les obstacles**, même bloquants, et se pose sur une case libre.',
  }],
  Azrok: [{
    id: 'sansArme', nom: 'Fusil au poing', glyph: '✖',
    description: 'Défaut. Il n\'a **pas d\'attaque au corps à corps** : il n\'attaque qu\'au tir.',
  }],
  Blac: [CYCLE_DE_L_OISEAU, {
    id: 'feuilleVolante', nom: 'Feuille volante', glyph: '🍃',
    description: 'Se **désengager** d\'un corps à corps ne lui coûte **aucun PE**.',
  }, {
    id: 'sansArme', nom: 'Sans arme', glyph: '✒️',
    description: 'Défaut. Il n\'a **pas d\'attaque au corps à corps** : il n\'attaque qu\'à distance.',
  }],
  Frym: [{
    id: 'rageDevorante', nom: 'Rage dévorante', glyph: '🔥',
    description: 'Défaut. Chaque fois qu\'il attaque au corps à corps, il **perd 1 PV**, que l\'attaque touche ou non.',
  }],
  Merlo: [{
    id: 'mainCrochet', nom: 'Main-crochet', glyph: '🪝',
    description: 'Après chacune de ses attaques, lance **1D6** : sur **4+**, la cible subit la condition **saignement**.',
  }],
  Krimah: [{
    id: 'sansGloire', nom: 'Sans gloire', glyph: '🚫',
    description: 'Défaut. Il ne gagne **jamais d\'XP** et n\'a aucune compétence à éveiller.',
  }],
  Séí: [{
    id: 'sablierFele', nom: 'Sablier fêlé', glyph: '⏳',
    description: 'Défaut. **Une fois par tour de jeu**, au **deuxième critique** qu\'il subit dans le tour, son équipe **perd 1 orbe**.',
  }],
  Vanatü: [REGAIN_VICTORIEUX, {
    id: 'frappeDuSol', nom: 'Frappe du sol', glyph: '👊',
    description: 'Il attaque en frappant le sol : son attaque au corps à corps touche aussi **tous les autres ennemis à son allonge**, chacun avec son propre jet.',
  }],
  Malfuri: [{
    id: 'venin', nom: 'Venin', glyph: '🧪',
    description: 'Après chacune de ses attaques, lance **1D6** : sur **4+**, la cible subit la condition **poison**.',
  }],
  Tavaké: [REGAIN_VICTORIEUX], Toa: [REGAIN_VICTORIEUX],
  Sukel: [CYCLE_DE_L_OISEAU], Kujom: [CYCLE_DE_L_OISEAU], Koav: [CYCLE_DE_L_OISEAU], Oka: [CYCLE_DE_L_OISEAU], Maboa: [CYCLE_DE_L_OISEAU], Skara: [CYCLE_DE_L_OISEAU], Kuntur: [CYCLE_DE_L_OISEAU],
  Vega: KOSMO, 'Altaïr': KOSMO, Rigel: KOSMO, Sirius: KOSMO, Mira: KOSMO, Deneb: KOSMO, Algol: KOSMO, Wezen: KOSMO,
  Fanous: SHADO, Pashmak: SHADO, Nakhoun: SHADO, Shabnam: SHADO, Arash: SHADO, 'Shararé': SHADO, Palang: SHADO, Sayeh: SHADO,
  Bogo: ZAMBA, Kifaru: ZAMBA, Takouba: ZAMBA, Dzata: ZAMBA, Kito: ZAMBA, Bok: ZAMBA, Drill: ZAMBA, Sobek: ZAMBA,
  Alfred: [VOILE_NECROTIQUE],
  Amanda: [VOILE_NECROTIQUE],
  Philipp: [VOILE_NECROTIQUE, {
    id: 'aiguillonsEntravants', nom: 'Aiguillons entravants', glyph: '📌',
    description: 'Après chacune de ses attaques, lance **1D6** : sur **5+**, la cible subit la condition **immobilisation**. Dard spectral fait le même jet.',
  }],
  Oktav: [VOILE_NECROTIQUE],
  Akito: [ESSAIM, INSECTI_CYCLE], Shinzu: [ESSAIM, INSECTI_CYCLE], Jindo: [ESSAIM, INSECTI_CYCLE], Wagu: [ESSAIM, INSECTI_CYCLE], Kumado: [ESSAIM, INSECTI_CYCLE], Mitsuki: [ESSAIM, INSECTI_CYCLE],
  Hotaru: [ESSAIM, INSECTI_CYCLE, {
    id: 'veilleVive', nom: 'Veille vive', glyph: '✚', icon: 'hexapoda/hotaru-veille',
    description: 'Sa **Veille** (rôle des soutiens) protège l\'allié adjacent sur **3+** au lieu de 4+.',
  }],
  'Hönur': [ENGELURE], Virgil: [ENGELURE], Frigg: [ENGELURE], Ulf: [ENGELURE], Stig: [ENGELURE], Grim: [ENGELURE], Snaer: [ENGELURE],
  Ymir: [ENGELURE, {
    id: 'sansCourse', nom: 'Colosse de glace', glyph: '🧊',
    description: 'Défaut. Trop lourd pour courir : il ne peut **jamais courir**.',
  }],
  Sono: [ESSAIM, INSECTI_CYCLE, {
    id: 'coconDeSoie', nom: 'Cocon de soie', glyph: '🦋',
    description: 'Il ignore **tous les états** (saignement, poison, immobilisation, aveuglement, épuisement…) : aucun ne prend sur lui. Les malus de caractéristiques et les déplacements forcés, si.',
  }],
  Herni: [VOILE_NECROTIQUE],
  Slam: [VOILE_NECROTIQUE, {
    id: 'fardeauMaudit', nom: 'Fardeau maudit', glyph: '⛓',
    description: 'Défaut. **Une fois par tour de jeu**, quand un ennemi lui inflige un **critique** au corps à corps, son équipe **perd 1 orbe**.',
  }],
};
/**
 * Passifs de rôle : chaque rôle a le sien, sur un jet de 1D6 réussi à 4+ (ROLE_NEED). Les archers et les chasseurs
 * (les tireurs) partagent le même ; « Guerrière » (Shinzu) compte comme « Guerrier ». Icône commune : icons/roles/<rôle>.
 */
export const ROLE_NEED = 4;
export const ROLE_PASSIVES = {
  guerrier: {
    id: 'roleGuerrier', nom: 'Brise-garde', glyph: '⚔', icon: 'roles/guerrier', role: true,
    description: 'Rôle. Quand il touche au **corps à corps** une cible en armure, lance **1D6** : sur **4+**, il ignore **1 point d\'armure**.',
  },
  mage: {
    id: 'roleMage', nom: 'Esprit libre', glyph: '✦', icon: 'roles/mage', role: true,
    description: 'Rôle. Quand il va subir l\'**immobilisation**, lance **1D6** : sur **4+**, il l\'ignore.',
  },
  tank: {
    id: 'roleTank', nom: 'Encaisseur', glyph: '🛡', icon: 'roles/tank', role: true,
    description: 'Rôle. Quand une **attaque** ennemie le touche, lance **1D6** : sur **4+**, il ignore le **premier point de dégât**.',
  },
  tireur: {
    id: 'roleTireur', nom: 'Regard perçant', glyph: '🎯', icon: 'roles/tireur', role: true,
    description: 'Rôle. Quand il va subir l\'**aveuglement**, lance **1D6** : sur **4+**, il l\'ignore.',
  },
  assassin: {
    id: 'roleAssassin', nom: 'Accoutumance', glyph: '☠', icon: 'roles/assassin', role: true,
    description: 'Rôle. Quand il va subir le **poison**, lance **1D6** : sur **4+**, il l\'ignore.',
  },
  soutien: {
    id: 'roleSoutien', nom: 'Veille', glyph: '✚', icon: 'roles/soutien', role: true,
    description: 'Rôle. Quand un **allié adjacent** (diagonales comprises) va subir un **état**, lance **1D6** : sur **4+**, il l\'en protège.',
  },
};
const ROLE_KEYS = {
  Guerrier: 'guerrier', 'Guerrière': 'guerrier', Mage: 'mage', Tank: 'tank',
  Archer: 'tireur', Tireur: 'tireur', Chasseur: 'tireur', Chasseuse: 'tireur', Assassin: 'assassin', Assassine: 'assassin', Soutien: 'soutien',
};
/** Passif de rôle d'un héros (son `role` : « Archer », « Tank »…), ou null. */
export const rolePassive = (role) => ROLE_PASSIVES[ROLE_KEYS[role]] ?? null;

/** Traits innés du héros (le héros, ou ses données brutes : `nom`, `role`), passif de rôle compris ; ou []. */
/**
 * Passifs d'armée donnés par la faction (docs/mecaniques-factions.md) : chaque héros de la faction les a. Les
 * mécaniques elles-mêmes sont dans factions.js.
 */
export const FACTION_PASSIVES = {
  elfe: [{
    id: 'cycleDesSaisons', nom: 'Cycle des saisons', glyph: 'S', icon: 'elfe/cycle-des-saisons',
    description: 'Passif d\'armée des Elfes. Une saison par tour de jeu, dans l\'ordre (sur la Clairière, celle de l\'arène). **Éclosion** (printemps) : ses soins rendent **+1 PV**. **Sève vive** (été) : **désengagement gratuit**. **Feuilles mortes** (automne) : un ennemi qui l\'attaque à plus de 3 cases jette **−1D**. **Dormance** (hiver) : une attaque ne le fait pas passer sous **1 PV**, une fois par tour.',
  }],
  // La Forge des Nains est en pause (18 décembre) : une autre mécanique est à trouver. Son code reste (factions.js,
  // combat.js, game.js) mais aucun Nain n'a le passif ; pour la remettre, renommer `nainEnPause` en `nain`.
  nain: [{
    id: 'rancune', nom: 'Rancune', glyph: 'R', icon: 'nain/rancune',
    description: 'Passif d\'armée des Nains. Un ennemi qui fait un **critique** sur un Nain est marqué **Rancune** jusqu\'à ce qu\'il tombe. Contre lui, chaque **critique** d\'un Nain fait **+1 DMG**.',
  }],
  nainEnPause: [{
    id: 'forge', nom: 'La Forge', glyph: 'F', icon: 'nain/forge',
    description: 'Passif d\'armée des Nains. Chaque attaque réussie au corps à corps d\'un Nain chauffe la forge (+1, au plus +2 par activation, 5 au plus) ; un tour sans coup au corps à corps la refroidit (−1). **2 et plus**, Métal chaud : chaque Nain relance **1D de défense** raté, une fois par tour. **3 et plus**, Métal rougi : **+1 DMG** sur une attaque au corps à corps réussie, une fois par tour. **5**, Coulée : au début de son activation, un Nain peut **tremper** : la chaleur retombe à 0 et chaque Nain gagne **+2 ARMURE**.',
  }],
  kawap: [{
    id: 'harmonieElementaire', nom: 'Harmonie élémentaire', glyph: 'H', icon: 'kawap/harmonie-elementaire',
    description: 'Passif d\'armée des Kawaps. Un élément par tour de jeu : **Vent**, **Sable**, **Orage**, **Soleil**. Les compétences de l\'élément du tour ont **+1 DMG** (ou +1 case). Vent : **+1 MOUV**. Sable : l\'ennemi qui commence son activation au contact d\'un Kawap a **−1 MOUV**. Orage : **+1 portée** aux compétences. Soleil : la première compétence de l\'armée coûte **1 PE de moins**.',
  }],
  gnome: [{
    id: 'etabli', nom: 'L\'Établi', glyph: 'É', icon: 'gnome/etabli',
    description: 'Passif d\'armée des Gnomes. Une réserve de **rouages** (3 au plus) : +1 au début de chaque tour, +1 quand un Gnome tombe. Pendant l\'activation d\'un Gnome, une dépense, sans PE : **Réparation** (1) : **+2 ARMURE** et fin d\'Immobilisation, pour lui ou un Gnome au contact. **Surrégime** (2) : sa prochaine compétence du tour a **+1D** ou **+1 case** de portée. **Remise à neuf** (3) : l\'armée regagne **2 PE**.',
  }],
};

export const innatePassives = (h) => {
  const own = [...(FACTION_PASSIVES[h?.faction] ?? []), ...(INNATE_PASSIVES[h?.nom] ?? [])];
  const role = rolePassive(h?.role);
  return role ? [role, ...own] : own;
};

/** Position (0-based) sur la carte du héros de la compétence qui porte la passive `id`, ou -1. */
export const passiveIndex = (h, id) => (h.competences ?? []).findIndex((c) => SKILL_DEFS[skillKey(h.nom, c.nom)]?.passive === id);
