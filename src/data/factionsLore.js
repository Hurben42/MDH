/**
 * Présentation des factions pour l'écran de sélection : accroche, forces, faiblesses et compétences signatures.
 * Forces et faiblesses tirées des statistiques moyennes des 3 héros (moyenne générale entre parenthèses
 * dans les commentaires) et de leurs compétences. `skills` : { hero, index } dans HerosData, avec une phrase courte.
 */
export const FACTIONS_LORE = {
  scribs: {
    tagline: 'Sorciers vaudous des marais : encre, poison et harcèlement à distance.',
    strengths: ['Portée la plus longue du jeu', 'Poison et contrôle en zone', 'Bonne défense'],
    weaknesses: ['Presque aucune armure', 'Fragiles au corps à corps'],
    skills: [
      { hero: 'Sukel', index: 1, text: 'Pluie empoisonnée qui ralentit tout autour' },
      { hero: 'Kujom', index: 2, text: 'Son faucon frappe qui s\'approche' },
      { hero: 'Koav', index: 4, text: 'Nid de vipères : dégâts et poison en zone' },
    ],
  },
  nalga: {
    tagline: 'Guerriers des abysses : allonge démesurée et regain de vie sur les coups critiques.',
    strengths: ['Armure massive', 'Allonge au corps à corps', 'Se soignent sur un critique'],
    weaknesses: ['Aucune attaque à distance', 'Les plus lents du jeu'],
    skills: [
      { hero: 'Aata', index: 1, text: '+1 PV à chaque coup critique' },
      { hero: 'Aata', index: 4, text: 'Trois coups de tranchoir au choix, gratuits' },
      { hero: 'Marama', index: 0, text: 'Devient invisible et plus rapide' },
    ],
  },
  nain: {
    tagline: 'Clans des montagnes : bagarreurs robustes, au contact comme à moyenne portée.',
    strengths: ['Beaucoup de points de vie', 'Forte attaque', 'Pièges et saignements'],
    weaknesses: ['Armure légère pour des combattants de mêlée', 'Aucun soin'],
    skills: [
      { hero: 'Faria', index: 0, text: 'Contre-attaque qui ose entrer au contact' },
      { hero: 'Baldur', index: 4, text: 'Pétarade : explosion et brûlure en zone' },
      { hero: 'Thorak', index: 3, text: '+1D ATT pour tous les alliés proches' },
    ],
  },
  kawap: {
    tagline: 'Chamans du vent et de la foudre : magie puissante et contrôle des ennemis.',
    strengths: ['Longue portée', 'Bonne défense', 'Grosse magie de zone'],
    weaknesses: ['Presque aucune armure', 'Un seul vrai combattant de mêlée'],
    skills: [
      { hero: 'Gramdah', index: 4, text: 'Colère des dieux : explosion et brûlure' },
      { hero: 'Gramdah', index: 3, text: 'Purifie un allié de tous ses malus' },
      { hero: 'Bawal', index: 3, text: 'Charge électrique qui épuise la cible' },
    ],
  },
  gnome: {
    tagline: 'Artificiers tenaces : défense tactique, explosifs et terrain piégé.',
    strengths: ['Très résistants (PV et armure)', 'Explosifs de zone', 'Attirent et immobilisent'],
    weaknesses: ['Lents', 'Défense faible aux dés', 'Portée courte'],
    skills: [
      { hero: 'Muryn', index: 0, text: 'Force l\'ennemi à relancer un dé réussi' },
      { hero: 'Muryn', index: 4, text: 'Pluie explosive : -3 PV et brûlure' },
      { hero: 'Berim', index: 0, text: 'Grappin : attire un ennemi au contact' },
    ],
  },
  'elfe': {
    tagline: 'Esprits de la forêt : mobilité, régénération et contrôle de zone.',
    strengths: ['Très mobiles', 'Seul soigneur dédié du jeu (Nerdaël)', 'Régénération et purification'],
    weaknesses: ['Attaque faible', 'Peu d\'armure'],
    skills: [
      { hero: 'Malfuri', index: 0, text: 'Régénère 1 PV à chaque activation' },
      { hero: 'Nerdaël', index: 0, text: 'Retire tous les malus d\'un allié' },
      { hero: 'Galmir', index: 1, text: 'Poussière qui immobilise et vide les PE' },
    ],
  },
  drakko: {
    tagline: 'Dragonniers ailés : frappe exceptionnelle et feu, pour finir vite le combat.',
    strengths: ['Meilleure attaque du jeu', 'Les plus mobiles', 'Immunisés aux coups critiques'],
    weaknesses: ['Défense la plus basse', 'Presque aucune armure', 'Peu de points de vie'],
    skills: [
      { hero: 'Trakna', index: 1, text: 'Aucun critique ne peut les toucher' },
      { hero: 'Trakna', index: 3, text: 'Souffle de feu qui aveugle en ligne' },
      { hero: 'Jikh', index: 2, text: 'Bombes : brûlure et immobilisation' },
    ],
  },
  'dévian': {
    tagline: 'Colosses du grand Nord : massifs, ils enlisent l\'ennemi sous le givre.',
    strengths: ['Beaucoup de points de vie', 'Malus de déplacement en série', 'Se sacrifient pour frapper fort'],
    weaknesses: ['Attaque de base faible', 'Presque aucune portée'],
    skills: [
      { hero: 'Hönur', index: 0, text: '-4 MOUV aux ennemis qu\'il frôle' },
      { hero: 'Virgil', index: 0, text: 'Perd 2 PV pour +3 DMG et un saignement' },
      { hero: 'Frigg', index: 3, text: 'Prend le contrôle du déplacement adverse' },
    ],
  },
  'nécro': {
    tagline: 'Nécromants et revenants : esprits invoqués, contrôle du terrain et corps à corps tranchant.',
    strengths: ['Résistent à la magie (5+ pour l\'ignorer)', 'Invocations qui soignent ou blessent en zone', 'Frappes lourdes au corps à corps'],
    weaknesses: ['Peu d\'attaque à distance', 'Alfred et Slam sans armure', 'Alfred, le capitaine, n\'a que 10 PV'],
    skills: [
      { hero: 'Alfred', index: 4, text: '3 Sprits de feu ou d\'air qui explosent' },
      { hero: 'Herni', index: 1, text: 'Sa chaîne tire l\'ennemi au contact' },
      { hero: 'Slam', index: 0, text: 'Un critique immobilise en 3×3' },
    ],
  },
  hexapoda: {
    tagline: 'Insectes samouraïs de la Ruche d\'ambre : ils frappent en essaim et ne lâchent jamais leur proie.',
    strengths: ['Essaim : +1D ATT à deux sur le même ennemi', 'Akito, un mur de 10 d\'armure qui protège un allié', 'Shinzu colle aux basques, Jindo achève les blessés'],
    weaknesses: ['Presque aucune attaque à distance', 'Sono, le seul mage, n\'a que 10 PV', 'Akito très lent (2 MOUV)'],
    skills: [
      { hero: 'Akito', index: 1, text: 'Prend pour lui l\'attaque visant un allié' },
      { hero: 'Shinzu', index: 0, text: 'Suit l\'ennemi qui s\'éloigne d\'elle' },
      { hero: 'Jindo', index: 3, text: 'KO d\'un ennemi à 4 PV ou moins' },
    ],
  },
};
