/**
 * Couleur de la vie, la même partout (barre d'action, cartes d'équipe, fiche, frise, plateau), selon la part de PV
 * restante : vert à 70 % et plus, jaune de 50 à 69 %, orange de 25 à 49 %, rouge en dessous de 25 %.
 * light / mid / dark : le haut, le cœur et le bas du dégradé d'une barre.
 */
export const HP_TIERS = [
  { min: 0.7, key: 'good', light: '#8ee07a', mid: '#3fa548', dark: '#1d5c25' },
  { min: 0.5, key: 'fair', light: '#ffe27a', mid: '#dcae1f', dark: '#7a5a08' },
  { min: 0.25, key: 'low', light: '#ffb062', mid: '#e0701e', dark: '#7a3508' },
  { min: 0, key: 'crit', light: '#ff7a64', mid: '#d0281e', dark: '#6a0808' },
];

/** Palier de couleur pour `value` PV sur `max`. */
export function hpTier(value, max) {
  const p = max > 0 ? value / max : 0;
  return HP_TIERS.find((t) => p >= t.min) ?? HP_TIERS[HP_TIERS.length - 1];
}

/** Variables CSS d'une barre de vie : --hp1 (haut), --hp2 (cœur), --hp3 (bas). */
export function hpVars(value, max) {
  const t = hpTier(value, max);
  return { '--hp1': t.light, '--hp2': t.mid, '--hp3': t.dark };
}
