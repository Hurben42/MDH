/**
 * Livre des règles : le contenu, structuré en chapitres → sections → blocs. Une seule source pour le livre du jeu
 * (fenêtre en partie, page depuis l'accueil). Les chiffres viennent du moteur : si une règle change, le livre suit.
 *
 * Bloc : { p } paragraphe · { list } puces · { steps } étapes numérotées · { table: { head, rows } } ·
 *        { img, caption } capture du jeu (src/assets/rules/<img>.webp) · { fig, caption } schéma (RulesFigures) ·
 *        { note, tone: 'tip' | 'warn' } encadré · { defs: [[terme, définition, icône?]] } lexique.
 * Le texte accepte **gras**. `keywords` : mots-clés de la recherche (en plus du titre et du texte).
 */
import {
  TEAM_PE, ATTACK_COST, LAST_TDJ, SCORE, ORB_SHOP, ORB_SPAWN, BANNER_MAX_MOVE, BANNER_BONUS, PICKUP_COST, PLANT_COST,
  PORTAL_COST, BLIND_NEED, XP_CRIT, XP_KILL, SEASONS, CONDITIONS,
} from '../engine/game.js';
import { XP_TIERS } from '../engine/ranks.js';
import { HEAL_CRIT_PV } from '../engine/dice.js';
import { ROLE_PASSIVES, ROLE_NEED } from '../engine/skillDefs.js';
import { ARENAS } from '../engine/maps.js';
import { FACTIONS_INFO } from '../data/factionsInfo.js';
import { arenaInfo } from './arenaInfo.js';

const removable = Object.entries(CONDITIONS).filter(([, c]) => c.removable).map(([n]) => n);

