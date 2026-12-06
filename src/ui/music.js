/**
 * Musique : une boucle par arène, en fondu enchaîné quand l'arène change (docs/prompts-musique.md).
 *
 * Les morceaux sont des fichiers de src/assets/music/, nommés d'après l'id de l'arène (src/engine/maps.js) :
 *  - `necro.mp3` : joué en boucle dans l'Ossuaire des âmes ;
 *  - `necro-2.mp3`, `necro-3.mp3`… : variantes ; l'arène les enchaîne alors l'une après l'autre ;
 *  - `menu.mp3` : écran de choix des factions.
 * Une arène sans morceau reste silencieuse : on peut déposer les fichiers un par un.
 *
 * Les navigateurs refusent le son avant le premier geste du joueur : la lecture refusée est relancée au premier
 * clic ou à la première touche. Volume et coupure sont gardés d'une partie à l'autre (localStorage).
 */

const FILES = import.meta.glob('../assets/music/*.{mp3,ogg,m4a,wav}', { eager: true, query: '?url', import: 'default' });

/** Morceaux par clé (« necro », « menu »…) : `necro` d'abord, puis `necro-2`, `necro-3`… */
const TRACKS = {};
const parsed = Object.entries(FILES).map(([path, url]) => {
  const [, key, n] = path.split('/').pop().replace(/\.\w+$/, '').match(/^(.*?)(?:-(\d+))?$/);
  return { key, n: Number(n ?? 1), url };
});
for (const { key, url } of parsed.sort((a, b) => a.n - b.n)) (TRACKS[key] ??= []).push(url);

export const hasMusic = (key) => !!TRACKS[key]?.length;

/** Durée des fondus (ms) : entrée d'un morceau, sortie du précédent. */
const FADE_MS = 1600;
const STORE = 'mdh-music';
/** Réglages du son, partagés avec les effets (src/ui/sfx.js) : `muted` coupe tout. */
const DEFAULTS = { volume: 0.5, sfxVolume: 0.7, muted: false };

function loadSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORE)) }; } catch { return { ...DEFAULTS }; }
}

let settings = typeof localStorage === 'undefined' ? { ...DEFAULTS } : loadSettings();
const listeners = new Set();

/** Lecture en cours : sa clé, son élément audio, l'index du morceau dans la liste de la clé. */
let current = null;

const level = () => (settings.muted ? 0 : settings.volume);

/**
 * Amène le volume de `audio` à `to` en `ms`, puis appelle `done`. Un nouveau fondu remplace le précédent.
 * Minuterie plutôt qu'images d'animation : celles-ci s'arrêtent quand l'onglet passe en arrière-plan, et le fondu
 * (ou la coupure du son) resterait en suspens.
 */
function fade(audio, to, ms, done) {
  clearInterval(audio._fade);
  const from = audio.volume, start = performance.now();
  const step = () => {
    const t = Math.min(1, (performance.now() - start) / ms);
    audio.volume = Math.max(0, Math.min(1, from + (to - from) * t));
    if (t >= 1) { clearInterval(audio._fade); done?.(); }
  };
  audio._fade = setInterval(step, 30);
  step();
}

function stop(entry) {
  if (!entry) return;
  entry.stopped = true;
  fade(entry.audio, 0, FADE_MS, () => { entry.audio.pause(); entry.audio.removeAttribute('src'); entry.audio.load(); });
}

/** Lance le morceau `index` de la clé ; à la fin, la variante suivante (une seule : elle boucle). */
function start(key, index = 0) {
  const list = TRACKS[key];
  const audio = new Audio(list[index % list.length]);
  audio.loop = list.length === 1;
  audio.volume = 0;
  const entry = { key, audio, index };
  audio.addEventListener('ended', () => {
    if (current === entry && !entry.stopped) { current = null; playMusic(entry.key, entry.index + 1); }
  });
  current = entry;
  tryPlay(entry);
}

/** Les navigateurs bloquent le son avant un geste du joueur : on réessaie au premier clic ou à la première touche. */
function tryPlay(entry) {
  entry.audio.play().then(() => fade(entry.audio, level(), FADE_MS)).catch(() => {
    const retry = () => {
      window.removeEventListener('pointerdown', retry);
      window.removeEventListener('keydown', retry);
      if (current === entry && !entry.stopped) tryPlay(entry);
    };
    window.addEventListener('pointerdown', retry, { once: true });
    window.addEventListener('keydown', retry, { once: true });
  });
}

/**
 * Joue la musique de `key` (id d'arène ou « menu ») en fondu enchaîné. Même clé : rien ne change.
 * Clé sans morceau (ou null) : la musique en cours s'éteint en fondu.
 */
export function playMusic(key, index = 0) {
  if (current?.key === key && !current.stopped) return;
  stop(current);
  current = null;
  if (key && hasMusic(key)) start(key, index);
}

/** Réglages : { volume (musique, 0 à 1), sfxVolume (effets, 0 à 1), muted (coupe tout) }. */
export const musicSettings = () => settings;

export function setMusicSettings(patch) {
  settings = { ...settings, ...patch };
  try { localStorage.setItem(STORE, JSON.stringify(settings)); } catch { /* stockage indisponible : réglage de session */ }
  if (current) fade(current.audio, level(), 250);
  listeners.forEach((fn) => fn());
}

/** Pour useSyncExternalStore : prévient quand les réglages changent. */
export function subscribeMusic(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
