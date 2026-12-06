/**
 * Effets sonores du combat. Les sons sont des fichiers de src/assets/sfx/ (`soin.mp3`…), joués par leur nom ;
 * un son absent ne joue rien. Volume et coupure : réglages partagés avec la musique (src/ui/music.js).
 *
 * Quand le même son est demandé plusieurs fois presque en même temps (un Sprit d'air qui soigne trois alliés),
 * il n'est joué qu'une fois : trois soins superposés feraient un son plus fort, pas plus lisible.
 */
import { musicSettings } from './music';

const FILES = import.meta.glob('../assets/sfx/*.{mp3,ogg,m4a,wav}', { eager: true, query: '?url', import: 'default' });
const URLS = Object.fromEntries(Object.entries(FILES).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]));
/** Écart minimal (ms) entre deux lectures du même son. */
const SAME_SOUND_GAP_MS = 150;
const lastPlayed = {};
/** Un élément audio chargé d'avance par son : chaque lecture en part (cloneNode), pour qu'ils puissent se chevaucher. */
const loaded = {};

export const hasSfx = (name) => !!URLS[name];

export function playSfx(name) {
  const url = URLS[name];
  const { muted, sfxVolume } = musicSettings();
  if (!url || muted || !sfxVolume) return;
  const now = performance.now();
  if (now - (lastPlayed[name] ?? -Infinity) < SAME_SOUND_GAP_MS) return;
  lastPlayed[name] = now;
  if (!loaded[name]) { loaded[name] = new Audio(url); loaded[name].preload = 'auto'; }
  const audio = loaded[name].cloneNode();
  audio.volume = sfxVolume;
  // Lecture refusée (aucun geste du joueur encore) : l'effet est simplement perdu.
  audio.play().catch(() => {});
}

/** Programme des sons : [{ name, at }] où `at` est un instant de performance.now(). Rend de quoi les annuler. */
export function scheduleSfx(sounds) {
  const timers = sounds.filter((s) => hasSfx(s.name))
    .map((s) => setTimeout(() => playSfx(s.name), Math.max(0, s.at - performance.now())));
  return () => timers.forEach(clearTimeout);
}

/** Charge les sons d'avance : le premier soin ne doit pas attendre le réseau. */
export function preloadSfx() {
  for (const [name, url] of Object.entries(URLS)) {
    if (!loaded[name]) { loaded[name] = new Audio(url); loaded[name].preload = 'auto'; }
  }
}
