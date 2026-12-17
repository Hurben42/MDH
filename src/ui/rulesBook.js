/**
 * Livre des règles : le contenu, structuré en chapitres → sections → blocs. Une seule source pour le livre du jeu
 * (fenêtre en partie, page depuis l'accueil). Les chiffres viennent du moteur : si une règle change, le livre suit.
 *
 * Bloc : { p } paragraphe · { list } puces · { steps } étapes numérotées · { table: { head, rows } } ·
 *        { img, caption, marks? } capture du jeu (src/assets/rules/<img>.webp), `marks` : pastilles numérotées
 *        [{ n, x, y }] en % · { fig, caption } schéma (RulesFigures) · { note, tone: 'tip' | 'warn' } encadré ·
 *        { defs: [[terme, définition, icône?]] } lexique · { faction: id } fiche de faction · { arena: id } arène ·
 *        { cats: true } couleurs des compétences.
 * Le texte accepte **gras** et des liens soulignés, comme dans le journal :
 *   [[Hönur]] fiche du héros · [[Hönur:Chaud devant]] compétence d'un héros (ou [[Chaud devant]] si le nom est unique) ·
 *   [[#banniere|texte]] lien vers une section (son id). Survol : la carte ; clic : la fiche en surimpression ou la section.
 * `keywords` : mots-clés de la recherche (en plus du titre et du texte).
 */
import {
  TEAM_PE, ATTACK_COST, LAST_TDJ, SCORE, ORB_SHOP, ORB_SPAWN, BANNER_MAX_MOVE, BANNER_BONUS, PICKUP_COST, PLANT_COST,
  PORTAL_COST, BLIND_NEED, XP_CRIT, XP_KILL, SEASONS, CONDITIONS,
} from '../engine/game.js';
import { XP_TIERS } from '../engine/ranks.js';
import { HEAL_CRIT_PV } from '../engine/dice.js';
import { HEAL_COST } from '../engine/core.js';
import { ROLE_PASSIVES, ROLE_NEED } from '../engine/skillDefs.js';
import { ARENAS } from '../engine/maps.js';
import { FACTIONS_INFO } from '../data/factionsInfo.js';
import { arenaInfo } from './arenaInfo.js';
import { FACTIONS_LORE } from '../data/factionsLore.js';
import { HEROS_LORE } from '../data/herosLore.js';
import herosData from '../data/HerosData.json' with { type: 'json' };

/** Tous les héros du jeu (données brutes, comme à la sélection). */
/** Héros jouables : les héros annoncés (`bientot`) n'entrent dans le livre qu'une fois codés. */
export const RAW_HEROES = herosData.HerosData.filter((h) => !h.bientot);
const FACTION_ORDER = Object.keys(FACTIONS_INFO).sort((a, b) => FACTIONS_INFO[a].nom.localeCompare(FACTIONS_INFO[b].nom, 'fr'));
// Les héros d'une faction se présentent par ordre alphabétique.
const heroesOf = (faction) => RAW_HEROES.filter((h) => h.faction === faction).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));

const removable = Object.entries(CONDITIONS).filter(([, c]) => c.removable).map(([n]) => n);

