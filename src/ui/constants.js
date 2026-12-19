/** Constantes d'affichage partagées par les écrans. */
/**
 * Noms des camps à l'écran. « Joueur 1 / Joueur 2 » à deux sur un écran ; contre l'IA, `setTeamLabels` les change le
 * temps de la partie (« Joueur » contre « IA · Normal »). Lu au moment de l'affichage : tous les écrans suivent.
 */
export const TEAM_LABEL = { A: 'Joueur 1', B: 'Joueur 2' };
export function setTeamLabels(labels) { Object.assign(TEAM_LABEL, { A: 'Joueur 1', B: 'Joueur 2' }, labels ?? {}); }

const ROLE_ICON = {
  Guerrier: '⚔️', 'Guerrière': '⚔️', Tank: '🛡️', Archer: '🏹', Mage: '🔮',
  Soutien: '🌿', Chasseur: '🐾', Chasseuse: '🐾', Assassin: '🗡️', Assassine: '🗡️', Tireur: '🏹',
};
export const roleIcon = (role) => ROLE_ICON[role] ?? '◆';
/**
 * Icône dessinée d'une classe (src/assets/icons/classes, docs/prompts-icones.md § Icônes de classe) : l'équipement qui
 * la résume. À ne pas confondre avec l'icône du passif de rôle (src/assets/icons/roles), nommée dans skillDefs.js.
 */
const CLASS_FILE = { Chasseuse: 'chasseur', 'Guerrière': 'guerrier', Assassine: 'assassin', Tireur: 'archer' };
export const roleIconName = (role) => `classes/${CLASS_FILE[role] ?? String(role).toLowerCase()}`;

/**
 * Cercle d'un état, partout dans le jeu (plateau, cartes, fiche) : vert pour un bonus, rouge pour un malus, quel que
 * soit l'état. Les états neutres (engagé) gardent un cercle doré. La couleur propre de l'état (CONDITION_STYLE) sert
 * à son nom et à son liseré dans la fiche.
 */
export const POLARITY_COLOR = { bonus: '#3ccf6e', malus: '#ef4444', neutral: '#fbbf24' };

/**
 * Caisses de Zefyn : la couleur de l'aura au sol est aussi celle du bonus sur le héros. Rouge pour le corps à corps,
 * bleu pour le tir, violet pour les dégâts.
 */
export const CRATE_STYLE = {
  melee: { color: '#ef4444', rgb: '239, 68, 68', label: 'Caisse d\'assaut', short: '+1D au corps à corps', iconKey: 'gnome/caisse-melee', fallback: 'actions/melee' },
  tir: { color: '#3b9eff', rgb: '59, 158, 255', label: 'Caisse de visée', short: '+1D au tir', iconKey: 'gnome/caisse-tir', fallback: 'actions/ranged' },
  degats: { color: '#a970ff', rgb: '169, 112, 255', label: 'Caisse de munitions', short: '+1 dégât si l\'attaque passe', iconKey: 'gnome/caisse-degats', fallback: 'gnome/zefyn-3' },
};

/** Icône et couleur propre de chaque condition (clé = nom du moteur) ; toutes sont des malus. */
export const CONDITION_STYLE = {
  Poison: { icon: '🧪', color: '#84cc16', iconKey: 'states/poison' },
  Immobilisation: { icon: '⛓️', color: '#a5dcf7', iconKey: 'states/immobilisation' },
  Saignement: { icon: '🩸', color: '#dc2626', iconKey: 'states/saignement' },
  Epuisement: { icon: '💤', color: '#a5b4fc', iconKey: 'states/epuisement' },
  Aveuglement: { icon: '🙈', color: '#d8b4fe', iconKey: 'states/aveuglement' },
  Brûlure: { icon: '🔥', color: '#fb923c', iconKey: 'states/brulure' },
};
