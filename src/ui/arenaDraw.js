import { DRAFT_ARENAS, arenaById, pickArena } from '../engine/maps';

/** L'arène de la partie : tirée au sort, ou imposée pour un essai par l'adresse (« ?arene=devian »). */
export function drawArena() {
  // « ?arene=gnome » : l'arène des Gnomes, c'est-à-dire le Hangar à vapeur (l'ancien Atelier : « ?arene=atelier »).
  const asked = new URLSearchParams(window.location.search).get('arene');
  const wanted = { gnome: 'hangar' }[asked] ?? asked;
  // Une arène en préparation (DRAFT_ARENAS) se joue par ?arene=<id> seulement : elle n'entre pas dans le tirage.
  return arenaById(wanted) ?? DRAFT_ARENAS[wanted] ?? pickArena();
}
