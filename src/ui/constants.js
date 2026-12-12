/** Constantes d'affichage partagées par les écrans. */
/**
 * Noms des camps à l'écran. « Joueur 1 / Joueur 2 » à deux sur un écran ; contre l'IA, `setTeamLabels` les change le
 * temps de la partie (« Joueur » contre « IA · Normal »). Lu au moment de l'affichage : tous les écrans suivent.
 */
export const TEAM_LABEL = { A: 'Joueur 1', B: 'Joueur 2' };
export function setTeamLabels(labels) { Object.assign(TEAM_LABEL, { A: 'Joueur 1', B: 'Joueur 2' }, labels ?? {}); }

const ROLE_ICON = {
  Guerrier: '⚔️', 'Guerrière': '⚔️', Tank: '🛡️', Archer: '🏹', Mage: '🔮',
  Soutien: '🌿', Chasseur: '🐾', Chasseuse: '🐾', Assassin: '🗡️',
};
export const roleIcon = (role) => ROLE_ICON[role] ?? '◆';
/** Icône dessinée d'un rôle (src/assets/icons/roles) : les tireurs (Archer, Chasseur) partagent la leur. */
const ROLE_FILE = { Archer: 'tireur', Chasseur: 'tireur', Chasseuse: 'tireur', 'Guerrière': 'guerrier' };
export const roleIconName = (role) => `roles/${ROLE_FILE[role] ?? String(role).toLowerCase()}`;

/**
 * Cercle d'un état, partout dans le jeu (plateau, cartes, fiche) : vert pour un bonus, rouge pour un malus, quel que
 * soit l'état. Les états neutres (engagé) gardent un cercle doré. La couleur propre de l'état (CONDITION_STYLE) sert
 * à son nom et à son liseré dans la fiche.
 */
export const POLARITY_COLOR = { bonus: '#3ccf6e', malus: '#ef4444', neutral: '#fbbf24' };

/** Icône et couleur propre de chaque condition (clé = nom du moteur) ; toutes sont des malus. */
export const CONDITION_STYLE = {
  Poison: { icon: '🧪', color: '#84cc16', iconKey: 'states/poison' },
  Immobilisation: { icon: '⛓️', color: '#a5dcf7', iconKey: 'states/immobilisation' },
  Saignement: { icon: '🩸', color: '#dc2626', iconKey: 'states/saignement' },
  Epuisement: { icon: '💤', color: '#a5b4fc', iconKey: 'states/epuisement' },
  Aveuglement: { icon: '🙈', color: '#d8b4fe', iconKey: 'states/aveuglement' },
  Brûlure: { icon: '🔥', color: '#fb923c', iconKey: 'states/brulure' },
};
