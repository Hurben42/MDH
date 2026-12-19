/**
 * Didacticiel, étape « Les factions » : pour chaque faction, un cours (docs/cours/<slug>.md : règle de faction,
 * capacités hors normes, synergies, combos, faiblesses) et une leçon jouée chez elle, dans son arène.
 * Le format d'une leçon est celui de lessons.js, avec `faction` (clé de FACTIONS_INFO) et `setup.map` (id d'arène).
 */

import { lesson as drakko } from './factions/drakko.js';
import { lesson as nain } from './factions/nain.js';
import { lesson as devian } from './factions/devian.js';
import { lesson as gnome } from './factions/gnome.js';
import { lesson as kawap } from './factions/kawap.js';
import { lesson as zamba } from './factions/zamba.js';
import { lesson as nalga } from './factions/nalga.js';
import { lesson as necro } from './factions/necro.js';
import { lesson as elfe } from './factions/elfe.js';
import { lesson as scribs } from './factions/scribs.js';
import { lesson as hexapoda } from './factions/hexapoda.js';
import { lesson as kosmo } from './factions/kosmo.js';
import { lesson as qomirs } from './factions/qomirs.js';
import { lesson as shado } from './factions/shado.js';

/** Les factions, dans l'ordre du didacticiel : des règles les plus visibles aux mécaniques les plus riches. */
export const FACTION_COURSES = [
  { slug: 'drakko', faction: 'drakko', arena: 'drakko' },
  { slug: 'nain', faction: 'nain', arena: 'nain' },
  { slug: 'devian', faction: 'dévian', arena: 'devian' },
  { slug: 'gnome', faction: 'gnome', arena: 'hangar' },
  { slug: 'kawap', faction: 'kawap', arena: 'kawap' },
  { slug: 'zamba', faction: 'zamba', arena: 'zamba' },
  { slug: 'nalga', faction: 'nalga', arena: 'nalga' },
  { slug: 'necro', faction: 'nécro', arena: 'necro' },
  { slug: 'elfe', faction: 'elfe', arena: 'elfe' },
  { slug: 'scribs', faction: 'scribs', arena: 'scribs' },
  { slug: 'hexapoda', faction: 'hexapoda', arena: 'hexapoda' },
  { slug: 'kosmo', faction: 'kosmo', arena: 'kosmo' },
  { slug: 'qomirs', faction: 'qomirs', arena: 'qomirs' },
  { slug: 'shado', faction: 'shado', arena: null },
];

/** Leçons de faction (une par faction, dans son arène). */
export const FACTION_LESSONS = [drakko, nain, devian, gnome, kawap, zamba, nalga, necro, elfe, scribs, hexapoda, kosmo, qomirs, shado];
