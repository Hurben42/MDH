/**
 * Présentation des factions pour l'écran de sélection : accroche, forces, faiblesses et compétences signatures.
 * Atouts et faiblesses : trois au plus, courts (une ligne chacun), tirés des statistiques moyennes des 3 héros (moyenne générale entre parenthèses
 * dans les commentaires) et de leurs compétences. `skills` : { hero, index } dans HerosData, avec une phrase courte : les sorts
 * les plus spectaculaires, ceux qui racontent la faction.
 * `army` (facultatif) : ce que toute l'armée a en commun (passifs d'armée, mécanique de faction), affiché dans un
 * cadre en haut à droite du camp. `style` : une phrase sur la façon de la jouer ; `rules` : { nom, icon, text },
 * une ou deux lignes chacune, sans chiffres de détail ; `steps` (facultatif) : les étapes d'un cycle, { nom, icon, text },
 * montrées en icônes dont l'explication s'ouvre au survol ; `cycle` : ces étapes sont les tours 1, 2, 3… d'un cycle
 * (reliées par un chemin, titrées T1, T2…), sinon chaque étape porte son `label`. `compact` : la règle tient en une
 * icône, son explication (et ses étapes) au survol. `tabs` (sur `army`) : les règles détaillées se partagent le cadre
 * en onglets, une à la fois. `style` n'est plus affiché sur l'écran de sélection.
 */