export const CHAPTERS = [
  {
    id: 'but', num: 1, title: 'Le but du jeu', icon: 'ui/victoire', glyph: '🏆',
    sections: [
      {
        id: 'presentation', title: 'En deux mots', keywords: ['présentation', 'principe', 'joueurs', 'équipe'],
        blocks: [
          { p: 'Deux joueurs s\'affrontent sur le même écran. Chacun choisit une **faction** et **3 héros**, puis les envoie dans une **arène** vue en 3D isométrique, découpée en cases.' },
          { p: 'On joue chacun son tour, un héros à la fois : se déplacer, attaquer, lancer des compétences. Les héros gagnent de l\'**expérience**, éveillent de nouvelles compétences et ramassent des **orbes**.' },
          { img: 'plateau', caption: 'Une partie dans les Mines de mithril : les bleus (Joueur 1) à gauche, les rouges (Joueur 2) à droite.' },
        ],
      },
      {
        id: 'victoire', title: 'Gagner la partie', keywords: ['victoire', 'gagner', 'fin', 'KO', 'points', 'tour 14', 'dernier tour'],
        blocks: [
          { list: [
            '**Victoire immédiate** : tous les héros adverses sont mis K.O.',
            `**Sinon, aux points** : à la fin du tour ${LAST_TDJ}, on compte les points des deux camps (voir chapitre 9).`,
          ] },
          { fig: 'end', caption: 'Deux façons de finir une partie.' },
        ],
      },
    ],
  },
  {
    id: 'preparation', num: 2, title: 'Préparer la partie', icon: 'ui/des', glyph: '🎲',
    sections: [
      {
        id: 'factions', title: 'Factions et héros', keywords: ['faction', 'héros', 'sélection', 'choix', 'draft', 'équipe'],
        blocks: [
          { steps: [
            'Chaque joueur choisit sa **faction** (deux joueurs peuvent prendre la même).',
            'Chacun choisit ensuite **3 héros** de sa faction, à tour de rôle.',
            'L\'**arène** est tirée au sort parmi celles du jeu.',
          ] },
          { img: 'selection', caption: 'Choix des héros : la fiche montre les caractéristiques et les compétences.' },
        ],
      },
      {
        id: 'initiative', title: 'L\'initiative', keywords: ['initiative', '2D6', 'commencer', 'premier joueur', 'changer d\'arène'],
        blocks: [
          { p: 'Chaque joueur lance **2D6**. En cas d\'égalité, on relance. Le plus haut score choisit :' },
          { list: [
            '**Je commence** : il place le premier héros et joue en premier à chaque tour ;',
            '**Changer d\'arène** : une autre arène est tirée, et c\'est l\'adversaire qui commence.',
          ] },
          { img: 'initiative', caption: 'Le Joueur 1 a fait 6 contre 5 : à lui de choisir.' },
        ],
      },
      {
        id: 'placement', title: 'Le placement', keywords: ['placement', 'zone de départ', 'déploiement', 'placer'],
        blocks: [
          { p: 'Les joueurs placent leurs héros **un par un, chacun son tour**, en commençant par le premier joueur. Un héros se pose sur une case libre de la **zone de départ** de son camp (cases colorées).' },
          { img: 'placement', caption: 'Zone de départ des rouges (Joueur 2) : on clique un héros, puis une case.' },
        ],
      },
    ],
  },
  {
    id: 'heros', num: 3, title: 'Les héros', icon: 'ui/stats', glyph: '🛡',
    sections: [
      {
        id: 'caracteristiques', title: 'Les caractéristiques',
        keywords: ['caractéristiques', 'stats', 'PV', 'armure', 'ARM', 'ATT', 'TIR', 'DEF', 'MOUV', 'CàC', 'allonge', 'DIST', 'portée', 'SORT', 'XP'],
        blocks: [
          { defs: [
            ['PV', 'Points de vie. À 0, le héros est mis **K.O.** et quitte le plateau.', 'pv'],
            ['Armure', 'Absorbe les dégâts **avant** les PV. Chaque point d\'armure qui absorbe un dégât est **perdu**.', 'armure'],
            ['ATT', 'Nombre de dés lancés au **corps à corps**.', 'att'],
            ['TIR', 'Nombre de dés lancés **à distance**. Un héros sans TIR ne tire pas.', 'tir'],
            ['DEF', 'Nombre de dés lancés pour **parer** une attaque.', 'def'],
            ['MOUV', 'Nombre de cases parcourues en marchant.', 'mouv'],
            ['CàC (allonge)', 'Distance de frappe au corps à corps : **1** = les 8 cases autour, **2** = un carré de 5 × 5.', 'cac'],
            ['DIST (portée)', 'Portée du tir, des sorts et des soins, diagonales comprises.', 'dist'],
            ['SORT', 'Puissance magique : dés de l\'**attaque magique** d\'un mage, ou dés de **soin** d\'un soigneur.', 'sort'],
            ['XP', 'Expérience gagnée pendant la partie : elle éveille des compétences (chapitre 7).', 'xp'],
          ] },
        ],
      },
      {
        id: 'roles', title: 'Les rôles et leurs résistances', keywords: ['rôle', 'résistance', 'guerrier', 'mage', 'tank', 'tireur', 'archer', 'assassin', 'soutien', '4+'],
        blocks: [
          { p: `Chaque héros a un **rôle** qui lui donne un passif. La plupart se jouent sur **1D6 : ${ROLE_NEED}+**.` },
          { table: {
            head: ['Rôle', 'Passif', 'Effet'],
            rows: Object.entries(ROLE_PASSIVES).map(([k, r]) => [k[0].toUpperCase() + k.slice(1), r.nom, r.description.replace(/^Rôle\.\s*/, '')]),
          } },
        ],
      },
      {
        id: 'competences', title: 'Les compétences', keywords: ['compétence', 'skill', 'passif', 'rang', 'PE', 'ultime'],
        blocks: [
          { p: 'Chaque héros a ses **compétences**, affichées en bas de l\'écran quand il est actif. Une compétence active coûte des **PE** ; une **passive** agit toute seule.' },
          { list: [
            '**Rang I** (passives et compétences à 1–2 PE) : acquises dès le début.',
            '**Rang II** (3 PE) et **rang III** (4–5 PE, ultimes) : verrouillées, elles s\'**éveillent** avec l\'expérience.',
          ] },
          { img: 'heros-actif', caption: 'Hönur est actif : ses actions et ses compétences (rangs I, II, III) en bas ; ses cases de déplacement sur le plateau.' },
        ],
      },
    ],
  },
  {
    id: 'tour', num: 4, title: 'Le tour de jeu', icon: 'ui/chrono', glyph: '⏳',
    sections: [
      {
        id: 'deroulement', title: 'Déroulement d\'un tour', keywords: ['tour', 'tour de jeu', 'TDJ', 'activation', 'alterner', 'ordre'],
        blocks: [
          { p: `Au début de chaque tour, chaque joueur reçoit **${TEAM_PE} PE** (points d'énergie) pour toute son équipe. Les PE non dépensés sont perdus à la fin du tour.` },
          { fig: 'turn', caption: 'Un tour de jeu : les joueurs activent un héros chacun leur tour, jusqu\'à ce que tous aient joué.' },
          { list: [
            'Le **premier joueur** active un de ses héros, puis l\'adversaire, et ainsi de suite.',
            'Chaque héros joue **une fois par tour**. Quand un camp n\'a plus de héros à jouer, l\'autre finit les siens.',
            'Le bandeau du haut montre l\'ordre : héros déjà joués, héros actif, héros à venir.',
          ] },
          { img: 'debut-tour', caption: 'Le premier tour s\'ouvre sur le face-à-face des deux camps.' },
        ],
      },
      {
        id: 'fin-de-tour', title: 'Fin du tour', keywords: ['fin de tour', 'malus', 'poison', 'saignement', 'brûlure', 'nettoyage', 'supprimer'],
        blocks: [
          { steps: [
            `Les héros touchés par ${removable.join(', ')} perdent **1 PV** chacun.`,
            `S'il reste des PE, chaque joueur peut **supprimer** un de ces malus pour **1 PE**.`,
            'Les états d\'un tour (immobilisation, aveuglement) s\'effacent.',
            'Le tour suivant commence : la fenêtre « Tour de jeu » fait le bilan et affiche le **score**.',
          ] },
          { img: 'fin-de-tour', caption: 'La fenêtre de début de tour : bilan du tour précédent et score des deux camps.' },
        ],
      },
      {
        id: 'pe', title: 'Les points d\'énergie (PE)', keywords: ['PE', 'énergie', 'coût', 'dépenser', 'réserve'],
        blocks: [
          { p: 'Les PE sont **partagés par toute l\'équipe** : un héros peut en dépenser beaucoup, au détriment des autres. Pas de plafond par héros.' },
          { table: {
            head: ['Action', 'Coût'],
            rows: [
              ['Marcher', 'gratuit'],
              ['Courir', '1 PE'],
              ['Attaque de base (CàC, tir, attaque magique)', `${ATTACK_COST} PE`],
              ['Se désengager', '1 PE'],
              ['Compétence', 'son coût (1 à 5 PE)'],
              ['Ramasser des orbes ou une bannière au sol', `${PICKUP_COST} PE`],
              ['Supprimer un malus en fin de tour', '1 PE'],
            ],
          } },
        ],
      },
    ],
  },
  {
    id: 'activation', num: 5, title: 'Activer un héros', icon: 'stats/mouv', glyph: '🏃',
    sections: [
      {
        id: 'actions', title: 'Ce que fait un héros', keywords: ['actions', 'activation', 'fin d\'activation', 'une fois'],
        blocks: [
          { p: 'On clique un de ses héros pour l\'activer. Pendant son activation, il peut, dans l\'ordre qu\'il veut :' },
          { fig: 'actions', caption: 'Les actions d\'une activation.' },
          { list: [
            'se **déplacer une fois** (marcher ou courir) ;',
            'faire **une attaque de base** ;',
            'lancer ses **compétences** (chacune une fois) ;',
            'puis cliquer **Fin d\'activation** (ou Espace).',
          ] },
        ],
      },
      {
        id: 'deplacement', title: 'Se déplacer', keywords: ['déplacement', 'marcher', 'MOUV', 'diagonale', 'obstacle', 'case'],
        blocks: [
          { p: 'Un héros marche jusqu\'à **MOUV** cases, **sans diagonale**. Le décor, les héros, les portails et les bannières dressées **bloquent** le passage.' },
          { fig: 'move', caption: 'MOUV 3 : les cases atteignables contournent le rocher.' },
        ],
      },
      {
        id: 'course', title: 'Courir', keywords: ['course', 'courir', 'sprint', '1D6'],
        blocks: [
          { p: 'Pour **1 PE**, avant de bouger, le héros **court** : il se déplace de **MOUV + 1D6** cases.' },
          { note: 'Après une course, plus aucune attaque ce tour-ci, et seulement quelques compétences de soutien.', tone: 'warn' },
        ],
      },
      {
        id: 'engagement', title: 'Engagement et désengagement', keywords: ['engagement', 'engagé', 'désengager', 'corps à corps', 'CàC'],
        blocks: [
          { p: 'Quand un héros attaque au **corps à corps**, l\'attaquant et sa cible sont **engagés** l\'un avec l\'autre.' },
          { list: [
            'Un héros engagé **ne peut ni marcher ni tirer** : il ne peut que frapper au corps à corps.',
            'Pour partir, il se **désengage** (1 PE) avant de bouger, puis marche normalement.',
          ] },
        ],
      },
      {
        id: 'soin', title: 'Soigner', keywords: ['soin', 'soigner', 'soigneur', 'PV', 'critique'],
        blocks: [
          { p: `Un soigneur (SORT noté « n/x+ ») lance **n dés** sur un allié à portée : chaque dé à **x+** rend **1 PV**, chaque **6** en rend **${HEAL_CRIT_PV}**. Un seul soin de base **par équipe et par tour**. Le soin passe par-dessus les héros ; seul le décor coupe la vue.` },
        ],
      },
    ],
  },
  {
    id: 'combat', num: 6, title: 'Le combat', icon: 'stats/att', glyph: '⚔',
    sections: [
      {
        id: 'cac', title: 'Attaque au corps à corps', keywords: ['corps à corps', 'CàC', 'mêlée', 'allonge', 'ATT'],
        blocks: [
          { p: `Pour **${ATTACK_COST} PE**, le héros frappe un ennemi à son **allonge** (diagonales comprises) avec ses dés d'**ATT**.` },
          { fig: 'reach', caption: 'Allonge 1 : les 8 cases autour. Allonge 2 : un carré de 5 × 5.' },
        ],
      },
      {
        id: 'distance', title: 'Attaque à distance et ligne de vue', keywords: ['tir', 'distance', 'portée', 'DIST', 'ligne de vue', 'vue', 'magie', 'attaque magique'],
        blocks: [
          { p: `Pour **${ATTACK_COST} PE** (2 PE pour certains héros), un tireur vise un ennemi à sa **portée** avec ses dés de **TIR** ; un mage sans TIR frappe avec ses dés de **SORT** (attaque magique).` },
          { list: [
            'Il faut une **ligne de vue** : le décor et les héros la coupent.',
            'Le **décor bas** (buissons, tas d\'os, souches) bloque le passage mais pas la vue.',
            'Un héros **engagé** ne tire pas.',
          ] },
          { note: 'En jeu, la **vue dégagée** (bouton œil ou touche Maj maintenue) colore chaque case bloquante selon ce qu\'elle bloque : **rouge** passage et vue, **jaune** passage seulement (voir 10.2).', tone: 'tip' },
          { fig: 'sight', caption: 'Le rocher cache la cible du haut ; le buisson (décor bas) laisse tirer sur celle du bas.' },
        ],
      },
      {
        id: 'des', title: 'Les dés : toucher, parer, blesser', keywords: ['dés', 'touche', 'critique', 'parade', 'défense', 'DEF', 'armure', 'dégâts', '4+', '6'],
        blocks: [
          { fig: 'dice', caption: 'Résolution d\'une attaque.' },
          { steps: [
            'L\'attaquant lance ses dés : **1-3 raté**, **4-5 touche**, **6 critique**.',
            'Le défenseur lance ses dés de **DEF** : chaque **4+** annule **une touche**. Les **critiques ne se parent pas**.',
            'Chaque touche restante et chaque critique fait **1 dégât**.',
            'L\'**armure** absorbe les dégâts en premier (et ces points d\'armure sont perdus), puis les **PV** baissent.',
          ] },
          { img: 'des', caption: 'Virgil attaque Hunapo : 3 dés d\'attaque (dont un critique, en violet) contre 3 dés de défense.' },
          { img: 'apercu-attaque', caption: 'Au survol d\'un ennemi, l\'aperçu donne les dés, les dégâts moyens et la chance de K.O.' },
        ],
      },
      {
        id: 'ko', title: 'Mise hors de combat (K.O.)', keywords: ['KO', 'K.O.', 'mort', 'hors de combat', 'éliminé'],
        blocks: [
          { p: `À 0 PV, le héros est **K.O.** : il quitte le plateau pour le reste de la partie. Celui qui l'a mis K.O. gagne **${XP_KILL} XP**, et son camp **${SCORE.ko} points**.` },
        ],
      },
    ],
  },
  {
    id: 'etats', num: 7, title: 'États, expérience et orbes', icon: 'stats/xp', glyph: '✦',
    sections: [
      {
        id: 'etats', title: 'Les états', keywords: ['état', 'condition', 'malus', 'poison', 'saignement', 'brûlure', 'immobilisation', 'aveuglement', 'épuisement'],
        blocks: [
          { table: {
            head: ['État', 'Effet', 'Durée'],
            rows: [
              ['Poison', '−1 PV à chaque fin de tour', 'jusqu\'à suppression (1 PE)'],
              ['Saignement', '−1 PV à chaque fin de tour', 'jusqu\'à suppression (1 PE)'],
              ['Brûlure', '−1 PV à chaque fin de tour', 'jusqu\'à suppression (1 PE)'],
              ['Immobilisation', 'MOUV 0 : ne se déplace plus', '1 tour'],
              ['Aveuglement', `portée 0, allonge 1 ; avant d'attaquer, 1D6 : sur ${BLIND_NEED}+ il frappe, sinon l'attaque est perdue`, '1 tour'],
              ['Épuisement', 'son équipe perd 1 PE', 'immédiat'],
            ],
            states: true,
          } },
        ],
      },
      {
        id: 'xp', title: 'Expérience et éveil', keywords: ['XP', 'expérience', 'éveil', 'palier', 'rang', 'maîtrise', 'niveau'],
        blocks: [
          { table: {
            head: ['Le héros…', 'XP'],
            rows: [
              ['fait un critique en attaque ou en défense', `+${XP_CRIT} par critique`],
              ['met un ennemi K.O.', `+${XP_KILL}`],
              ['réussit un soin ou inflige un état', '+1 (une fois par activation)'],
              [`achète de l'XP avec ${ORB_SHOP.xp.cost} orbes`, '+1'],
            ],
          } },
          { fig: 'xp', caption: `Les paliers d'XP : ${XP_TIERS.join(', ')}.` },
          { list: [
            `**${XP_TIERS[0]} XP** : un point d'éveil pour une compétence de **rang II**.`,
            `**${XP_TIERS[1]} XP** : un point pour un **rang II ou III**.`,
            `**${XP_TIERS[2]} XP** : un dernier point, et la **Maîtrise** (+1 PV max, soin de 2 PV).`,
          ] },
        ],
      },
      {
        id: 'orbes', title: 'Les orbes', keywords: ['orbe', 'orbes', 'ramasser', 'boutique', 'échange', 'dépenser'],
        blocks: [
          { list: [
            '**Un héros qui gagne de l\'XP** rapporte **1 orbe** à son équipe (une par activation).',
            `**Les cases à orbes** du plateau en font apparaître au début de chaque tour (une chance sur ${Math.round(1 / ORB_SPAWN.chance)}). On les ramasse depuis la case ou une case voisine pour **${PICKUP_COST} PE**.`,
          ] },
          { img: 'ramassage', caption: 'Ramassage : le curseur en forme de main, puis le médaillon « +1 ».' },
          { p: 'Pendant son tour, on **dépense** ses orbes (bouton sous la réserve de PE) :' },
          { table: {
            head: ['Achat', 'Coût', 'Effet'],
            rows: Object.values(ORB_SHOP).map((o) => [o.label, `${o.cost} orbes`, o.detail]),
          } },
        ],
      },
    ],
  },
  {
    id: 'arenes', num: 8, title: 'Les arènes', icon: 'ui/case', glyph: '🏟',
    sections: [
      {
        id: 'portails', title: 'Les portails', keywords: ['portail', 'téléportation', 'désorienté', 'immobilisé', 'aveuglé'],
        blocks: [
          { p: `Un héros à côté d'un portail peut le prendre pour **${PORTAL_COST} PE** : il ressort à côté du portail jumeau.` },
          { list: [
            'À la sortie, il est **immobilisé** jusqu\'à la fin du tour.',
            '**1D6** : sur **1 ou 2**, il est aussi **désorienté** (aveuglé jusqu\'à la fin du tour).',
            'Les résistances de rôle (mage, tireur : 4+) jouent.',
            'Le porteur de la Grande Bannière ne prend pas les portails.',
          ] },
          { img: 'portail', caption: 'Un portail des Mines de mithril.' },
        ],
      },
      {
        id: 'arenes', title: 'Particularités de chaque arène', keywords: ['arène', 'carte', 'map', 'saison', ...ARENAS.map((a) => a.nom)],
        blocks: ARENAS.flatMap((a) => {
          const info = arenaInfo(a);
          return [
            { h: a.nom, faction: a.faction },
            { p: info.place },
            ...(info.rules.length ? [{ list: info.rules.filter((r) => r.key !== 'bases').map((r) => `**${r.title}** : ${r.text}`) }] : []),
            ...(info.seasons ? [{ list: SEASONS.map((s) => `**${s.nom}** : ${s.effet}`) }] : []),
            ...(a.bases?.length ? [{ p: '**Grande Bannière** : oui (chapitre 8, section suivante).' }] : []),
          ];
        }),
      },
      {
        id: 'banniere', title: 'La Grande Bannière', keywords: ['bannière', 'capture', 'porteur', 'planter', 'base', 'ébranlé', 'sauver', 'drapeau'],
        blocks: [
          { p: 'Dans les arènes à **bases**, chaque camp a sa bannière dressée sur sa base. Le but : voler la bannière adverse et la **planter sur sa propre base**.' },
          { fig: 'banner', caption: 'Le parcours de la bannière.' },
          { steps: [
            `**Prendre** : depuis la base adverse (case de la bannière ou voisine), d'un clic : **gratuit**. Au sol : **${PICKUP_COST} PE**.`,
            `**Porter** : le héros devient **Porteur de Grande Bannière** : il ne court pas, se déplace de **${BANNER_MAX_MOVE} cases au plus** (moins si son MOUV est plus bas), ne prend pas de portail et ne peut pas être immobilisé.`,
            `**Planter** : sur sa base ou à côté, d'un clic : **${PLANT_COST} PE**. La bannière volée trône chez les voleurs, l'autre disparaît.`,
          ] },
          { img: 'porteur', caption: 'Un porteur : la bannière adverse dans le dos, l\'icône de porteur au-dessus de sa jauge.' },
          { p: `**Récompense**, pour toute l'équipe et jusqu'à la fin de la partie : +1 dé sur sa meilleure attaque (ATT ou TIR, ATT à égalité), +${BANNER_BONUS.DEF} DEF, +${BANNER_BONUS.SORT} SORT (pour qui lance des sorts), +${BANNER_BONUS.PV} PV. Et **${SCORE.plant} points**.` },
          { img: 'capture', caption: 'La capture : fenêtre de victoire et bannière qui trône sur la base.' },
          { note: 'Sous la moitié de ses PV, ou mis K.O., le porteur **lâche** la bannière sur une case voisine, la plus loin possible de sa base. Il est **Ébranlé** : il ne peut plus la porter jusqu\'à la fin du tour suivant. Pas de relais : on ne passe pas la bannière à un allié.', tone: 'warn' },
          { p: 'Sa **propre** bannière tombée au sol, on la **sauve** en la renvoyant sur sa base, pour un coût qui dépend de la distance :' },
          { table: { head: ['Distance à sa base', 'Coût'], rows: [['2 cases ou moins', '1 PE'], ['3 ou 4 cases', '2 PE'], ['5 à 8 cases', '3 PE'], ['9 cases et plus', '4 PE']] } },
          { p: 'Une bannière **dressée sur sa base bloque la case** : on ne marche pas dessus. Volée, la base se traverse.' },
        ],
      },
    ],
  },
  {
    id: 'points', num: 9, title: 'Fin de partie et points', icon: 'ui/victoire', glyph: '★',
    sections: [
      {
        id: 'bareme', title: 'Le barème', keywords: ['points', 'score', 'barème', 'décompte', 'tour 14'],
        blocks: [
          { p: `Si les deux camps ont encore des héros debout à la fin du **tour ${LAST_TDJ}**, la partie se joue aux points.` },
          { table: {
            head: ['Action', 'Points'],
            rows: [
              ['Bannière adverse plantée', SCORE.plant],
              ['Héros adverse mis K.O.', SCORE.ko],
              ['Bannière sauvée (sa bannière tombée, renvoyée sur sa base)', SCORE.returned],
              ['Orbe ramassée', `${SCORE.picked} par orbe`],
              ['Orbe en réserve à la fin', `${SCORE.reserve} par orbe`],
              ['Le plus de dégâts infligés (PV + armure)', `${SCORE.damage} (personne à égalité)`],
            ],
          } },
          { p: '**Égalité de points** : le camp qui garde le plus de PV (en pourcentage) l\'emporte, puis celui qui a le plus de héros debout ; sinon, match nul.' },
          { note: `Le score s'affiche en direct sous la réserve de PE, et le compteur « Tour x / ${LAST_TDJ} » passe à l'orange à l'avant-dernier tour, au rouge au dernier.`, tone: 'tip' },
        ],
      },
    ],
  },
  {
    id: 'interface', num: 10, title: 'L\'interface', icon: 'ui/zoom', glyph: '🖥',
    sections: [
      {
        id: 'ecran', title: 'L\'écran de jeu', keywords: ['interface', 'écran', 'panneau', 'bandeau', 'menu'],
        blocks: [
          { img: 'attaque', caption: 'En partie : bandeau des tours en haut, équipes à gauche et à droite, héros actif en bas.' },
          { defs: [
            ['Bandeau du haut', 'Le tour en cours et l\'ordre des héros. Un clic sur un portrait ouvre sa fiche.'],
            ['Panneaux d\'équipe', 'Réserve de PE, score, orbes (et l\'échange) et les héros avec leurs PV et leur armure.'],
            ['Barre du bas', 'Le héros actif : actions, compétences par rang, Fin d\'activation.'],
            ['Outils (en haut à droite)', 'Chrono, dés, portées, vue dégagée, zoom, son, journal, menu.'],
          ] },
        ],
      },
      {
        id: 'vue-degagee', title: 'La vue dégagée et le code des cases bloquantes',
        keywords: ['vue dégagée', 'xray', 'bloquant', 'obstacle', 'couleur', 'code', 'décor bas', 'ligne de vue', 'Maj'],
        blocks: [
          { p: 'Le bouton **œil** (ou la touche **Maj** maintenue) rend le décor et les héros transparents et colore chaque case bloquante selon ce qu\'elle bloque. Une légende s\'affiche en bas à gauche, limitée à ce que contient l\'arène.' },
          { defs: [
            ['🟥 Rouge : passage et vue', 'Rochers, murs, colonnes, arbres… On ne passe pas et on ne voit pas à travers.'],
            ['🟨 Jaune : passage seulement', 'Décor bas (buissons, tas d\'os, souches, tuyaux…), portails, bannières dressées : on ne passe pas, mais on voit et on tire par-dessus.'],
            ['⬛ Gris : le vide', 'Gouffres et trémies : on ne s\'y arrête pas, mais on voit et on tire au-dessus.'],
            ['Héros', 'Bloquent le passage et la vue (sauf pour les soins, qui passent par-dessus).'],
          ] },
          { note: 'Aucun décor ne bloque la vue sans bloquer le passage.', tone: 'tip' },
          { img: 'vue-degagee', caption: 'Clairière des saisons en vue dégagée : colonnes en rouge, décor bas et portails en jaune.' },
        ],
      },
      {
        id: 'raccourcis', title: 'Raccourcis', keywords: ['raccourci', 'clavier', 'touche', 'espace', 'R', 'tourner', 'zoom'],
        blocks: [
          { table: {
            head: ['Touche', 'Effet'],
            rows: [
              ['Espace', 'Fin d\'activation'],
              ['1 à 8', 'Action ou compétence du héros actif'],
              ['R / Maj + R', 'Tourner le plateau d\'un quart de tour'],
              ['Maj (maintenue)', 'Vue dégagée le temps de l\'appui'],
              ['L', 'Livre des règles'],
              ['Échap', 'Annuler, fermer une fenêtre'],
            ],
          } },
        ],
      },
      {
        id: 'journal', title: 'Le journal', keywords: ['journal', 'historique', 'log', 'jets de dés'],
        blocks: [
          { p: 'Le **journal** (bouton en haut à droite) reprend toute la partie, tour par tour, avec le détail de chaque jet de dés. Il se filtre : attaques, compétences, soins et états.' },
          { img: 'journal', caption: 'Le journal de la partie.' },
        ],
      },
    ],
  },
  {
    id: 'factions', num: 11, title: 'Les factions', icon: 'ui/banniere', glyph: '⚑',
    sections: Object.entries(FACTIONS_INFO).map(([id, f]) => ({
      id: `faction-${id}`, title: f.nom, faction: id, keywords: ['faction', f.nom],
      blocks: [{ p: f.orientation }],
    })),
  },
];

