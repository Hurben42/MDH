/**
 * Journal de la partie.
 * - Compact (coin bas droit) : actions les plus récentes en haut, groupées par tour de jeu, avec l'icône
 *   de l'attaque ou de la compétence ; bouton pour ouvrir le journal détaillé.
 * - Détaillé (fenêtre) : toute la partie, filtrable, avec les jets de dés de chaque attaque, soin ou course.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BLIND_NEED, getHero, OMENS, skillDef } from '../engine/game';
import { ACTION_CATEGORY, CATEGORY_STYLE, skillCategory } from '../ui/heroUi';
import { innatePassives } from '../engine/skillDefs';
import { MINIONS } from '../engine/core';
import { HeroCard } from './TeamPanel';
import { RichText } from './Hud';
import { actionIconUrl, innateIconUrl, skillIconUrl } from './sprites';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import GameIcon from './GameIcon';
import { CONDITION_STYLE, POLARITY_COLOR } from '../ui/constants';
import StateIcon from './StateIcon';
import { DieNumber, RollDetail } from './DicePanel';
import './journal.css';

const ACTIONS = ['melee', 'ranged', 'magic', 'heal', 'run', 'disengage'];
const KIND_GLYPH = { death: '☠', condition: '✦', end: '🏆', attack: '⚔', heal: '✚' };
const KIND_ICON = { death: 'ui/ko', end: 'ui/victoire', heal: 'ui/soin' };
/** Icône d'état d'une ligne « X subit Poison. » (nom de la condition dans le texte). */
const conditionIcon = (text) => {
  const nom = Object.keys(CONDITION_STYLE).find((n) => text.includes(n));
  return nom ? CONDITION_STYLE[nom].iconKey : null;
};

function EntryIcon({ game, entry, size }) {
  const d = entry.data;
  const hero = d?.heroId ? getHero(game, d.heroId) : null;
  // Compétence lancée, ou frappe déclenchée par une compétence (Riposte rageuse, Tranchoir…).
  if (hero && (d.action === 'skill' || (d.skill != null && d.skill >= 0))) {
    return <SkillIcon url={skillIconUrl(hero, d.skill)} category={skillCategory(skillDef(hero, d.skill))} size={size} title="" />;
  }
  if (ACTIONS.includes(d?.action)) {
    return <SkillIcon url={actionIconUrl(d.action)} category={ACTION_CATEGORY[d.action]} size={size} title="" />;
  }
  if (d?.action === 'awaken') return <span className="jl-ico"><StatIcon stat="xp" size={size * 0.8} /></span>;
  if (d?.action === 'move') return <span className="jl-ico"><StatIcon stat="mouv" size={size * 0.8} /></span>;
  if (d?.action === 'dodge') return <span className="jl-ico"><StatIcon stat="def" size={size * 0.8} /></span>;
  if (d?.action === 'blind') return <span className="jl-ico"><StateIcon name={CONDITION_STYLE.Aveuglement.iconKey} ring={POLARITY_COLOR.malus} size={size * 0.95} fallback={CONDITION_STYLE.Aveuglement.icon} /></span>;
  // Sanctuaire des augures : l'icône du présage, bordée de vert (bonus) ou de rouge (malus).
  if (d?.omen) return <span className="jl-ico"><StateIcon name={`arenes/${d.omen}`} ring={POLARITY_COLOR[OMENS[d.omen]?.bonus ? 'bonus' : 'malus']} size={size * 0.95} fallback="◈" /></span>;
  // Conditions : l'hexagone des états, bordé de rouge (ce sont des malus).
  const cond = entry.kind === 'condition' && conditionIcon(entry.text);
  if (cond) return <span className="jl-ico"><StateIcon name={cond} ring={POLARITY_COLOR.malus} size={size * 0.95} /></span>;
  const icon = KIND_ICON[entry.kind];
  if (icon) return <span className="jl-ico"><GameIcon name={icon} size={size * 0.85} fallback={KIND_GLYPH[entry.kind] ?? '•'} /></span>;
  return <span className={`jl-ico glyph k-${entry.kind}`} style={{ fontSize: size * 0.6 }}>{KIND_GLYPH[entry.kind] ?? '•'}</span>;
}

/**
 * Noms survolables d'un texte du journal : les héros de la partie, leurs compétences et leurs passifs innés (rôle
 * compris). Chacun est souligné en pointillé ; au survol, la carte du héros (comme dans les panneaux d'équipe) ou celle
 * de la compétence s'affiche. Une compétence portée par plusieurs héros est d'abord cherchée chez le héros de la ligne.
 */
