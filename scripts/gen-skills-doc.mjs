// Génère docs/competences.md : chaque compétence, le texte de la carte et l'interprétation jouée.
// Usage : npm run doc:skills
import { readFileSync, writeFileSync } from 'node:fs';
import { SKILL_DEFS, skillKey } from '../src/engine/skillDefs.js';

const heroes = JSON.parse(readFileSync(new URL('../src/data/HerosData.json', import.meta.url))).HerosData;
const strip = (t) => t.replace(/\*\*/g, '').replace(/\[\[vrai\]\]/g, '🟢').replace(/\[\[faux\]\]/g, '🔴');
const range = (r) => (r === 'DIST' ? 'portée DIST' : r === 'CAC' ? 'allonge CàC' : r === 'MOUV' ? 'portée = MOUV' : r != null ? `${r} case(s)` : '');
const target = { self: 'sur soi', enemy: 'un ennemi', ally: 'un allié', allyOrSelf: 'un allié ou soi', cell: 'une case', freeCell: 'une case libre' };
const area = (a) => {
  if (!a) return '';
  const who = { enemies: 'ennemis', allies: 'alliés', all: 'tous (alliés compris)' }[a.affects];
  if (a.shape === 'radius') return `zone : ${a.r === 'CAC' ? 'allonge' : `${a.r} case(s)`} autour du lanceur, ${who}`;
  if (a.shape === 'square') return `zone ${a.size}×${a.size}, ${who}`;
  return `ligne de ${a.length} case(s), ${who}`;
};
const effect = (e) => {
  if (e.dmg) return `-${e.dmg} PV`;
  if (e.heal) return `+${e.heal} PV`;
  if (e.arm) return `+${e.arm} ARM`;
  if (e.cond) return e.cond;
  if (e.mod) return `${e.mod.v === 'BASE' ? 'x2' : (e.mod.v > 0 ? '+' : '') + e.mod.v} ${e.mod.stat}${e.mod.scope ? ` (${e.mod.scope === 'ranged' ? 'distance' : 'CàC'})` : ''}`;
  if (e.pe) return `${e.pe} PE`;
  if (e.cleanse) return e.cleanse === 'all' ? 'retire toutes les conditions' : `retire ${e.cleanse} condition(s)`;
  if (e.next) return `prochaine attaque : ${[e.next.att && `+${e.next.att}D ATT`, e.next.dmgOnce && `+${e.next.dmgOnce} DMG`, e.next.critBonus && `+${e.next.critBonus} DMG par critique`, e.next.conds?.join(', ')].filter(Boolean).join(', ')}`;
  if (e.push) return `repousse de ${e.push}`;
  if (e.engage) return e.engage === 'contact' ? 'engagés au CàC (même en diagonale)' : 'engagés au CàC';
  if (e.pull) return e.pull === 'around' ? 'attire au contact (diagonales comprises)' : 'attire au contact';
  if (e.strike) return e.strike.dice ? `attaque ${e.strike.dice}D${e.strike.noDefense ? ' sans défense' : ''}` : 'attaque (ATT + ATT de la cible)';
  if (e.invisible) return 'invisible';
  if (e.bonusMove) return `repli gratuit ${e.bonusMove}`;
  return JSON.stringify(e);
};
const describe = (d) => {
  if (d.manual) return '❌ **Non automatisée**';
  if (d.passive) return '✦ Passive automatique';
  if (d.stance) return `✦ À choisir au début de l'activation, pour son attaque au CàC du tour : ${d.variants.map((v, i) => `${i + 1}) ${v.label} — ${v.detail}`).join(' ; ')}`;
  const parts = [target[d.target], range(d.range), d.los === false && 'sans ligne de vue', area(d.area), d.leap && (d.leap === 'cell' ? 'bond sur la case' : 'charge à côté de la cible'),
    d.moveTarget && `déplace la cible (${d.moveTarget === 'MOUV' ? 'MOUV' : d.moveTarget})`, d.trap && 'piège',
    d.escape && `fuite : 1D${d.escape} cases, téléportation sur une case libre au choix`].filter(Boolean);
  const eff = (d.effects ?? []).map(effect).join(', ');
  const self = (d.self ?? []).map(effect).join(', ');
  const ifAllies = (d.area?.selfIfAllies ?? []).map(effect).join(', ');
  const vars = d.variants ? ` — au choix : ${d.variants.map((v, i) => `${i + 1}) ${v.label}`).join(' ; ')}` : '';
  return `${parts.join(' · ')}${eff ? ` → ${eff}` : ''}${self ? ` · lanceur : ${self}` : ''}${ifAllies ? ` · lanceur, si un allié est dans la zone : ${ifAllies}` : ''}${vars}`;
};

let md = `# Compétences : traduction en jeu\n\nGénéré par \`npm run doc:skills\` depuis \`src/engine/skillDefs.js\`. Pour corriger une interprétation, modifier ce fichier puis régénérer.\n\nRègles communes : « −X PV » = dégâts directs (sans armure) ; « +X DMG sur un dé réussi » = une fois par attaque ; « sur chaque dé » = par dé ; les bonus sur soi durent jusqu'à la fin du tour, les malus infligés jusqu'à la fin de la prochaine activation de la cible ; chaque compétence 1 fois par activation ; les passives déclenchées 1 fois par tour.\n`;
let faction = null;
for (const h of heroes) {
  if (h.faction !== faction) { faction = h.faction; md += `\n## ${faction[0].toUpperCase() + faction.slice(1)}\n`; }
  md += `\n### ${h.nom} (${h.role}${h.stats.PE === 5 ? ', capitaine' : ''})\n\n| Compétence | Coût | Carte | En jeu | Note |\n|---|---|---|---|---|\n`;
  for (const c of h.competences) {
    const d = SKILL_DEFS[skillKey(h.nom, c.nom)] ?? { manual: true };
    md += `| ${c.nom} | ${c.pe} | ${strip(c.description)} | ${describe(d)} | ${d.note ?? ''} |\n`;
  }
}
writeFileSync(new URL('../docs/competences.md', import.meta.url), md);
console.log('docs/competences.md écrit.');
