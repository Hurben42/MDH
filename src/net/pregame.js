/**
 * Avant-partie du duel en ligne, déduite du journal partagé : choix des factions, arène, jet d'initiative, choix des
 * héros à tour de rôle, « prêt ». Les deux écrans lisent le même journal et en tirent le même état, sans se l'envoyer.
 *
 * L'hôte est le camp A, l'invité le camp B. Entrées du journal (`{ seq, action, by }`) :
 *   PRE_FACTION { faction }   chacun choisit sa faction, de son côté ;
 *   PRE_ROLL                  lance le jet d'initiative (n'importe lequel des deux, une fois) ;
 *   PRE_FIRST { startFirst }  le vainqueur du jet dit s'il commence ;
 *   PRE_HERO { nom }          un héros, par le camp dont c'est le tour ;
 *   PRE_READY { ready }       « je suis prêt » (ou son annulation).
 * L'arène et les dés ne sont pas dans le journal : ils sortent de la graine de la partie, donc identiques des deux
 * côtés. Une entrée qui n'a pas de sens à son moment (mauvais tour, héros déjà pris, doublon) est ignorée : les deux
 * écrans l'ignorent de la même façon.
 */
import herosData from '../data/HerosData.json' with { type: 'json' };
import { seededRng } from '../engine/game.js';
import { pickArena } from '../engine/maps.js';

export const TEAM_SIZE = 3;
const HEROES = herosData.HerosData;
/** Héros jouables d'une faction (ceux annoncés « bientôt » ne se choisissent pas). */
const pool = (faction) => HEROES.filter((h) => h.faction === faction && !h.bientot);
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))].filter((f) => pool(f).length >= TEAM_SIZE);
/** Héros qu'un camp choisit lui-même : aucun pour une faction de trois héros, son équipe est faite d'office. */
const toPick = (faction) => (pool(faction).length > TEAM_SIZE ? TEAM_SIZE : 0);
const other = (team) => (team === 'A' ? 'B' : 'A');

/** Camp d'un joueur de la partie : l'hôte est A, l'invité B (null pour un inconnu). */
export const teamOfPlayer = (match, playerId) => (playerId === match.host.id ? 'A' : playerId === match.guest?.id ? 'B' : null);

/** Jet d'initiative (deux dés par camp, relancés tant qu'ils sont à égalité), comme le moteur le fait en partie. */
function rollInitiative(rng) {
  const d = () => 1 + Math.floor(rng() * 6);
  const ties = [];
  let A, B;
  for (;;) {
    A = [d(), d()]; B = [d(), d()];
    if (A[0] + A[1] !== B[0] + B[1] || ties.length >= 49) break;
    ties.push({ A, B });
  }
  return { A, B, winner: A[0] + A[1] > B[0] + B[1] ? 'A' : 'B', rerolls: ties.length, ties };
}

/** Ordre des choix de héros : celui qui a l'initiative, puis l'autre, à tour de rôle. */
function pickOrder(factions, first) {
  const turns = first === 'B' ? ['B', 'A'] : ['A', 'B'];
  return Array.from({ length: TEAM_SIZE }, (_, i) => i).flatMap((round) => turns.filter((t) => toPick(factions[t]) > round));
}

/**
 * L'avant-partie après ces entrées du journal.
 * Renvoie { phase, factions, map, initiative, firstPlayer, picks, turn, ready, rosters, used } :
 *  - `phase` : 'factions' → 'initiative' → 'heroes' → 'ready' → 'play' ;
 *  - `turn` : camp qui choisit son héros (phase 'heroes') ;
 *  - `rosters` : noms des héros de chaque camp ;
 *  - `used` : nombre d'entrées du journal lues (les suivantes sont les actions de la partie).
 */
export function pregame(match, entries) {
  const s = {
    phase: 'factions', factions: { A: null, B: null }, map: null, initiative: null, firstPlayer: null,
    picks: [], turn: null, ready: { A: false, B: false }, rosters: { A: [], B: [] }, used: 0,
  };
  let order = [];
  const rosters = () => {
    for (const t of ['A', 'B']) {
      s.rosters[t] = !s.factions[t] ? [] : toPick(s.factions[t]) ? s.picks.filter((p) => p.team === t).map((p) => p.nom) : pool(s.factions[t]).map((h) => h.nom);
    }
  };
  for (const e of entries) {
    if (s.phase === 'play') break;
    s.used += 1;
    const team = teamOfPlayer(match, e.by);
    const a = e.action ?? {};
    if (!team) continue;
    if (a.type === 'PRE_FACTION' && s.phase === 'factions' && !s.factions[team] && FACTIONS.includes(a.faction)) {
      s.factions[team] = a.faction;
      if (s.factions.A && s.factions.B) {
        s.map = pickArena(seededRng(match.seed, 1));
        s.phase = 'initiative';
      }
    } else if (a.type === 'PRE_ROLL' && s.phase === 'initiative' && !s.initiative) {
      s.initiative = rollInitiative(seededRng(match.seed, 2));
    } else if (a.type === 'PRE_FIRST' && s.phase === 'initiative' && s.initiative && team === s.initiative.winner) {
      s.firstPlayer = a.startFirst ? team : other(team);
      order = pickOrder(s.factions, s.firstPlayer);
      s.phase = order.length ? 'heroes' : 'ready';
      s.turn = order[0] ?? null;
    } else if (a.type === 'PRE_HERO' && s.phase === 'heroes' && team === s.turn) {
      const free = pool(s.factions[team]).some((h) => h.nom === a.nom) && !s.picks.some((p) => p.team === team && p.nom === a.nom);
      if (!free) continue;
      s.picks.push({ team, nom: a.nom });
      s.turn = order[s.picks.length] ?? null;
      if (!s.turn) s.phase = 'ready';
    } else if (a.type === 'PRE_READY' && s.phase === 'ready') {
      s.ready[team] = a.ready !== false;
      if (s.ready.A && s.ready.B) s.phase = 'play';
    }
  }
  rosters();
  return s;
}
