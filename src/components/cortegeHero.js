import { MINIONS } from '../engine/core';

/** Félix (ou tout héros qui a le Cortège) : sa fiche propose ses invocations. */
export const hasCortege = (hero) => !!hero?.competences?.some((c) => c.nom === 'Cortège');
/**
 * La figure à poser sur le socle et à décrire dans les caractéristiques : l'invocation choisie (`kind`), sinon le
 * héros. L'invocation a la forme d'un héros (du jeu comme des données : `ARM` et `ARMURE`), sans compétence.
 */
export function cortegeFigure(hero, kind) {
  const d = kind && MINIONS[kind];
  if (!d) return hero;
  return {
    nom: d.nom, faction: hero.faction, role: null, alive: true, minion: kind, pv: d.PV, arm: 0,
    stats: { PV: d.PV, ARM: 0, ARMURE: 0, ATT: d.ATT, TIR: 0, DEF: d.DEF, MOUV: d.MOUV, CAC: d.reach ?? 1, DIST: 0, SORT: 0, PE: 0 },
    competences: [], passives: [], mods: [], conditions: [], engagedWith: [],
  };
}
