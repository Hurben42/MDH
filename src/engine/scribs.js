/**
 * Scribs : le cycle de l'oiseau, passif d'armée. Une phase par tour de jeu, toujours dans le même ordre, pour tous
 * les Scribs en vie (comme la lune des Kosmo). Voir docs/prompts-kuntur.md.
 *
 *  h.hatch   Naissance : le Scribs a encore son dé en plus à jouer sur sa première attaque du tour de jeu
 */
export const isScribs = (h) => h?.faction === 'scribs';

// `fort` : la partie de l'effet affichée en gras.
export const BIRD = [
  { id: 'envolee', nom: 'Grande envolée', effet: '+1 MOUV pour chaque Scribs', fort: '+1 MOUV' },
  { id: 'ponte', nom: 'Ponte', effet: 'chaque Scribs récupère 1 PV au début du tour', fort: '1 PV' },
  { id: 'nid', nom: 'Garde du nid', effet: '+1 ARMURE pour chaque Scribs', fort: '+1 ARMURE' },
  { id: 'naissance', nom: 'Naissance', effet: '+1 dé à la première attaque de chaque Scribs', fort: '+1 dé' },
];
/** L'effet d'une phase, majuscule en tête, coupé autour de sa partie en gras : [avant, gras, après]. */
export function birdParts(b) {
  const t = b.effet[0].toUpperCase() + b.effet.slice(1), i = t.toLowerCase().indexOf(b.fort.toLowerCase());
  return i < 0 ? [t, '', ''] : [t.slice(0, i), t.slice(i, i + b.fort.length), t.slice(i + b.fort.length)];
}
/** Phase du cycle au tour de jeu `tdj` (celui en cours par défaut) ; null s'il n'y a aucun Scribs dans la partie. */
export function birdOf(s, tdj = s.tdj) {
  if (!(tdj > 0) || !s.heroes.some(isScribs)) return null;
  return BIRD[(tdj - 1) % BIRD.length];
}
