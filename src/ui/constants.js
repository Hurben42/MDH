/** Constantes d'affichage partagées par les écrans. */
export const TEAM_LABEL = { A: 'Joueur 1', B: 'Joueur 2' };

const ROLE_ICON = {
  Guerrier: '⚔️', 'Guerrière': '⚔️', Tank: '🛡️', Archer: '🏹', Mage: '🔮',
  Soutien: '🌿', Chasseur: '🐾', Assassin: '🗡️',
};
export const roleIcon = (role) => ROLE_ICON[role] ?? '◆';
