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

/**
 * Tic du chrono (5 dernières secondes) : un clic de bois synthétisé (Web Audio), sans fichier. `last` : la dernière
 * seconde, plus aiguë et plus longue. Mêmes réglages de volume et de coupure que les autres effets.
 */
let tickCtx = null;
export function playTick(last = false) {
  const { muted, sfxVolume } = musicSettings();
  if (muted || !sfxVolume) return;
  try {
    tickCtx ??= new (window.AudioContext || window.webkitAudioContext)();
    const ctx = tickCtx, t = ctx.currentTime;
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(last ? 1320 : 880, t);
    osc.frequency.exponentialRampToValueAtTime(last ? 880 : 520, t + (last ? 0.22 : 0.09));
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.35 * sfxVolume, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + (last ? 0.3 : 0.12));
    osc.connect(gain).connect(ctx.destination);
    osc.start(t); osc.stop(t + 0.32);
  } catch { /* audio indisponible : rien */ }
}
