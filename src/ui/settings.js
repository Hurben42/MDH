/**
 * Réglages du jeu, gardés dans ce navigateur (`mdh-reglages`) : ceux du menu en partie (vue dégagée, portées, zoom),
 * le rythme et le niveau de l'IA, et le chrono des parties entre amis. La page du compte les règle à l'avance ; une
 * partie démarre avec eux, et ce qu'on change en partie est retenu pour la suivante. Le son a ses propres réglages
 * (src/ui/music.js).
 *
 * Chrono : toujours là contre l'IA (et en ligne). Entre amis, au choix, réglé ici par défaut et confirmé sur l'écran
 * « Prêts au combat » ; une fois lancé, il ne se coupe plus de la partie.
 */
import { useSyncExternalStore } from 'react';

const STORE = 'mdh-reglages';
const AI_LEVEL = 'mdh-ai-level'; // clé historique du niveau de l'IA (accueil)

/** Zoom du plateau : de 100 % (le plateau entier, jamais plus petit) à 300 %. */
export const ZOOM_MIN = 1, ZOOM_MAX = 3;
export const clampZoom = (z) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Number(z) || 1));

export const DEFAULTS = { xray: false, ranges: true, zoom: 1, friendsTimer: false, aiPace: 'normal', aiLevel: 'normal' };

/** Rythme de l'IA : multiplie le temps laissé pour voir chacun de ses gestes. */
export const AI_PACES = [
  { id: 'lent', label: 'Posé', factor: 1.5 },
  { id: 'normal', label: 'Normal', factor: 1 },
  { id: 'rapide', label: 'Rapide', factor: 0.55 },
];
export const AI_LEVELS = [
  { id: 'facile', label: 'Facile' },
  { id: 'normal', label: 'Normal' },
  { id: 'difficile', label: 'Difficile' },
];

function read() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE)) ?? {}; } catch { /* stockage indisponible */ }
  let aiLevel = DEFAULTS.aiLevel;
  try { aiLevel = localStorage.getItem(AI_LEVEL) ?? aiLevel; } catch { /* idem */ }
  const all = { ...DEFAULTS, ...saved, aiLevel };
  return { ...all, zoom: clampZoom(all.zoom) }; // un ancien réglage sous 100 % remonte à 100 %
}

let state = typeof localStorage === 'undefined' ? { ...DEFAULTS } : read();
const listeners = new Set();

export const settings = () => state;

/** Change un ou plusieurs réglages (et les garde). */
export function setSettings(patch) {
  state = { ...state, ...patch };
  state.zoom = clampZoom(state.zoom);
  try {
    const { aiLevel, ...rest } = state;
    localStorage.setItem(STORE, JSON.stringify(rest));
    localStorage.setItem(AI_LEVEL, aiLevel);
  } catch { /* stockage indisponible */ }
  listeners.forEach((l) => l());
}

/** Remet les réglages d'origine (le son à part). */
export const resetSettings = () => setSettings({ ...DEFAULTS });

export function useSettings() {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => state);
}

export const aiPaceFactor = () => AI_PACES.find((p) => p.id === state.aiPace)?.factor ?? 1;