// ---------------------------------------------------------------------------
// Recherche
// ---------------------------------------------------------------------------

/** Texte sans accents, en minuscules, sans le gras : pour comparer. */
export const fold = (t) => String(t ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\*\*/g, '').toLowerCase();

const blockText = (b) => [
  b.p, b.note, b.h, b.caption, ...(b.list ?? []), ...(b.steps ?? []),
  ...(b.table ? [...b.table.head, ...b.table.rows.flat()] : []), ...(b.defs ?? []).flatMap((d) => d.slice(0, 2)),
].filter((x) => x != null).join(' ');

/** Index : une entrée par section, avec son texte complet replié. */
export const INDEX = CHAPTERS.flatMap((c) => c.sections.map((s) => ({
  chapter: c, section: s, ref: `${c.num}.${c.sections.indexOf(s) + 1}`,
  title: fold(s.title), keys: fold((s.keywords ?? []).join(' ')), text: fold(s.blocks.map(blockText).join(' ')),
})));

/**
 * Sections qui contiennent tous les mots de la recherche, les plus pertinentes d'abord (titre > mots-clés > texte).
 * Renvoie [{ chapter, section, ref, score }].
 */
export function searchRules(query) {
  const words = fold(query).split(/[\s,;.']+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  return INDEX.map((e) => {
    let score = 0;
    for (const w of words) {
      const s = (e.title.includes(w) ? 6 : 0) + (e.keys.includes(w) ? 4 : 0) + (e.text.includes(w) ? 1 : 0);
      if (!s) return null;
      score += s;
    }
    return { ...e, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score);
}

/** Mots-clés suggérés sous la recherche. */
export const SUGGESTED = ['bannière', 'PE', 'dés', 'critique', 'engagé', 'portail', 'orbes', 'XP', 'poison', 'points', 'course', 'ligne de vue'];
