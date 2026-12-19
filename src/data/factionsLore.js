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
            { nom: 'Naissance', icon: 'scribs/cycle-naissance', text: '+1D à la première attaque du tour.' },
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
        { nom: 'Courant marin', icon: 'nalga/courant-marin', text: 'Compétence de faction (1 PE, une fois par tour pour l\'armée) : le lanceur et les Nalga à 4 cases ou moins de lui avancent de 3 cases dans le sens choisi.' },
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
    army: {
      style: 'Ne les touchez pas trop fort : ils s\'en souviennent.',
      rules: [
        { nom: 'Rancune', icon: 'nain/rancune', text: 'L\'ennemi qui fait un critique sur un Nain est marqué jusqu\'à ce qu\'il tombe : contre lui, chaque critique d\'un Nain fait +1 DMG.' },
      ],
    },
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
    army: {
      style: 'Un élément par tour : jouez les sorts qu\'il renforce.',
      rules: [
        {
          nom: 'Harmonie élémentaire', icon: 'kawap/harmonie-elementaire', cycle: true, text: 'Un élément par tour de jeu : ses compétences ont +1 DMG (ou +1 case), et toute l\'armée a son effet.',
          steps: [
            { nom: 'Vent', icon: 'kawap/element-vent', text: '+1 MOUV.' },
            { nom: 'Sable', icon: 'kawap/element-sable', text: 'L\'ennemi qui commence son activation au contact d\'un Kawap a −1 MOUV.' },
            { nom: 'Orage', icon: 'kawap/element-orage', text: '+1 portée aux compétences.' },
            { nom: 'Soleil', icon: 'kawap/element-soleil', text: 'La première compétence de l\'armée coûte 1 PE de moins.' },
          ],
        },
      ],
    },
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
    army: {
      style: 'Amassez des rouages : réparez tout de suite, ou gardez-les pour un gros coup.',
      rules: [
        {
          nom: 'L\'Établi', icon: 'gnome/etabli', text: 'Une réserve de rouages (3 au plus) : +1 par tour, +1 quand un Gnome tombe. Une dépense par activation, sans PE.',
          steps: [
            { nom: 'Réparation', icon: 'gnome/reparation', label: '1 rouage', text: '+2 ARMURE et fin d\'Immobilisation, pour lui ou un Gnome au contact.' },
            { nom: 'Surrégime', icon: 'gnome/surregime', label: '2 rouages', text: 'Sa prochaine compétence du tour a +1D ou +1 case de portée.' },
            { nom: 'Remise à neuf', icon: 'gnome/remise-a-neuf', label: '3 rouages', text: 'L\'armée regagne 2 PE.' },
          ],
        },
      ],
    },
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
    army: {
      style: 'Une saison par tour : soignez, fuyez, tenez à distance ou encaissez selon le moment.',
      rules: [
        {
          nom: 'Cycle des saisons', icon: 'elfe/cycle-des-saisons', cycle: true, text: 'Une saison par tour de jeu, pour chaque Elfe (sur la Clairière, celle de l\'arène), puis le cycle se répète.',
          steps: [
            { nom: 'Éclosion', icon: 'elfe/saison-eclosion', text: 'Printemps : ses soins rendent +1 PV.' },
            { nom: 'Sève vive', icon: 'elfe/saison-seve-vive', text: 'Été : désengagement gratuit.' },
            { nom: 'Feuilles mortes', icon: 'elfe/saison-feuilles-mortes', text: 'Automne : un ennemi qui l\'attaque à plus de 3 cases jette −1D.' },
            { nom: 'Dormance', icon: 'elfe/saison-dormance', text: 'Hiver : une attaque ne le fait pas passer sous 1 PV, une fois par tour.' },
          ],
        },
      ],
    },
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
        { nom: 'Plaque de givre', icon: 'devian/plaque-de-givre', text: 'Compétence de faction (1 PE, une fois par tour pour l\'armée) : une plaque de 2 × 2 où l\'ennemi perd 2 MOUV, jusqu\'au tour suivant.' },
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
        {
          nom: 'Sprit gardien', icon: 'necro/sprit-gardien', text: 'Compétence de faction (1 PE, une fois par tour pour l\'armée) : un Sprit qui explose aussitôt autour de lui.',
          steps: [
            { nom: 'Sprit de pierre', icon: 'necro/sprit-pierre', label: 'Pierre', text: '+1 ARMURE aux Nécro, −1 ARMURE aux ennemis.' },
            { nom: 'Sprit de boue', icon: 'necro/sprit-boue', label: 'Boue', text: '+1 MOUV aux Nécro, −1 MOUV aux ennemis.' },
          ],
        },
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
      rules: [
        {
          nom: 'Insecti-cycle', icon: 'hexapoda/insecti-cycle', cycle: true, image: 'hexapoda/insecti-roue',
          text: 'Une roue de cinq crans : un cran par tour de jeu, pour tous vos Hexapoda.',
          steps: [
            { nom: 'Couvée', icon: 'hexapoda/cycle-couvee', text: '+1D DEF pour chaque Hexapoda au contact d\'un autre Hexapoda.' },
            { nom: 'Voracité', icon: 'hexapoda/cycle-voracite', text: 'L\'Essaim compte dès qu\'un autre Hexapoda est à 2 cases de la cible.' },
            { nom: 'Mue', icon: 'hexapoda/cycle-mue', text: 'Chaque Hexapoda perd ses états au début du tour et n\'en reçoit aucun jusqu\'à la fin du tour.' },
            { nom: 'Envol', icon: 'hexapoda/cycle-envol', text: '+2 MOUV et désengagement gratuit.' },
            { nom: 'Essaimage', icon: 'hexapoda/cycle-essaimage', text: 'Toujours au 5e tour. L\'Essaim donne aussi +1 DMG et le critique sur 5+.' },
          ],
        },
        { nom: 'Essaim', icon: 'hexapoda/akito-essaim', text: '+1D au corps à corps quand un autre Hexapoda est lui aussi au contact de la cible.' },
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
  qomirs: {
    tagline: 'Bêtes blanches des Andes, aux yeux de braise : elles nouent leurs actes sur le quipu et les offrent aux dieux.',
    strengths: ['Offrandes gratuites', 'Coups préparés sur deux tours', 'Soutien qui donne son sang'],
    weaknesses: ['Aucun soin', 'Un seul tir', 'Une poussée défait un nœud'],
    army: {
      style: 'Jouez vos actions dans le bon ordre : le troisième nœud d\'une offrande renforce l\'action qui le noue.',
      rules: [
        { nom: 'Le quipu', text: 'Chaque action noue un nœud : rouge pour une attaque de base, vert pour un déplacement, bleu pour une compétence. Le héros garde ses trois derniers nœuds, d\'un tour à l\'autre. Repoussé ou tiré, il perd le dernier.' },
        { nom: 'La Griffe de Pachamama', text: 'Vert, vert, rouge : l\'attaque blesse aussi chaque ennemi au contact de la cible (-1 PV).' },
        { nom: 'Le Sang d\'Inti', text: 'Rouge, rouge, bleu : la compétence ne coûte aucun PE.' },
        { nom: 'L\'Ombre du condor', text: 'Bleu, vert, rouge : après l\'attaque, le héros devient invisible.' },
      ],
    },
    skills: [
      { hero: 'Yupanki', index: 4, text: 'Six nœuds dénoués : 1 PV par couleur à tous les ennemis proches' },
      { hero: 'Killari', index: 4, text: 'Donne 4 PV : un allié ne peut pas tomber sous 1 PV ce tour' },
      { hero: 'Willka', index: 4, text: '1 PV par nœud rouge de l\'armée à tous les ennemis à 6 cases' },
    ],
  },
  shado: {
    tagline: 'Chats de l\'ombre d\'un vieux palais perse, aux yeux jaune fluo : la nuit, tous les chats sont gris.',
    strengths: ['Téléportation d\'ombre en ombre', 'Identité cachée', 'Coups depuis l\'ombre'],
    weaknesses: ['Très fragiles', 'Les zones dissipent leurs ombres', 'Un seul soin, faible'],
    army: {
      tabs: true,
      style: 'Laissez des nappes d\'ombre derrière vous, frappez depuis l\'une, ressortez d\'une autre.',
      rules: [
        { nom: 'Nappes d\'ombre', icon: 'shado/nappe-d-ombre', text: 'La case que quitte un Shado qui se déplace devient une nappe d\'ombre, jusqu\'à la fin du tour suivant (six au plus). Un ennemi dans une nappe lance 1D de moins ; un effet de zone ennemi la dissipe.' },
        { nom: 'D\'ombre en ombre', icon: 'shado/ombre-en-ombre', text: 'Une fois par activation, sans PE : d\'une nappe à une autre nappe libre à 6 cases ou moins. Une nappe occupée par un héros est fermée.' },
        { nom: 'Chats gris', icon: 'shado/chats-gris', text: 'Tant qu\'il ne s\'est pas montré (attaque, compétence sur un ennemi, PV perdus), l\'adversaire ne voit qu\'un chat gris. Il redevient gris au tour suivant dans une nappe ou sans ennemi au contact.' },
        { nom: 'Coup de la nuit', icon: 'shado/coup-de-la-nuit', text: 'Son attaque de base lance +1D depuis une nappe d\'ombre ou s\'il est encore gris.' },
      ],
    },
    skills: [
      { hero: 'Fanous', index: 4, text: 'Souffle sa lanterne : ses alliés proches disparaissent dans l\'ombre' },
      { hero: 'Shabnam', index: 4, text: 'Trois nappes d\'ombre d\'un coup, et un passage de plus' },
      { hero: 'Sayeh', index: 4, text: 'La nuit tombe : ombres prolongées, chats gris, ennemis aveuglés' },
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