export const FACTIONS_LORE = {
  scribs: {
    tagline: 'Sorciers vaudous : encre, poison et harcèlement à distance.',
    strengths: ['La plus longue portée', 'Poison et contrôle', 'Très mobiles'],
    weaknesses: ['Presque sans armure', 'Attaque faible', 'Fragiles au contact'],
    army: {
      style: 'Un bonus différent à chaque tour de jeu : jouez avec la phase en cours.',
      rules: [
        {
          nom: 'Cycle de l\'oiseau', icon: 'scribs/cycle-de-l-oiseau', cycle: true, text: 'Une phase par tour de jeu, pour chaque Scribs, puis le cycle se répète.',
          steps: [
            { nom: 'Grande envolée', icon: 'scribs/cycle-envolee', text: '+1 MOUV.' },
            { nom: 'Ponte', icon: 'scribs/cycle-ponte', text: 'Chaque Scribs récupère 1 PV au début du tour.' },
            { nom: 'Garde du nid', icon: 'scribs/cycle-nid', text: '+1 ARMURE.' },
            { nom: 'Naissance', icon: 'scribs/cycle-naissance', text: '+1 dé à la première attaque du tour.' },
          ],
        },
      ],
    },
    skills: [
      { hero: 'Sukel', index: 1, text: 'Poison et -2 MOUV à tous autour de lui' },
      { hero: 'Kujom', index: 4, text: 'Le faucon fond sur la cible : -3 PV, -3 MOUV' },
      { hero: 'Blac', index: 3, text: 'Met KO un ennemi à 4 PV ou moins' },
    ],
  },
  nalga: {
    tagline: 'Guerriers des abysses : allonge démesurée et regain de vie sur les coups critiques.',
    strengths: ['Armure massive', 'Grande allonge', 'Soin sur critique'],
    weaknesses: ['Aucun tireur', 'Les plus lents', 'Peu de magie'],
    army: {
      style: 'Plus ils frappent fort, plus ils tiennent longtemps.',
      rules: [
        { nom: 'Regain victorieux', icon: 'nalga/aata-2', text: 'Un Nalga qui réussit un coup critique regagne 1 PV, une fois par tour.' },
      ],
    },
    skills: [
      { hero: 'Kraama', index: 4, text: 'Se téléporte sur chaque ennemi de la zone et frappe' },
      { hero: 'Hunapo', index: 3, text: 'Bain de sang : -2 PV et saignement autour' },
      { hero: 'Aata', index: 4, text: 'Jusqu\'à 5D ATT en un coup de tranchoir' },
    ],
  },
  nain: {
    tagline: 'Clans des montagnes : bagarreurs robustes, au contact comme à moyenne portée.',
    strengths: ['Beaucoup de PV', 'Forte attaque', 'Pièges et saignements'],
    weaknesses: ['Armure moyenne', 'Défense moyenne', 'Une seule mage'],
    skills: [
      { hero: 'Frym', index: 4, text: 'Ligne de feu : -3 PV et brûlure' },
      { hero: 'Baldur', index: 4, text: 'Explosion : -2 PV et brûlure en zone' },
      { hero: 'Merlo', index: 3, text: 'Saigne l\'ennemi et lui vole 3 PV' },
    ],
  },
  kawap: {
    tagline: 'Chamans du vent et de la foudre : magie puissante et contrôle des ennemis.',
    strengths: ['Meilleure défense', 'Magie de zone', 'Bonne portée'],
    weaknesses: ['Presque sans armure', 'Fragiles au contact'],
    skills: [
      { hero: 'Gramdah', index: 4, text: 'Explosion : -3 PV et brûlure sur 3 pouces' },
      { hero: 'Bawal', index: 3, text: 'Charge électrique gratuite qui épuise' },
      { hero: 'Nahuk', index: 3, text: 'Rafale qui repousse toute une ligne' },
    ],
  },
  gnome: {
    tagline: 'Artificiers tenaces : défense tactique, explosifs et terrain piégé.',
    strengths: ['PV et armure solides', 'Explosifs de zone', 'Attirent et figent'],
    weaknesses: ['Lents', 'Défense faible', 'Aucune magie'],
    skills: [
      { hero: 'Muryn', index: 4, text: 'Pluie d\'obus : -2 PV et brûlure en zone' },
      { hero: 'Berim', index: 4, text: 'Séisme : -2 PV et immobilisation' },
      { hero: 'Groum', index: 4, text: 'Jet de gaz : poison sur 4 cases' },
    ],
  },
  'elfe': {
    tagline: 'Esprits de la forêt : mobilité, régénération et contrôle de zone.',
    strengths: ['Très mobiles', 'Soins et régénération', 'Contrôle de zone'],
    weaknesses: ['Attaque faible', 'Peu de points de vie'],
    skills: [
      { hero: 'Wyrn', index: 4, text: 'Frappe tous les ennemis au contact' },
      { hero: 'Elowen', index: 3, text: 'Le loup bondit : -3 PV et immobilisation' },
      { hero: 'Galmir', index: 4, text: 'Volée de flèches en zone, puis repli' },
    ],
  },
  drakko: {
    tagline: 'Dragonniers ailés : frappe exceptionnelle et feu, pour finir vite le combat.',
    strengths: ['Meilleure attaque', 'Les plus rapides', 'Immunisés aux critiques'],
    weaknesses: ['Défense très basse', 'Presque sans armure', 'Une seule mage'],
    army: {
      style: 'Ils encaissent sans mauvaise surprise : pas de coup de chance contre eux.',
      rules: [
        { nom: 'Aura protectrice', icon: 'drakko/trakna-2', text: 'Aucun coup critique contre un Drakko : un 6 adverse ne compte que comme une simple touche, qui peut être parée.' },
      ],
    },
    skills: [
      { hero: 'Kalha', index: 3, text: 'La lave jaillit : -2 PV, brûlure, recul' },
      { hero: 'Trakna', index: 3, text: 'Souffle de feu qui aveugle en ligne' },
      { hero: 'Brakkar', index: 3, text: 'Fumée : aveugle et fige tout autour' },
    ],
  },
  'dévian': {
    tagline: 'Colosses du grand Nord : massifs, ils enlisent l\'ennemi sous le givre.',
    strengths: ['Le plus de PV du jeu', 'Ralentissent l\'ennemi', 'Gel et immobilisation'],
    weaknesses: ['Aucun tireur', 'Attaque moyenne'],
    army: {
      style: 'Encaissez : chaque critique reçu ralentit celui qui l\'a porté.',
      rules: [
        { nom: 'Engelure', icon: 'devian/engelure', text: 'L\'ennemi qui inflige un critique à un Dévian perd 1 MOUV par critique, jusqu\'à la fin du tour de jeu. Les pertes se cumulent.' },
      ],
    },
    skills: [
      { hero: 'Ulf', index: 3, text: 'Gèle une zone 3×3 : -3 PV et immobilisation' },
      { hero: 'Virgil', index: 4, text: 'Bond qui écrase : -2 PV, -4 MOUV autour' },
      { hero: 'Frigg', index: 3, text: 'Prend le contrôle du déplacement adverse' },
    ],
  },
  'nécro': {
    tagline: 'Nécromants et revenants : esprits invoqués, contrôle du terrain et corps à corps tranchant.',
    strengths: ['Résistent à la magie', 'Invocations de zone', 'Frappes lourdes'],
    weaknesses: ['Peu de points de vie', 'Peu de tir', 'Peu d\'armure'],
    army: {
      style: 'Une armée qui craint peu les mages adverses.',
      rules: [
        { nom: 'Voile nécrotique', icon: 'necro/alfred-voileNecrotique', text: 'Chaque effet magique ennemi qui touche un Nécro est ignoré sur un 6 au dé.' },
      ],
    },
    skills: [
      { hero: 'Alfred', index: 4, text: 'Invoque 3 Sprits de feu ou d\'air' },
      { hero: 'Oktav', index: 3, text: 'Jette l\'ennemi dans une fosse : -4 PV' },
      { hero: 'Slam', index: 3, text: '+3D ATT, critique sur 5+' },
    ],
  },
  hexapoda: {
    tagline: 'Insectes samouraïs de la Ruche d\'ambre : ils frappent en essaim et ne lâchent jamais leur proie.',
    strengths: ['Frappent en essaim', 'Bonne armure', 'Achèvent les blessés'],
    weaknesses: ['Presque aucun tir', 'Mages fragiles', 'Akito très lent'],
    army: {
      style: 'Attaquez à plusieurs la même cible, au contact.',
      tabs: true,
      rules: [
        { nom: 'Essaim', icon: 'hexapoda/akito-essaim', text: '+1D au corps à corps quand un autre Hexapoda est lui aussi au contact de la cible.' },
        {
          nom: 'Insecti-cycle', icon: 'hexapoda/insecti-cycle', cycle: true,
          text: 'Une roue de cinq crans : un cran par tour de jeu, pour tous vos Hexapoda. Le premier est tiré au sort avant la pose des héros, l\'Essaimage vient toujours en cinquième. Une fois par partie, en fin de tour, vous pouvez avancer ou reculer la roue d\'un cran.',
          steps: [
            { nom: 'Couvée', icon: 'hexapoda/cycle-couvee', label: '↻', text: '+1D DEF pour chaque Hexapoda au contact d\'un autre Hexapoda.' },
            { nom: 'Voracité', icon: 'hexapoda/cycle-voracite', label: '↻', text: 'L\'Essaim compte dès qu\'un autre Hexapoda est à 2 cases de la cible.' },
            { nom: 'Mue', icon: 'hexapoda/cycle-mue', label: '↻', text: 'Chaque Hexapoda perd ses états au début du tour et n\'en reçoit aucun jusqu\'à la fin du tour.' },
            { nom: 'Envol', icon: 'hexapoda/cycle-envol', label: '↻', text: '+2 MOUV et désengagement gratuit.' },
            { nom: 'Essaimage', icon: 'hexapoda/cycle-essaimage', label: 'T5', text: 'L\'Essaim donne aussi +1 DMG et le critique sur 5+.' },
          ],
        },
      ],
    },
    skills: [
      { hero: 'Jindo', index: 3, text: 'KO immédiat d\'un ennemi à 4 PV ou moins' },
      { hero: 'Sono', index: 3, text: 'Zone 3×3 : -3 PV et épuisement' },
      { hero: 'Akito', index: 3, text: 'Poussée de sumo : recul de 3 cases, -2 PV' },
    ],
  },
  zamba: {
    tagline: 'Bêtes guerrières de la savane : la traque ou le duel, au rythme des tambours de guerre.',
    strengths: ['Frappent à plusieurs', 'Forte attaque', 'Bonne défense'],
    weaknesses: ['Presque sans armure', 'Un seul mage', 'Blessent parfois leurs alliés'],
    army: {
      style: 'Concentrez vos attaques de base sur la même cible, et cherchez les critiques.',
      rules: [
        { nom: 'Tambour de guerre', icon: 'zamba/tambour-de-guerre', text: '+1D à l\'attaque de base contre un ennemi déjà visé ce tour par une attaque de base de votre camp.' },
        { nom: 'Chant de la terre', icon: 'zamba/chant-de-la-terre', text: '4 critiques réussis dans un tour : +1 dégât à la première touche de chacun au tour suivant. 4 critiques subis : cette touche ne fait rien.' },
      ],
    },
    skills: [
      { hero: 'Dzata', index: 4, text: 'Contre sa proie : chaque dé réussi est un critique' },
      { hero: 'Bogo', index: 4, text: 'Charge sur 4 cases : -2 PV à tous sur le passage' },
      { hero: 'Kifaru', index: 3, text: 'Charge : +1 dégât par 2 cases parcourues' },
    ],
  },
  kosmo: {
    tagline: 'Êtres de nuit étoilée : ils tracent des constellations sur le plateau et frappent de loin, au rythme de la lune.',
    strengths: ['Maîtres du terrain', 'Téléportation par les étoiles', 'Tirs et sorts à longue portée'],
    weaknesses: ['Aucun corps à corps', 'Très fragiles', 'Dépendent de leurs étoiles'],
    army: {
      tabs: true,
      rules: [
        {
          nom: 'Étoiles', icon: 'kosmo/etoiles', text: 'Une étoile par héros (1 PE), reliées par des traits : −1 PV à l\'ennemi qui les franchit. Autour, vos héros gagnent ce que les ennemis perdent.',
          steps: [
            { label: '×1', nom: 'Une étoile', icon: 'kosmo/etoiles', text: '1 MOUV gagné par vos héros, perdu par les ennemis.' },
            { label: '×2', nom: 'Deux étoiles', icon: 'kosmo/etoiles', text: 'En plus : 1D de SORT.' },
            { label: '×3', nom: 'Trois étoiles', icon: 'kosmo/etoiles', text: 'En plus : 1D d\'ATT.' },
          ],
        },
        {
          nom: 'Pouvoir lunaire', icon: 'kosmo/pouvoir-lunaire', cycle: true, text: 'Une phase de lune par tour de jeu, puis le cycle se répète.',
          steps: [
            { nom: 'Nouvelle lune', icon: 'kosmo/lune-nouvelle', text: 'Un Kosmo ne peut pas être visé à plus de 4 cases.' },
            { nom: 'Lune croissante', icon: 'kosmo/lune-croissante', text: 'Poser son étoile coûte 0 PE.' },
            { nom: 'Pleine lune', icon: 'kosmo/lune-pleine', text: '+1D aux tirs et à la magie d\'un Kosmo dans la zone de 3 × 3 d\'une étoile.' },
            { nom: 'Lune décroissante', icon: 'kosmo/lune-decroissante', text: '+1 PE pour l\'armée.' },
          ],
        },
        { nom: 'Yeux de nuit', icon: 'kosmo/yeux-de-nuit', compact: true, text: 'Jamais aveuglés.' },
        { nom: 'Sans arme', icon: 'kosmo/sans-arme', compact: true, text: 'Aucune attaque au corps à corps.' },
      ],
    },
    skills: [
      { hero: 'Sirius', index: 3, text: 'Échange deux héros d\'une étoile à l\'autre' },
      { hero: 'Algol', index: 4, text: 'Implosion : aspire les ennemis, -3 PV' },
      { hero: 'Vega', index: 4, text: 'Toutes les étoiles rayonnent : +1D pour les alliés' },
    ],
  },
};
