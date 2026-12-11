/**
 * Didacticiel : mise en place d'une leçon (plateau, héros, positions) et dés prévus.
 * Tout passe par le vrai moteur : la leçon part d'une partie normale, arrêtée au début du tour 1.
 */
import { createGame, applyAction } from '../engine/game.js';
import { arenaById } from '../engine/maps.js';
import { SKILL_DEFS, skillKey } from '../engine/skillDefs.js';
import HEROES_DATA from '../data/HerosData.json' with { type: 'json' };

const HEROES = HEROES_DATA.HerosData;

/**
 * Terrain d'entraînement : l'arène des Kawap (la faction guide), sans le bison ni les orbes. Elle garde son plateau
 * peint, ses totems et ses barrières, qui servent aux leçons (obstacle, ligne de vue).
 */
export const TRAINING_MAP = { ...arenaById('kawap'), nom: 'Terrain d\'entraînement', bison: false, orbCells: [] };

/** Héros de la carte par son nom. */
export const heroData = (nom) => {
  const h = HEROES.find((x) => x.nom === nom);
  if (!h) throw new Error(`Héros inconnu : ${nom}`);
  return h;
};

/**
 * Dés prévus : chaque appel rend la face suivante de la file (1 à 6), puis le hasard quand la file est vide.
 * `faces.used` compte les dés tirés dans la file (les tests s'en servent pour caler les leçons).
 */
export function scriptedRng(faces = []) {
  const queue = [...faces];
  const rng = () => {
    if (!queue.length) return Math.random();
    rng.used += 1;
    return (queue.shift() - 0.5) / 6;
  };
  rng.used = 0;
  rng.left = () => queue.length;
  return rng;
}

/**
 * Partie d'une leçon, au début du tour 1, le joueur A (l'élève) commence.
 * spec = { a: [{ nom, x, y, pv?, unlock?: [n° de compétence], conditions? }], b: [...], pe?: { A, B } }
 */
export function lessonGame(spec) {
  const teamA = spec.a.map((h) => heroData(h.nom));
  const teamB = spec.b.map((h) => heroData(h.nom));
  let s = createGame({ teamA, teamB, map: TRAINING_MAP, seed: 1 });
  // Initiative : 6 + 6 contre 1 + 1, l'élève choisit de commencer.
  s = applyAction(s, { type: 'ROLL_INITIATIVE' }, scriptedRng([6, 6, 1, 1]));
  s = applyAction(s, { type: 'CHOOSE_FIRST', startFirst: true });
  // Placement réglementaire (n'importe où dans les zones), puis chacun sur sa case de leçon.
  const want = new Map([...spec.a.map((h) => [`A:${h.nom}`, h]), ...spec.b.map((h) => [`B:${h.nom}`, h])]);
  while (s.phase === 'PLACEMENT') {
    const team = s.currentPlayer;
    const h = s.heroes.find((x) => x.team === team && !x.placed);
    const zone = s.map.startZones[team];
    const taken = new Set(s.heroes.filter((x) => x.placed).map((x) => `${x.x},${x.y}`));
    const cell = zone.find((c) => !taken.has(`${c.x},${c.y}`));
    s = applyAction(s, { type: 'PLACE', heroId: h.id, x: cell.x, y: cell.y });
  }
  s = structuredClone(s);
  for (const h of s.heroes) {
    const w = want.get(h.id);
    if (!w) continue;
    h.x = w.x; h.y = w.y;
    if (w.pv != null) h.pv = w.pv;
    if (w.unlock) {
      h.unlocked = [...new Set([...h.unlocked, ...w.unlock])].sort((x, y) => x - y);
      for (const i of w.unlock) {
        const p = SKILL_DEFS[skillKey(h.nom, h.competences[i].nom)]?.passive;
        if (p && !h.passives.includes(p)) h.passives.push(p);
      }
    }
    if (w.conditions) h.conditions = w.conditions.map((c) => ({ ...c }));
  }
  if (spec.pe) s.pe = { ...s.pe, ...spec.pe };
  s.log = [];
  s.events = [];
  s.lastEvent = null;
  return s;
}