const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LINKS = new WeakMap(); // game.heroes → { names, re } : calculé une fois pour toutes les lignes
function useLinks(game) {
  return useMemo(() => {
    if (LINKS.has(game.heroes)) return LINKS.get(game.heroes);
    const names = new Map(); // nom → [{ kind: 'hero' | 'skill' | 'innate', hero, index?, passive? }]
    const add = (nom, item) => { if (!nom) return; if (!names.has(nom)) names.set(nom, []); names.get(nom).push(item); };
    for (const h of game.heroes) {
      if (h.decoy || h.minion || h.greyCat) continue;
      add(h.nom, { kind: 'hero', hero: h });
      (h.competences ?? []).forEach((c, index) => {
        add(c.nom, { kind: 'skill', hero: h, index });
        // Une invocation renvoie à la compétence qui l'appelle : « Revenant » ouvre Levée des morts, comme « Goule ».
        const summoned = MINIONS[skillDef(h, index)?.summon]?.nom;
        if (summoned && summoned !== c.nom) add(summoned, { kind: 'skill', hero: h, index });
      });
      innatePassives(h).forEach((p) => add(p.nom, { kind: 'innate', hero: h, passive: p }));
    }
    const keys = [...names.keys()].sort((a, b) => b.length - a.length).map(escapeRe);
    const re = keys.length ? new RegExp(`(?<![\\p{L}\\p{N}])(${keys.join('|')})(?![\\p{L}\\p{N}])`, 'gu') : null;
    const links = { names, re };
    LINKS.set(game.heroes, links);
    return links;
  }, [game.heroes]);
}

/** Carte d'une compétence ou d'un passif inné, au survol d'un nom dans le journal. */
export function SkillCard({ hero, index, passive }) {
  const c = passive ?? hero.competences[index];
  const category = passive ? 'passive' : skillCategory(skillDef(hero, index));
  const url = passive ? innateIconUrl(hero, passive) : skillIconUrl(hero, index);
  const style = CATEGORY_STYLE[category];
  return (
    <div className="jl-card-skill" style={{ '--cat': style?.bg }}>
      <div className="jl-cs-head">
        <SkillIcon url={url} category={category} glyph={passive?.glyph} size={44} title="" />
        <div>
          <b>{c.nom}</b>
          <small>
            <span className="jl-cs-cat">{passive?.role ? 'Rôle' : style?.label}</span>
            {!passive && c.pe && category !== 'passive' && <span className="jl-cs-cost">{c.pe}</span>}
            <span className={`jl-cs-who team-${hero.team}`}>{hero.nom}</span>
          </small>
        </div>
      </div>
      <p><RichText text={c.description ?? ''} /></p>
    </div>
  );
}

/** Info-bulle flottante (position fixe), calée sous le nom survolé, ou au-dessus s'il n'y a pas la place. */
export function LinkTip({ rect, children }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth, h = el.offsetHeight, m = 8;
    const left = Math.min(Math.max(m, rect.left), window.innerWidth - w - m);
    const below = rect.bottom + 6;
    const top = below + h > window.innerHeight - m ? Math.max(m, rect.top - h - 6) : below;
    setPos({ left, top });
  }, [rect]);
  // Rendue hors du journal (dans <body>) : elle n'hérite ni de ses couleurs ni de sa mise en page.
  return createPortal(
    <div ref={ref} className="jl-tip" role="tooltip" style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden', left: 0, top: 0 }}>
      {children}
    </div>,
    document.body,
  );
}

/** Texte d'une ligne du journal, noms de héros et de compétences survolables. */
function LogText({ game, text, heroId }) {
  const { names, re } = useLinks(game);
  const [hover, setHover] = useState(null); // { item, rect }
  if (!re) return text;
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const list = names.get(m[1]);
    // Le héros de la ligne d'abord (compétence partagée), puis un héros, puis le premier venu.
    const item = list.find((it) => it.kind !== 'hero' && it.hero.id === heroId) ?? list.find((it) => it.kind === 'hero') ?? list[0];
    const live = item.hero && getHero(game, item.hero.id);
    parts.push(
      <span key={m.index} className={`jl-link ${item.kind === 'hero' ? `hero team-${item.hero.team}` : 'skill'}`} tabIndex={0}
        onMouseEnter={(e) => setHover({ item: { ...item, hero: live ?? item.hero }, rect: e.currentTarget.getBoundingClientRect() })}
        onFocus={(e) => setHover({ item: { ...item, hero: live ?? item.hero }, rect: e.currentTarget.getBoundingClientRect() })}
        onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}>
        {m[1]}
      </span>,
    );
    last = m.index + m[1].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  const it = hover?.item;
  return (
    <>
      {parts}
      {it && (
        <LinkTip rect={hover.rect}>
          {it.kind === 'hero'
            ? <HeroCard hero={it.hero} side={it.hero.team === 'B' ? 'right' : 'left'} onOpen={() => {}} />
            : <SkillCard hero={it.hero} index={it.index} passive={it.passive} />}
        </LinkTip>
      )}
    </>
  );
}