/** Les sections, dans l'ordre où elles ont été écrites ; CHAPTERS (plus bas) les range pour la lecture. */
const SOURCE = [
  {
    id: 'but', num: 1, title: 'Le but du jeu',
    sections: [
      {
        id: 'presentation', title: 'En deux mots', keywords: ['présentation', 'principe', 'joueurs', 'équipe'],
        blocks: [
          { p: 'Deux camps s\'affrontent : **contre l\'IA** (Duel, en Facile, Normal ou Difficile) ou **entre amis** sur le même écran. Chaque camp choisit une [[#factions|faction]] et **3 héros**, puis les envoie dans une [[#arenes-liste|arène]] vue en 3D isométrique, découpée en cases.' },
          { p: 'On joue chacun son tour, un héros à la fois : se déplacer, attaquer, lancer des [[#competences|compétences]]. Les héros gagnent de l\'[[#xp|expérience]], éveillent de nouvelles compétences et ramassent des [[#orbes|orbes]].' },
          { img: 'plateau', caption: 'Une partie dans les Mines de mithril : les bleus (Joueur 1) à gauche, les rouges (Joueur 2) à droite.' },
        ],
      },
      {
        id: 'victoire', title: 'Gagner la partie', keywords: ['victoire', 'gagner', 'fin', 'KO', 'points', 'tour 14', 'dernier tour'],
        blocks: [
          { list: [
            '**Victoire immédiate** : tous les héros adverses sont mis [[#ko|K.O.]]',
            `**Sinon, aux points** : à la fin du tour ${LAST_TDJ}, on compte les points des deux camps (voir [[#bareme|le barème]]).`,
          ] },
          { fig: 'end', caption: 'Deux façons de finir une partie.' },
        ],
      },
    ],
  },
  {
    id: 'factions-ch', num: 2, title: 'Les factions',
    sections: [
      {
        id: 'factions', title: 'Dix factions, dix façons de jouer', keywords: ['faction', 'style de jeu', 'peuple', 'choix', 'héros'],
        blocks: [
          { p: 'Chaque faction réunit **5 ou 6 héros** au style commun, et possède son **arène**. Avant la partie, chaque joueur en choisit une, puis **3 de ses héros**. Survolez un nom souligné pour voir sa carte, cliquez pour ouvrir sa fiche.' },
          { table: {
            head: ['Faction', 'Style de jeu', 'Héros'],
            rows: FACTION_ORDER.map((id) => [`[[#faction-${id}|${FACTIONS_INFO[id].nom}]]`, FACTIONS_LORE[id]?.tagline ?? FACTIONS_INFO[id].orientation, heroesOf(id).map((h) => `[[${h.nom}]]`).join(', ')]),
            emblems: true,
          } },
        ],
      },
      ...FACTION_ORDER.map((id) => ({
        id: `faction-${id}`, title: FACTIONS_INFO[id].nom, faction: id,
        keywords: ['faction', FACTIONS_INFO[id].nom, ...heroesOf(id).map((h) => h.nom), ...(FACTIONS_LORE[id]?.strengths ?? [])],
        blocks: [{ faction: id }],
      })),
    ],
  },
  {
    id: 'preparation', num: 3, title: 'Préparer la partie',
    sections: [
      {
        id: 'selection', title: 'Factions et héros', keywords: ['faction', 'héros', 'sélection', 'choix', 'draft', 'équipe'],
        blocks: [
          { steps: [
            'Chaque joueur choisit sa [[#factions|faction]]. Entre amis, deux joueurs peuvent prendre la même ; **contre l\'IA**, on choisit la sienne seul : l\'IA en prend une **autre**, que l\'on découvre à l\'écran suivant.',
            'Chacun choisit ensuite **3 héros** de sa faction, à tour de rôle (l\'IA choisit les siens seule). Entre amis, l\'écran « Prêts au combat » propose aussi le [[#chrono|chrono]].',
            'L\'[[#arenes-liste|arène]] est tirée au sort parmi celles du jeu.',
          ] },
          { img: 'selection', caption: 'Choix des héros : la fiche montre le rôle, les caractéristiques et [[#competences|l\'arbre des talents]].' },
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
          { img: 'initiative', caption: 'Le Joueur 1 a fait 5 contre 3 : à lui de choisir, commencer ou changer d\'arène.' },
        ],
      },
      {
        id: 'placement', title: 'Le placement', keywords: ['placement', 'zone de départ', 'déploiement', 'placer'],
        blocks: [
          { p: 'Les joueurs placent leurs héros **un par un, chacun son tour**, en commençant par le premier joueur. Un héros se pose sur une case libre de la **zone de départ** de son camp (cases colorées).' },
          { img: 'placement', caption: 'Zone de départ des bleus (Joueur 1) : on clique un héros, puis une case.' },
        ],
      },
    ],
  },
  {
    id: 'heros', num: 4, title: 'Les héros',
    sections: [
      {
        id: 'caracteristiques', title: 'Les caractéristiques',
        keywords: ['caractéristiques', 'stats', 'PV', 'armure', 'ARM', 'ATT', 'TIR', 'DEF', 'MOUV', 'CàC', 'allonge', 'DIST', 'portée', 'SORT', 'XP'],
        blocks: [
          { defs: [
            ['Points de vie|PV', 'À 0, le héros est mis [[#ko|K.O.]] et quitte le plateau.', 'pv'],
            ['Armure|ARM', 'Absorbe les dégâts **avant** les PV. Chaque point d\'armure qui absorbe un dégât est **perdu**.', 'armure'],
            ['Attaque|ATT', 'Nombre de dés lancés au [[#cac|corps à corps]].', 'att'],
            ['Tir|TIR', 'Nombre de dés lancés [[#distance|à distance]]. Un héros sans TIR ne tire pas.', 'tir'],
            ['Défense|DEF', 'Nombre de dés lancés pour [[#des|parer]] une attaque.', 'def'],
            ['Mouvement|MOUV', 'Nombre de cases parcourues en [[#deplacement|marchant]].', 'mouv'],
            ['Allonge|CàC', 'Distance de frappe au corps à corps : **1** = les 8 cases autour, **2** = un carré de 5 × 5.', 'cac'],
            ['Portée|DIST', 'Portée du tir, des sorts et des soins, diagonales comprises.', 'dist'],
            ['Sort|SORT', 'Puissance magique : dés de l\'**attaque magique** d\'un mage, ou dés de [[#soin|soin]] d\'un soigneur.', 'sort'],
            ['Expérience|XP', 'Gagnée pendant la partie : elle [[#xp|éveille]] des compétences.', 'xp'],
          ] },
          { p: 'Exemple : ouvrez la fiche de [[Hönur]] (tank Dévian) ou de [[Sukel]] (mage Scribs) pour comparer.' },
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
        id: 'competences', title: 'Les compétences', keywords: ['compétence', 'skill', 'passif', 'rang', 'PE', 'ultime', 'catégorie', 'couleur'],
        blocks: [
          { p: 'Chaque héros a ses **compétences**, dans la [[#barre-action|barre d\'action]] quand il est actif. Une compétence active coûte des **PE** ; une **passive** agit toute seule.' },
          { list: [
            '**Rang I** (passives et compétences à 1–2 PE) : acquises dès le début.',
            '**Rang II** (3 PE) et **rang III** (4–5 PE, ultimes) : verrouillées, elles s\'[[#xp|éveillent]] avec l\'expérience.',
          ] },
          { p: 'La **couleur** du cadre d\'une compétence dit ce qu\'elle fait :' },
          { cats: true },
          { p: 'Exemples : [[Hönur:Chaud devant]] (mouvement, 2 PE), [[Sukel:Pluie contagieuse]] (poison en zone, 4 PE), [[Aata:Regain victorieux]] (passif).' },
        ],
      },
    ],
  },
  {
    id: 'tour', num: 5, title: 'Le tour de jeu',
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
            `Les héros touchés par ${removable.join(', ')} perdent **1 PV** chacun ([[#etats|les états]]).`,
            'S\'il reste des PE, chaque joueur peut **supprimer** un de ces malus pour **1 PE**.',
            'Les états d\'un tour (immobilisation, aveuglement) s\'effacent.',
            'Le tour suivant commence : la fenêtre « Tour de jeu » fait le bilan et affiche le [[#bareme|score]].',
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
              ['[[#deplacement|Marcher]]', 'gratuit'],
              ['[[#course|Courir]]', '1 PE'],
              ['[[#cac|Attaque de base]] (CàC, tir, attaque magique)', `${ATTACK_COST} PE`],
              ['[[#engagement|Se désengager]]', '1 PE'],
              ['[[#competences|Compétence]]', 'son coût (1 à 5 PE)'],
              ['Ramasser des [[#orbes|orbes]] ou une [[#banniere|bannière]] au sol', `${PICKUP_COST} PE`],
              ['Supprimer un malus en [[#fin-de-tour|fin de tour]]', '1 PE'],
            ],
          } },
        ],
      },
    ],
  },
  {
    id: 'activation', num: 6, title: 'Activer un héros',
    sections: [
      {
        id: 'actions', title: 'Ce que fait un héros', keywords: ['actions', 'activation', 'fin d\'activation', 'une fois'],
        blocks: [
          { p: 'On clique un de ses héros (sur le plateau ou dans le bandeau) pour l\'activer. Pendant son activation, il peut, dans l\'ordre qu\'il veut :' },
          { fig: 'actions', caption: 'Les actions d\'une activation.' },
          { list: [
            'se **déplacer une fois** ([[#deplacement|marcher]] ou [[#course|courir]]) ;',
            'faire **une attaque de base** ([[#cac|corps à corps]], [[#distance|tir ou magie]]) ;',
            'lancer ses **compétences** (chacune une fois) ;',
            'puis cliquer **Fin d\'activation** (ou Espace).',
          ] },
        ],
      },
      {
        id: 'barre-action', title: 'La barre d\'action', keywords: ['barre d\'action', 'barre', 'action', 'slot', 'raccourci', 'verrouillée', 'éveiller', 'utilisée', 'épuisé', 'ciblez', 'info-bulle', 'passifs'],
        blocks: [
          { p: 'Quand un héros est actif, la barre en bas de l\'écran regroupe tout ce qu\'il peut faire.' },
          { img: 'barre', caption: 'La barre d\'action de Kaliana.', marks: [{ n: 1, x: 11, y: 10 }, { n: 2, x: 30, y: 52 }, { n: 3, x: 44, y: 35 }, { n: 4, x: 64, y: 35 }, { n: 5, x: 91, y: 38 }] },
          { defs: [
            ['① Passifs', 'Les compétences qui se déclenchent seules (rôle, passifs). Survolez-les pour lire leur effet.'],
            ['② Le héros', 'Son nom, ses PV et son armure. Cliquez dessus pour ouvrir sa fiche.'],
            ['③ Actions', 'Les actions de base, numérotées 1, 2, 3…, dans cet ordre : déplacement (gratuit), corps à corps, tir (ou attaque magique), soin s\'il en a, course, désengagement.'],
            ['④ Rangs I, II, III', 'Ses compétences, rangées par rang, avec leur coût en PE. Chacune se lance avec la touche du numéro écrit sur sa case.'],
            ['⑤ Fin d\'activation', 'Termine le tour du héros (Espace). Les PE restants restent à l\'équipe. À côté, le chrono de l\'activation.'],
          ] },
          { p: 'Sous chaque case, une mention dit où elle en est :' },
          { table: {
            head: ['Mention', 'Ce que ça veut dire'],
            rows: [
              ['1 PE, 2 PE…', 'Disponible : un clic la prépare, puis on clique la cible sur le plateau.'],
              ['Ciblez', 'Préparée : choisissez une case ou un héros (Échap pour annuler).'],
              ['Grisée', 'Pas possible maintenant. La raison s\'affiche au survol (⛔ Aucun ennemi à portée…).'],
              ['🔒 Bloquée', 'Rang II ou III pas encore éveillé : il faut de l\'[[#xp|expérience]].'],
              ['✦ Éveiller', 'Le héros a un point d\'éveil : un clic, puis **Confirmer**, éveille la compétence.'],
              ['Utilisée', 'Déjà lancée par ce héros ce tour-ci.'],
              ['Épuisé', 'Une compétence du même groupe a déjà servi ce tour.'],
              ['Pastille chiffrée', 'Nombre d\'effets de cette compétence encore en jeu (pièges, totems, invocations).'],
            ],
          } },
          { img: 'barre-info', caption: 'Au survol : nom, catégorie (couleur), coût, dés lancés et effet ; la zone visée s\'allume sur le plateau. Maj affiche les précisions de règle.' },
          { img: 'barre-raison', caption: 'Une action impossible pour l\'instant : la raison s\'affiche en rouge au bas de l\'info-bulle.' },
          { note: 'Survoler une action montre aussi sa **portée** sur le plateau : les cases visées s\'allument dans la couleur de la compétence.', tone: 'tip' },
        ],
      },
      {
        id: 'deplacement', title: 'Se déplacer', keywords: ['déplacement', 'marcher', 'MOUV', 'diagonale', 'obstacle', 'case'],
        blocks: [
          { p: 'Un héros marche jusqu\'à **MOUV** cases, **sans diagonale**. Le décor, les héros, les [[#portails|portails]] et les [[#banniere|bannières]] dressées **bloquent** le passage.' },
          { fig: 'move', caption: 'MOUV 3 : les cases atteignables contournent le rocher.' },
          { img: 'heros-actif', caption: 'Kaliana est active : ses cases de déplacement s\'allument en jaune, la portée de son attaque magique est cerclée de violet.' },
        ],
      },
      {
        id: 'course', title: 'Courir', keywords: ['course', 'courir', 'sprint', '1D6'],
        blocks: [
          { p: 'Pour **1 PE**, avant de bouger, le héros **court** : il se déplace de **MOUV + 1D6** cases.' },
          { cards: [{ action: 'run', cat: 'move', name: 'Course', cost: '1 PE', text: 'Le héros lance **1D6** et se déplace de **MOUV + le dé** cases, à la place de sa marche. À choisir **avant** d\'avoir bougé.' }] },
          { img: 'action-course', caption: 'La Course dans la barre d\'action de Nerdaël, avec son info-bulle.' },
          { note: 'Après une course, plus aucune attaque ce tour-ci, et seulement quelques compétences de soutien. Le porteur de la [[#banniere|Grande Bannière]] ne court pas.', tone: 'warn' },
          { h: 'Aller plus loin sans courir' },
          { p: 'Certaines compétences allongent le déplacement sans les contraintes de la course :' },
          { cards: ['Nerdaël|Rapidité féline', 'Oka|Vol silencieux'] },
        ],
      },
      {
        id: 'engagement', title: 'Engagement et désengagement', keywords: ['engagement', 'engagé', 'désengager', 'corps à corps', 'CàC'],
        blocks: [
          { p: 'Quand un héros attaque au [[#cac|corps à corps]], l\'attaquant et sa cible sont **engagés** l\'un avec l\'autre.' },
          { list: [
            'Un héros engagé **ne peut ni marcher ni tirer** : il ne peut que frapper au corps à corps.',
            'Pour partir, il se **désengage** (1 PE) avant de bouger, puis marche normalement.',
          ] },
          { cards: [{ action: 'disengage', cat: 'control', name: 'Désengagement', cost: '1 PE', text: 'Le héros **quitte le corps à corps** sans riposte : il peut de nouveau marcher, courir et tirer ce tour-ci.' }] },
          { img: 'action-desengagement', caption: 'Le Désengagement dans la barre d\'action. Ici Nerdaël n\'est pas au contact : l\'action est grisée et la raison s\'affiche en rouge.' },
          { h: 'Quitter le corps à corps autrement' },
          { p: 'Plusieurs héros ont une compétence qui les sort du contact, souvent mieux que le désengagement :' },
          { cards: ['Azrok|Recul', 'Groum|Bottes à ressort', 'Wagu|Fumigène', 'Elyth|Pas de velours'] },
        ],
      },
      {
        id: 'soin', title: 'Soigner', keywords: ['soin', 'soigner', 'soigneur', 'PV', 'critique'],
        blocks: [
          { p: `Un soigneur (SORT noté « n/x+ », comme [[Nerdaël]] ou [[Groum]]) lance, pour **${HEAL_COST} PE**, **n dés** sur un allié à portée : chaque dé à **x+** rend **1 PV**, chaque **6** en rend **${HEAL_CRIT_PV}**. Un seul soin de base **par équipe et par tour**. Le soin passe par-dessus les héros ; seul le décor coupe la vue.` },
          { cards: [{ action: 'heal', cat: 'support', name: 'Soin', cost: `${HEAL_COST} PE`, text: `Le soigneur lance ses dés de **SORT** sur un allié à portée : **1 PV** par dé réussi, **${HEAL_CRIT_PV} PV** sur un 6. [[Nerdaël]], SORT « 3/5+ », lance 3 dés qui soignent sur 5 ou 6.` }] },
          { img: 'action-soin', caption: 'Nerdaël survole le Soin dans sa barre d\'action : ses dés, son coût et son effet.' },
          { h: 'Les compétences de soutien' },
          { p: 'Au-delà du soin de base, chaque soigneur a ses propres compétences : rendre des PV, retirer les [[#etats|états]], renforcer un allié.' },
          { cards: ['Nerdaël|Sommeil réparateur', 'Nerdaël|Eau de source'] },
          { frames: 'elfe/nerdael-eau-de-source', caption: 'Eau de source, telle qu\'elle se joue sur le plateau : cinq images, de l\'incantation au jaillissement.' },
        ],
      },
    ],
  },
  {
    id: 'combat', num: 7, title: 'Le combat',
    sections: [
      {
        id: 'cac', title: 'Attaque au corps à corps', keywords: ['corps à corps', 'CàC', 'mêlée', 'allonge', 'ATT'],
        blocks: [
          { p: `Pour **${ATTACK_COST} PE**, le héros frappe un ennemi à son **allonge** (diagonales comprises) avec ses dés d'**ATT**. Il est alors [[#engagement|engagé]] avec sa cible.` },
          { fig: 'reach', caption: 'Allonge 1 : les 8 cases autour. Allonge 2 : un carré de 5 × 5 (les Nalga, comme [[Aata]]).' },
        ],
      },
      {
        id: 'distance', title: 'Attaque à distance et ligne de vue', keywords: ['tir', 'distance', 'portée', 'DIST', 'ligne de vue', 'vue', 'magie', 'attaque magique'],
        blocks: [
          { p: `Pour **${ATTACK_COST} PE** (2 PE pour certains héros), un tireur vise un ennemi à sa **portée** avec ses dés de **TIR** ; un mage sans TIR frappe avec ses dés de **SORT** (attaque magique).` },
          { list: [
            'Il faut une **ligne de vue** : le décor et les héros la coupent.',
            'Le **décor bas** (buissons, tas d\'os, souches) bloque le passage mais pas la vue.',
            'Un héros [[#engagement|engagé]] ne tire pas.',
          ] },
          { fig: 'sight', caption: 'Le rocher cache la cible du haut ; le buisson (décor bas) laisse tirer sur celle du bas.' },
          { note: 'En jeu, la [[#vue-degagee|vue dégagée]] (bouton œil ou touche Maj maintenue) colore chaque case bloquante selon ce qu\'elle bloque : **rouge** passage et vue, **jaune** passage seulement.', tone: 'tip' },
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
          { img: 'des', caption: 'Kaliana lance une attaque magique sur Ulf : 5 dés d\'attaque contre 2 dés de défense. 3 touches dont 1 critique, 2 parades : les deux touches barrées sont parées.' },
          { img: 'apercu-attaque', caption: 'Au survol d\'un ennemi, l\'aperçu (en bas) donne les dés, les dégâts moyens et la chance de K.O.' },
        ],
      },
      {
        id: 'ko', title: 'Mise hors de combat (K.O.)', keywords: ['KO', 'K.O.', 'mort', 'hors de combat', 'éliminé'],
        blocks: [
          { p: `À 0 PV, le héros est **K.O.** : il quitte le plateau pour le reste de la partie. Celui qui l'a mis K.O. gagne **${XP_KILL} XP**, et son camp **${SCORE.ko} points** ([[#bareme|barème]]).` },
        ],
      },
    ],
  },
  {
    id: 'etats-ch', num: 8, title: 'États, expérience et orbes',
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
          { p: 'Les [[#roles|résistances de rôle]] (mage, tireur…) permettent parfois d\'y échapper sur un 4+.' },
          { p: 'Un même état ne se cumule pas : un héros qui le subit déjà est insensible au second s\'il ne dure pas plus longtemps (un état plus long prolonge simplement le premier).' },
          { p: 'Accoutumance : un héros immobilisé, aveuglé ou épuisé 3 fois y résiste jusqu\'à la fin de la partie (pas le poison, le saignement ni la brûlure). Un état jumeau ignoré ne compte pas.' },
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
              [`achète de l'XP avec ${ORB_SHOP.xp.cost} [[#orbes|orbes]]`, '+1'],
            ],
          } },
          { fig: 'xp', caption: `Les paliers d'XP : ${XP_TIERS.join(', ')}.` },
          { list: [
            `**${XP_TIERS[0]} XP** : un point d'éveil pour une compétence de **rang II**.`,
            `**${XP_TIERS[1]} XP** : un point pour un **rang II ou III**.`,
            `**${XP_TIERS[2]} XP** : un dernier point, et la **Maîtrise** (+1 PV max, soin de 2 PV).`,
          ] },
          { p: 'On éveille depuis la [[#barre-action|barre d\'action]] (mention ✦ Éveiller) ou depuis la fiche du héros.' },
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
    id: 'arenes', num: 9, title: 'Les arènes',
    sections: [
      {
        id: 'arenes-liste', title: 'Dix arènes', keywords: ['arène', 'carte', 'map', 'plateau', ...ARENAS.map((a) => a.nom)],
        blocks: [
          { p: 'Chaque faction a son arène, tirée au sort au début de la partie. Chacune a sa forme, son décor et ses règles : [[#portails|portails]], [[#banniere|Grande Bannière]], saisons, vapeur…' },
          { table: {
            head: ['Arène', 'Faction', 'Particularités'],
            rows: ARENAS.map((a) => [`[[#arene-${a.id}|${a.nom}]]`, a.faction ?? '—', arenaInfo(a).rules.map((r) => r.title).join(', ') || '—']),
          } },
        ],
      },
      {
        id: 'portails', title: 'Les portails', keywords: ['portail', 'téléportation', 'désorienté', 'immobilisé', 'aveuglé'],
        blocks: [
          { p: `Un héros à côté d'un portail peut le prendre pour **${PORTAL_COST} PE** : il ressort à côté du portail jumeau.` },
          { list: [
            'À la sortie, il est **immobilisé** jusqu\'à la fin du tour.',
            '**1D6** : sur **1 ou 2**, il est aussi **désorienté** (aveuglé jusqu\'à la fin du tour).',
            'Les [[#roles|résistances de rôle]] (mage, tireur : 4+) jouent.',
            'Le porteur de la [[#banniere|Grande Bannière]] ne prend pas les portails.',
          ] },
          { img: 'portail', caption: 'Un portail des Mines de mithril.' },
        ],
      },
      {
        id: 'banniere', title: 'La Grande Bannière', keywords: ['bannière', 'capture', 'porteur', 'planter', 'base', 'ébranlé', 'sauver', 'drapeau'],
        blocks: [
          { p: 'Dans les arènes à **bases**, chaque camp a sa bannière dressée sur sa base. Le but : voler la bannière adverse et la **planter sur sa propre base**.' },
          { fig: 'banner', caption: 'Le parcours de la bannière.' },
          { steps: [
            `**Prendre** : depuis la base adverse (case de la bannière ou voisine), d'un clic : **gratuit**. Au sol : **${PICKUP_COST} PE**.`,
            `**Porter** : le héros devient **Porteur de Grande Bannière** : il ne [[#course|court]] pas, se déplace de **${BANNER_MAX_MOVE} cases au plus** (moins si son MOUV est plus bas), ne prend pas de [[#portails|portail]] et ne peut pas être immobilisé.`,
            `**Planter** : sur sa base ou à côté, d'un clic : **${PLANT_COST} PE**. La bannière volée trône chez les voleurs, l'autre disparaît.`,
          ] },
          { img: 'porteur', caption: 'Un porteur : la bannière adverse dans le dos, l\'icône de porteur au-dessus de sa jauge.' },
          { p: `**Récompense**, pour toute l'équipe et jusqu'à la fin de la partie : +1 dé sur sa meilleure attaque (ATT ou TIR, ATT à égalité), +${BANNER_BONUS.DEF} DEF, +${BANNER_BONUS.SORT} SORT (pour qui lance des sorts), +${BANNER_BONUS.PV} PV. Et **${SCORE.plant} points** ([[#bareme|barème]]).` },
          { img: 'capture', caption: 'La capture : fenêtre de victoire et bannière qui trône sur la base.' },
          { note: 'Sous la moitié de ses PV, ou mis K.O., le porteur **lâche** la bannière sur une case voisine, la plus loin possible de sa base. Il est **Ébranlé** : il ne peut plus la porter jusqu\'à la fin du tour suivant. Pas de relais : on ne passe pas la bannière à un allié.', tone: 'warn' },
          { p: 'Sa **propre** bannière tombée au sol, on la **sauve** en la renvoyant sur sa base, pour un coût qui dépend de la distance :' },
          { table: { head: ['Distance à sa base', 'Coût'], rows: [['2 cases ou moins', '1 PE'], ['3 ou 4 cases', '2 PE'], ['5 à 8 cases', '3 PE'], ['9 cases et plus', '4 PE']] } },
          { p: 'Une bannière **dressée sur sa base bloque la case** : on ne marche pas dessus. Volée, la base se traverse.' },
        ],
      },
      ...ARENAS.map((a) => {
        const info = arenaInfo(a);
        return {
          id: `arene-${a.id}`, title: a.nom, arenaFaction: a.faction,
          keywords: ['arène', a.nom, a.faction, ...info.rules.map((r) => r.title)].filter(Boolean),
          blocks: [{ arena: a.id }],
        };
      }),
    ],
  },
  {
    id: 'points', num: 10, title: 'Fin de partie et points',
    sections: [
      {
        id: 'bareme', title: 'Le barème', keywords: ['points', 'score', 'barème', 'décompte', 'tour 14'],
        blocks: [
          { p: `Si les deux camps ont encore des héros debout à la fin du **tour ${LAST_TDJ}**, la partie se joue aux points.` },
          { table: {
            head: ['Action', 'Points'],
            rows: [
              ['[[#banniere|Bannière]] adverse plantée', SCORE.plant],
              ['Héros adverse mis [[#ko|K.O.]]', SCORE.ko],
              ['Bannière sauvée (sa bannière tombée, renvoyée sur sa base)', SCORE.returned],
              ['[[#orbes|Orbe]] ramassée', `${SCORE.picked} par orbe`],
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
    id: 'interface', num: 11, title: 'L\'interface',
    sections: [
      {
        id: 'ecran', title: 'L\'écran de jeu', keywords: ['interface', 'écran', 'panneau', 'bandeau', 'menu'],
        blocks: [
          { img: 'attaque', caption: 'En partie : la frise des tours en haut, les équipes à gauche et à droite, le héros actif en bas, et le face-à-face des dés pendant une attaque.' },
          { defs: [
            ['Frise du haut', 'Le tour en cours et l\'ordre des héros, bleus à gauche, rouges à droite ; ceux qui ont déjà joué sont grisés. À son tour, un clic sur un portrait active le héros.'],
            ['Panneaux d\'équipe', 'Réserve de PE, score, [[#orbes|orbes]] (et l\'échange) et les héros avec leurs PV et leur armure.'],
            ['Barre du bas', 'Le héros actif : voir [[#barre-action|la barre d\'action]].'],
            ['Outils (en haut à droite)', 'Rotation du plateau et zoom ; le bouton **Outils** ([[#chrono|chrono]], [[#vue-degagee|vue dégagée]], portées, son, journal) ; la roue dentée ouvre le menu complet.'],
          ] },
        ],
      },
      {
        id: 'vue-degagee', title: 'La vue dégagée et le code des cases bloquantes',
        keywords: ['vue dégagée', 'xray', 'bloquant', 'obstacle', 'couleur', 'code', 'décor bas', 'ligne de vue', 'Maj'],
        blocks: [
          { p: '**Vue dégagée**, dans le menu **Outils** en haut à droite (ou la touche **Maj** maintenue), rend le décor et les héros transparents et colore chaque case bloquante selon ce qu\'elle bloque. Une légende s\'affiche en bas à gauche, limitée à ce que contient l\'arène.' },
          { defs: [
            ['🟥 Rouge : passage et vue', 'Rochers, murs, colonnes, arbres… On ne passe pas et on ne voit pas à travers.'],
            ['🟨 Jaune : passage seulement', 'Décor bas (buissons, tas d\'os, souches, tuyaux…), [[#portails|portails]], [[#banniere|bannières]] dressées : on ne passe pas, mais on voit et on tire par-dessus.'],
            ['⬛ Gris : le vide', 'Gouffres et trémies : on ne s\'y arrête pas, mais on voit et on tire au-dessus.'],
            ['Héros', 'Bloquent le passage et la vue (sauf pour les soins, qui passent par-dessus).'],
          ] },
          { note: 'Aucun décor ne bloque la vue sans bloquer le passage.', tone: 'tip' },
          { img: 'vue-degagee', caption: 'Mines de mithril en vue dégagée : statues et colonnes en rouge, portails et bannières en jaune.' },
        ],
      },
      {
        id: 'raccourcis', title: 'Raccourcis', keywords: ['raccourci', 'clavier', 'touche', 'espace', 'R', 'tourner', 'zoom'],
        blocks: [
          { table: {
            head: ['Touche', 'Effet'],
            rows: [
              ['Espace', 'Fin d\'activation'],
              ['1 à 8', 'Action ou compétence du héros actif ([[#barre-action|barre d\'action]])'],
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
          { p: 'Le **journal** (menu **Outils**, en haut à droite) reprend toute la partie, tour par tour, avec le détail de chaque jet de dés. Il se filtre : attaques, compétences, soins et états. Comme ici, les noms soulignés s\'ouvrent au survol.' },
          { img: 'journal', caption: 'Le journal de la partie.' },
        ],
      },
    ],
  },
];

/** Sections ajoutées à la refonte du livre : bonus et malus, chrono. */
const EXTRA = [
  {
    id: 'bonus-malus', title: 'Bonus et malus', keywords: ['bonus', 'malus', 'modificateur', '+1D', '-1D', 'dé', 'cumul', 'durée', 'fin du tour', 'activation', 'partie'],
    blocks: [
      { p: 'Compétences, arènes, bannière ou totems modifient les caractéristiques d\'un héros. Un **bonus** ajoute, un **malus** retire : « **+1D ATT** » = un dé d\'attaque de plus, « **−1D DEF** » = un dé de défense de moins, « **+1 MOUV** » = une case de plus.' },
      { defs: [
        ['Dés d\'ATT, de TIR, de SORT', 'Plus ou moins de dés lancés pour attaquer ou soigner.', 'states/att-bonus'],
        ['Dés de DEF', 'Plus ou moins de dés pour parer.', 'states/def-bonus'],
        ['MOUV, portée, allonge', 'Plus ou moins de cases pour marcher, tirer ou frapper.', 'states/mouv-bonus'],
        ['Dégâts', '« +1 dégât » : un dégât de plus quand le coup porte.', 'states/dmg-bonus'],
        ['Critique', '« Critique sur 5+ » : un 5 compte aussi comme un 6 (critique, imparable).', 'states/crit-bonus'],
        ['Armure', 'Des points d\'armure en plus, perdus comme les autres quand ils absorbent un dégât.', 'states/armure-bonus'],
      ] },
      { p: 'Les bonus et les malus **se cumulent** (deux +1D ATT donnent +2D). Une caractéristique ne descend jamais sous 0.' },
      { table: {
        head: ['Durée', 'Quand il s\'efface'],
        rows: [
          ['Le temps d\'une activation', 'à la fin de l\'activation du héros'],
          ['Le tour', 'à la [[#fin-de-tour|fin du tour de jeu]]'],
          ['Sa prochaine activation', 'malus infligés à un ennemi : ils pèsent sur son prochain tour, puis s\'effacent'],
          ['Tant qu\'il reste à portée', 'auras et totems : le bonus suit la position du héros'],
          ['Toute la partie', '[[#banniere|bannière]] plantée, Maîtrise ([[#xp|XP]]), certaines compétences'],
        ],
      } },
      { note: 'Sur le plateau, un bonus s\'annonce en **vert** au-dessus du héros, un malus en **orange**. La fiche du héros (clic sur son portrait) liste tout ce qui le touche, avec sa durée.', tone: 'tip' },
    ],
  },
  {
    id: 'chrono', title: 'Le chrono', keywords: ['chrono', 'temps', 'minuteur', '40 secondes', 'secondes', 'rapide'],
    blocks: [
      { p: 'Avec le chrono, chaque activation dure **40 secondes**. **Chaque action** du héros (déplacement, attaque, compétence…) **rend 10 secondes**, sans dépasser 40. À zéro, l\'activation se termine seule.' },
      { list: [
        '**Contre l\'IA**, le chrono est toujours actif.',
        '**Entre amis**, on le choisit sur l\'écran « Prêts au combat » (réglage par défaut dans la page Compte). En partie, on peut l\'allumer depuis le bouton Outils, mais plus l\'éteindre.',
        'Sous 10 secondes, il passe au rouge et bat ; sous 5, il bat plus vite.',
      ] },
    ],
  },
];

const ALL = new Map([...SOURCE.flatMap((c) => c.sections), ...EXTRA].map((s) => [s.id, s]));
// ---------------------------------------------------------------------------
// Illustrations : cartes de compétences « comme en jeu », animations image par image, définitions à icône.
// Ajoutées ici, section par section, pour laisser le texte des règles lisible plus haut.
//   cards  : actions de base ({ action, cat, name, cost, text }) ou « Héros|Compétence »
//   frames : « faction/heros-competence », les cinq images de l'animation sur le plateau
// ---------------------------------------------------------------------------
const noAccent = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const BASE = {
  move: { action: 'move', cat: 'move', name: 'Déplacement', cost: 'Gratuit', text: 'Le héros marche jusqu\'à **MOUV** cases, sans diagonale. Une fois par activation.' },
  melee: { action: 'melee', cat: 'damage', name: 'Corps à corps', cost: '1 PE', text: 'Attaque de base sur un ennemi à portée d\'**allonge**, avec les dés d\'**ATT**. Engage le combat.' },
  ranged: { action: 'ranged', cat: 'damage', name: 'Tir', cost: '1 PE', text: 'Attaque de base sur un ennemi à **portée** et en vue, avec les dés de **TIR**.' },
  magic: { action: 'magic', cat: 'magic', name: 'Attaque magique', cost: '1 PE', text: 'L\'attaque de base d\'un mage, avec ses dés de **SORT**. Les héros ne lui bloquent pas la vue, seul le décor la coupe.' },
};
/** Ajoute des blocs à une section : `after` = indice du bloc après lequel insérer (par défaut, à la fin). */
function illustrate(id, blocks, after = null) {
  const sec = ALL.get(id);
  if (!sec) return;
  sec.blocks.splice(after == null ? sec.blocks.length : after + 1, 0, ...blocks);
}
/** Remplace le premier tableau d'une section par des définitions à icône. */
function tableToDefs(id, row) {
  const sec = ALL.get(id), i = sec?.blocks.findIndex((b) => b.table) ?? -1;
  if (i >= 0) sec.blocks[i] = { defs: sec.blocks[i].table.rows.map(row) };
}

// 2 · La puissance des héros
tableToDefs('roles', ([role, passif, effet]) => [`${role}|${passif}`, effet, `classes/${{ tireur: 'archer' }[noAccent(role)] ?? noAccent(role)}`]);
illustrate('competences', [
  { h: 'Quelques exemples' },
  { cards: ['Hönur|Chaud devant', 'Sukel|Pluie contagieuse', 'Aata|Regain victorieux', 'Kalha|Éruption'] },
  { frames: 'drakko/kalha-eruption', caption: 'Éruption de [[Kalha]] : chaque compétence a sa propre animation sur le plateau.' },
  { h: 'L\'arbre des talents' },
  { p: 'Toutes les compétences d\'un héros tiennent dans son **arbre des talents** : les **passifs** en haut (ronds), puis une rangée par rang. On le consulte au choix des héros et, en partie, dans la **fiche** du héros (bouton « Fiche » de son panneau).' },
  { list: [
    'Une compétence **acquise** est en couleur ; une compétence **verrouillée** porte un cadenas et, dans sa pastille violette, l\'XP à atteindre pour l\'éveiller.',
    'Survolez un nœud pour lire sa fiche : coût, catégorie, effet.',
    'Quand un héros a un point d\'éveil, les compétences qu\'il peut débloquer **pulsent en violet** : un clic arme, un second confirme ([[#xp|expérience et éveil]]).',
  ] },
  { tree: 'Kalha', caption: 'L\'arbre de [[Kalha]], tel qu\'on le voit en jeu : survolez ses nœuds.' },
]);
// 3 · Bonus, malus et états
tableToDefs('etats', ([etat, effet, duree]) => [etat, `${effet[0].toUpperCase()}${effet.slice(1)}. **Durée** : ${duree}.`, `states/${noAccent(etat)}`]);
illustrate('etats', [
  { h: 'Des compétences qui infligent un état' },
  { cards: ['Jikh|Enflammade', 'Sukel|Pluie contagieuse', 'Trakna|Souffle aveuglant', 'Jikh|Cri intimidant'] },
  { frames: 'drakko/trakna-souffle-aveuglant', caption: 'Souffle aveuglant de [[Trakna]] : 2 dégâts et l\'aveuglement sur une ligne de 3 cases.' },
], 0);
illustrate('bonus-malus', [
  { h: 'Des compétences qui donnent un bonus' },
  { cards: ['Nerdaël|Rapidité féline', 'Nerdaël|Reflet lunaire'] },
  { frames: 'elfe/nerdael-reflet-lunaire', caption: 'Reflet lunaire de [[Nerdaël]] : un dé de SORT de plus.' },
]);
// 4 · Attaquer
illustrate('cac', [
  { cards: [BASE.melee, 'Kalha|Coup de massue'] },
  { frames: 'drakko/kalha-coup-de-massue', caption: 'Coup de massue de [[Kalha]] : une attaque au corps à corps avec un dé de plus, qui repousse sa cible.' },
]);
illustrate('distance', [
  { cards: [BASE.ranged, BASE.magic, 'Galmir|Tir multiple', 'Ohma|Arc électrique'] },
  { frames: 'elfe/galmir-tir-multiple', caption: 'Tir multiple de [[Galmir]].' },
]);
illustrate('ko', [
  { poses: { hero: 'devian/virgil', poses: [['idle', 'En combat'], ['hurt', 'Touché'], ['ko', 'K.O.']] }, caption: '[[Virgil]] encaisse un coup, puis tombe : à 0 PV, le héros s\'effondre et quitte le plateau.' },
  { p: 'Une équipe dont **tous les héros** sont K.O. perd aussitôt la partie ([[#victoire|gagner la partie]]).' },
]);
// 5 · Agir avec un héros
illustrate('deplacement', [{ cards: [BASE.move] }], 0);
// 6 · Le tour de jeu
{
  const icons = ['actions/move', 'actions/run', 'actions/melee', 'actions/disengage', 'elfe/nerdael-1', 'ui/orbe', 'states/poison'];
  let i = 0;
  tableToDefs('pe', ([action, cout]) => [`${action}|${cout}`, '', icons[i++]]);
}
// 7 · Expérience et orbes
illustrate('xp', [
  { h: 'Ce qu\'on éveille' },
  { p: 'Un point d\'éveil débloque une compétence verrouillée : un **rang II** (3 PE) dès 3 XP, un **rang III** (4–5 PE) à partir de 6 XP.' },
  { cards: ['Kalha|Coup de massue', 'Trakna|Souffle aveuglant'] },
]);
{
  const icons = ['xp', 'ui/chrono', 'states/att-bonus', 'states/dmg-bonus'];
  let i = 0;
  tableToDefs('orbes', ([achat, cout, effet]) => [`${achat}|${cout}`, `${effet[0].toUpperCase()}${effet.slice(1)}.`, icons[i++]]);
}
const pick = (...ids) => ids.map((id) => ALL.get(id));
const ofChapter = (id) => SOURCE.find((c) => c.id === id).sections;

/**
 * Les chapitres, dans l'ordre de lecture : d'abord l'envers du décor (l'écran, la puissance des héros, bonus,
 * malus et états, l'attaque, les actions), puis le tour de jeu, la progression, le déroulé d'une partie,
 * les factions et les arènes. `icon` : icône peinte du menu (chemin d'icône, ou « faction:<id> » pour un emblème) ;
 * `tagline` : sous-titre du menu.
 */
export const CHAPTERS = [
  { id: 'interface', title: 'L\'interface', tagline: 'Lire l\'écran de jeu', icon: 'outils/settings',
    sections: pick('ecran', 'barre-action', 'vue-degagee', 'raccourcis', 'journal') },
  { id: 'heros', title: 'La puissance des héros', tagline: 'Caractéristiques, rôles, compétences', icon: 'ui/stats',
    sections: pick('caracteristiques', 'roles', 'competences') },
  { id: 'etats-ch', title: 'Bonus, malus et états', tagline: 'Ce qui renforce ou affaiblit', icon: 'states/att-bonus',
    sections: pick('bonus-malus', 'etats') },
  { id: 'combat', title: 'Attaquer', tagline: 'Corps à corps, tir, dés, K.O.', icon: 'actions/melee',
    sections: pick('cac', 'distance', 'des', 'ko') },
  { id: 'activation', title: 'Agir avec un héros', tagline: 'Marcher, courir, soigner', icon: 'actions/run',
    sections: pick('actions', 'deplacement', 'course', 'engagement', 'soin') },
  { id: 'tour', title: 'Le tour de jeu', tagline: 'PE, chrono, fin du tour', icon: 'ui/chrono',
    sections: pick('deroulement', 'pe', 'chrono', 'fin-de-tour') },
  { id: 'progression', title: 'Expérience et orbes', tagline: 'Éveiller ses compétences', icon: 'ui/orbe',
    sections: pick('xp', 'orbes') },
  { id: 'partie', title: 'Une partie', tagline: 'Préparer, jouer, gagner', icon: 'ui/victoire',
    sections: pick('presentation', 'selection', 'initiative', 'placement', 'victoire', 'bareme') },
  { id: 'factions-ch', title: 'Les factions', tagline: 'Dix peuples, dix styles', icon: 'faction:Elfe',
    sections: ofChapter('factions-ch') },
  { id: 'arenes', title: 'Les arènes', tagline: 'Portails, bannière, décors', icon: 'ui/banniere',
    sections: ofChapter('arenes') },
].map((c, i) => ({ ...c, num: i + 1 }));

// ---------------------------------------------------------------------------
// Liens [[…]]
// ---------------------------------------------------------------------------

const LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
const SECTION_OF = new Map(CHAPTERS.flatMap((c) => c.sections.map((s) => [s.id, c])));
const HERO_BY_NAME = new Map(RAW_HEROES.map((h) => [h.nom, h]));
const SKILL_BY_NAME = new Map();
for (const h of RAW_HEROES) {
  h.competences.forEach((c, index) => { if (!SKILL_BY_NAME.has(c.nom)) SKILL_BY_NAME.set(c.nom, { raw: h, index }); });
}

/**
 * Cible d'un lien : { kind: 'section', id, chapter } · { kind: 'hero', raw } · { kind: 'skill', raw, index }, ou null.
 * `Héros:Compétence` désigne la compétence d'un héros précis (noms partagés entre héros).
 */
export function resolveLink(target) {
  if (target.startsWith('#')) {
    const id = target.slice(1);
    return SECTION_OF.has(id) ? { kind: 'section', id, chapter: SECTION_OF.get(id) } : null;
  }
  const [who, what] = target.split(':');
  if (what) {
    const raw = HERO_BY_NAME.get(who);
    const index = raw?.competences.findIndex((c) => c.nom === what) ?? -1;
    return index >= 0 ? { kind: 'skill', raw, index } : null;
  }
  if (HERO_BY_NAME.has(target)) return { kind: 'hero', raw: HERO_BY_NAME.get(target) };
  if (SKILL_BY_NAME.has(target)) return { kind: 'skill', ...SKILL_BY_NAME.get(target) };
  return null;
}
/** Texte affiché d'un lien : son libellé, sinon le nom (la compétence seule pour `Héros:Compétence`). */
export const linkText = (target, label) => label ?? (target.startsWith('#') ? target.slice(1) : target.split(':').pop());
/** Découpe un texte en morceaux : chaînes et { link: target, text }. */
export function splitLinks(text) {
  const out = []; let at = 0;
  for (const m of String(text).matchAll(LINK_RE)) {
    if (m.index > at) out.push(String(text).slice(at, m.index));
    out.push({ link: m[1], text: linkText(m[1], m[2]) });
    at = m.index + m[0].length;
  }
  if (at < String(text).length) out.push(String(text).slice(at));
  return out;
}

// ---------------------------------------------------------------------------
// Recherche
// ---------------------------------------------------------------------------

/** Texte sans accents, en minuscules, sans le gras ni la syntaxe des liens : pour comparer. */
export const fold = (t) => String(t ?? '').replace(LINK_RE, (_, a, b) => linkText(a, b)).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\*\*/g, '').toLowerCase();

/** Texte d'une fiche de faction ou d'arène, pour la recherche. */
function richText(b) {
  if (b.faction) {
    const lore = FACTIONS_LORE[b.faction] ?? {}, info = FACTIONS_INFO[b.faction];
    return [info.nom, lore.tagline, info.orientation, ...(lore.strengths ?? []), ...(lore.weaknesses ?? []),
      ...heroesOf(b.faction).flatMap((h) => [h.nom, h.role, HEROS_LORE[h.nom], ...h.competences.map((c) => c.nom)]),
      ...(lore.skills ?? []).map((s) => s.text)].join(' ');
  }
  if (b.arena) {
    const a = ARENAS.find((x) => x.id === b.arena), info = arenaInfo(a);
    return [a.nom, a.faction, info.place, ...info.rules.map((r) => `${r.title} ${r.text} ${(r.points ?? []).join(' ')}`)].join(' ');
  }
  return '';
}

const blockText = (b) => [
  richText(b), b.p, b.note, b.h, b.caption, ...(b.list ?? []), ...(b.steps ?? []),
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
