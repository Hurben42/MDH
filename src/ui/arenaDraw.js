import { DRAFT_ARENAS, arenaById, pickArena } from '../engine/maps';

/** L'arène de la partie : tirée au sort, ou imposée pour un essai par l'adresse (« ?arene=devian »). */
export function drawArena() {
  const wanted = new URLSearchParams(window.location.search).get('arene');
  // Une arène en préparation (DRAFT_ARENAS) se joue par ?arene=<id> seulement : elle n'entre pas dans le tirage.
  return arenaById(wanted) ?? DRAFT_ARENAS[wanted] ?? pickArena();
}