/** Entrées regroupées par tour de jeu, le plus récent en premier (les lignes « Tour de jeu N » deviennent des titres). */
function byRound(entries) {
  const groups = new Map();
  entries.forEach((e, i) => {
    if (e.kind === 'turn' && /Tour de jeu/.test(e.text)) return;
    if (!groups.has(e.tdj)) groups.set(e.tdj, []);
    groups.get(e.tdj).push({ ...e, i });
  });
  return [...groups.entries()].sort((a, b) => b[0] - a[0]).map(([tdj, list]) => ({ tdj, list: list.reverse() }));
}
const roundTitle = (tdj) => (tdj > 0 ? `Tour de jeu ${tdj}` : 'Préparation');

export function CombatLog({ game, open, onToggle, onExpand }) {
  const groups = byRound(game.log.slice(-50));
  return (
    <div className={`combat-log ${open ? 'open' : ''}`}>
      <div className="log-bar">
        <button type="button" className="log-toggle log-expand" onClick={onExpand} title="Ouvrir le journal détaillé (jets de dés)">⤢ Détail</button>
        <button type="button" className="log-toggle" onClick={onToggle}>Journal {open ? '▾' : '▴'}</button>
      </div>
      {open && (
        <div className="log-body">
          {groups.map(({ tdj, list }) => (
            <div key={tdj} className="log-group">
              <div className="log-turn">— {roundTitle(tdj)} —</div>
              {list.map((e) => (
                <div key={e.i} className={`log-line log-${e.kind}`}>
                  <EntryIcon game={game} entry={e} size={18} />
                  <span><LogText game={game} text={e.text} heroId={e.data?.heroId} /></span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const FILTERS = [
  ['all', 'Tout', () => true],
  ['attack', 'Attaques', (e) => e.kind === 'attack' || e.kind === 'death'],
  ['skill', 'Compétences', (e) => e.kind === 'skill' || e.kind === 'awaken'],
  ['other', 'Soins & états', (e) => ['heal', 'condition'].includes(e.kind)],
];

/** Détail des dés d'une entrée, s'il y en a. */
function EntryDice({ game, entry }) {
  const d = entry.data;
  if (!d) return null;
  if (d.roll) return <RollDetail roll={d.roll} game={game} />;
  if (d.heal) {
    const h = d.heal;
    return (
      <div className="roll-detail">
        <div className="dr-row"><span className="dr-label">Lanceur<small>{h.threshold}+ : +1 PV, 6 : +2 PV</small></span><div className="dr-dice">
          {h.casterDice.map((v, i) => <DieNumber key={i} v={v} cls={v === 6 ? 'f-crit' : v >= h.threshold ? 'f-def' : 'f-miss'} />)}</div></div>
        <div className="dr-result on"><b className="dr-big heal">+{h.healed}<small>PV</small></b></div>
      </div>
    );
  }
  if (d.die != null) {
    const who = d.heroId && getHero(game, d.heroId);
    return (
      <div className="roll-detail inline">
        <DieNumber v={d.die} cls={d.action === 'dodge' ? (d.die >= 4 ? 'f-def' : 'f-miss') : d.action === 'blind' && d.die < BLIND_NEED ? 'f-miss' : 'f-hit'} />
        <em>{d.action === 'run' ? `MOUV + ${d.die}` : d.action === 'dodge' ? `${who?.nom ?? ''} : 5+ pour esquiver`
          : d.action === 'blind' ? `${who?.nom ?? ''}, aveuglé : ${BLIND_NEED}+ pour trouver sa cible` : ''}</em>
      </div>
    );
  }
  return null;
}

export function JournalModal({ game, onClose }) {
  const [filter, setFilter] = useState('all');
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const keep = FILTERS.find(([k]) => k === filter)[2];
  const groups = byRound(game.log).map((g) => ({ ...g, list: g.list.filter(keep) })).filter((g) => g.list.length);
  return (
    <div className="jl-back" onClick={onClose}>
      <div className="journal-modal" role="dialog" aria-modal="true" aria-labelledby="jl-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <header className="jl-head">
          <h2 id="jl-title">Journal de la partie</h2>
          <div className="jl-filters" role="tablist">
            {FILTERS.map(([k, label]) => (
              <button key={k} type="button" role="tab" aria-selected={filter === k} className={filter === k ? 'on' : ''}
                onClick={() => setFilter(k)}>{label}</button>
            ))}
          </div>
        </header>
        <div className="jl-body">
          {groups.length === 0 && <p className="jl-empty">Rien à afficher pour l'instant.</p>}
          {groups.map(({ tdj, list }) => (
            <section key={tdj} className="jl-round">
              <h3>{roundTitle(tdj)}</h3>
              <ol className="jl-list">
                {list.map((e) => {
                  const hero = e.data?.heroId ? getHero(game, e.data.heroId) : null;
                  return (
                    <li key={e.i} className={`jl-entry log-${e.kind} ${hero ? `team-${hero.team}` : ''} ${!e.data && e.kind === 'info' ? 'plain' : ''}`}>
                      <EntryIcon game={game} entry={e} size={34} />
                      <div className="jl-main">
                        <p><LogText game={game} text={e.text} heroId={e.data?.heroId} /></p>
                        <EntryDice game={game} entry={e} />
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
