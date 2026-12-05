/** Constantes d'affichage partagées par les écrans. */
export const TEAM_LABEL = { A: 'Joueur 1', B: 'Joueur 2' };

const ROLE_ICON = {
  Guerrier: '⚔️', 'Guerrière': '⚔️', Tank: '🛡️', Archer: '🏹', Mage: '🔮',
  Soutien: '🌿', Chasseur: '🐾', Assassin: '🗡️',
};
export const roleIcon = (role) => ROLE_ICON[role] ?? '◆';

/** Icône et couleur de chaque condition (clé = nom du moteur). */
export const CONDITION_STYLE = {
  Poison: { icon: '🧪', color: '#4ade80', iconKey: 'states/poison' },
  Immobilisation: { icon: '⛓️', color: '#a5dcf7', iconKey: 'states/immobilisation' },
  Saignement: { icon: '🩸', color: '#f87171', iconKey: 'states/saignement' },
  Epuisement: { icon: '💤', color: '#a5b4fc', iconKey: 'states/epuisement' },
  Aveuglement: { icon: '🙈', color: '#d8b4fe', iconKey: 'states/aveuglement' },
  Brûlure: { icon: '🔥', color: '#fb923c', iconKey: 'states/brulure' },
};
