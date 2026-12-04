/** Constantes d'affichage partagées par les écrans. */
export const TEAM_LABEL = { A: 'Joueur 1', B: 'Joueur 2' };

const ROLE_ICON = {
  Guerrier: '⚔️', 'Guerrière': '⚔️', Tank: '🛡️', Archer: '🏹', Mage: '🔮',
  Soutien: '🌿', Chasseur: '🐾', Assassin: '🗡️',
};
export const roleIcon = (role) => ROLE_ICON[role] ?? '◆';

/** Icône et couleur de chaque condition (clé = nom du moteur). */
export const CONDITION_STYLE = {
  Poison: { icon: '🧪', color: '#4ade80' },
  Immobilisation: { icon: '⛓️', color: '#cbd5e1' },
  Saignement: { icon: '🩸', color: '#f87171' },
  Epuisement: { icon: '💤', color: '#a5b4fc' },
  Aveuglement: { icon: '🙈', color: '#d8b4fe' },
  Brûlure: { icon: '🔥', color: '#fb923c' },
};
