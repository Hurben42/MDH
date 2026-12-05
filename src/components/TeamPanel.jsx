/**
 * Panneaux d'équipe (cartes des héros sur les côtés du plateau) et fiche détaillée d'un héros (fenêtre).
 */
import { useEffect } from 'react';
import { roleIcon, TEAM_LABEL } from '../ui/constants';
import { CATEGORY_STYLE, heroStatuses, skillCategory } from '../ui/heroUi';
import { effStat, skillDef, teamHeroes } from '../engine/game';
import { factionBgUrl, heroImageUrl, skillIconUrl } from './sprites';
import { Bar, RichText } from './Hud';
import SkillIcon from './SkillIcon';
import './teams.css';

const XP_TIERS = [3, 6, 10];

/** Décor de la faction en variable CSS (utilisé par rpg.css). */
const bgStyle = (hero) => {
  const url = factionBgUrl(hero);
  return url ? { '--faction-bg': `url("${url}")` } : undefined;
};

function HeroPortrait({ hero, big = false }) {
  const url = heroImageUrl(hero);
  return url
    ? <img className={big ? 'sheet-art' : 'hc-art'} src={url} alt={hero.nom} draggable={false} />
    : <span className={big ? 'sheet-emoji' : 'hc-emoji'}>{roleIcon(hero.role)}</span>;
}

function StatusChips({ hero, detailed = false }) {
  const list = heroStatuses(hero);
  if (!list.length) return detailed ? <div className="muted small">Aucun état actif.</div> : null;
  return (
    <div className={detailed ? 'sheet-states' : 'hc-states'}>
      {list.map((s) => (
        <span key={s.key} className={`st st-${s.tone}`} title={`${s.label}${s.detail ? ` — ${s.detail}` : ''}`}>
          <i>{s.icon}</i>{detailed && <><b>{s.label}</b>{s.detail && <em>{s.detail}</em>}</>}
        </span>
      ))}
    </div>
  );
}

function HeroCard({ hero, active, hovered, side, onOpen }) {
  const pvPct = Math.max(0, (hero.pv / hero.stats.PV) * 100);
  const cls = [
    'hero-card', `team-${hero.team}`, side,
    active && 'active', hovered && 'hovered', hero.activated && !active && 'done', !hero.alive && 'dead',
    factionBgUrl(hero) && 'has-bg',
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} onClick={() => onOpen(hero.id)} title={`Fiche de ${hero.nom}`}
      style={bgStyle(hero)}>
      <span className="hc-portrait">
        <HeroPortrait hero={hero} />
        {hero.isCaptain && <span className="hc-star">★</span>}
        {!hero.alive && <span className="hc-ko">K.O.</span>}
      </span>
      <span className="hc-body">
        <span className="hc-name">{hero.nom}</span>
        <span className="hc-bar pv"><i style={{ width: `${pvPct}%` }} /><b>{hero.pv}/{hero.stats.PV}</b></span>
        {hero.stats.ARM > 0 && <span className="hc-bar arm"><i style={{ width: `${(hero.arm / hero.stats.ARM) * 100}%` }} /></span>}
        <span className="hc-res">
          <span className="hc-pe" title="PE apportés à la réserve de l'équipe">⚡ {hero.stats.PE}</span>
          {hero.stats.ARM > 0 && <span className="hc-arm" title="Armure">🛡 {hero.arm}</span>}
        </span>
        <StatusChips hero={hero} />
      </span>
    </button>
  );
}

export function TeamPanel({ game, team, side, hoveredId, onOpen }) {
  return (
    <div className={`team-panel ${side} team-${team} ${game.currentPlayer === team ? 'current' : ''}`}>
      <div className="tp-title">{TEAM_LABEL[team]}</div>
      {teamHeroes(game, team).map((h) => (
        <HeroCard key={h.id} hero={h} side={side} active={h.id === game.activeHeroId} hovered={h.id === hoveredId}
          onOpen={onOpen} />
      ))}
    </div>
  );
}

const STATS = [
  ['ATT', '⚔', 'Attaque (dés)'], ['DEF', '🛡', 'Défense (dés)'], ['MOUV', '👣', 'Mouvement'],
  ['CAC', '↔', 'Allonge CàC'], ['DIST', '🎯', 'Portée'],
];

/** Fiche en grand : personnage au centre, caractéristiques à gauche, compétences à droite. */
export function HeroSheet({ hero, onClose, preview = false }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  if (!hero) return null;
  const nextTier = XP_TIERS.find((t) => hero.xp < t);
  const skills = hero.competences.map((c, i) => ({ c, i, def: skillDef(hero, i) }));
  const isPassive = ({ def }) => !def || def.manual || (def.passive && !def.activePassive);
  const passives = skills.filter(isPassive);
  const actives = skills.filter((sk) => !isPassive(sk));
  return (
    <div className="sheet-back" onClick={onClose}>
      <div className={`hero-sheet team-${hero.team} ${factionBgUrl(hero) ? 'has-bg' : ''}`} style={bgStyle(hero)}
        onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <header className="sheet-head">
          <div className="sheet-banner">
            {hero.isCaptain && <span className="sheet-seal" title="Capitaine">★</span>}
            <h2>{hero.nom}</h2>
          </div>
          <div className="sheet-sub">
            {hero.isCaptain && <b className="sheet-captain">Capitaine · </b>}
            {hero.role} · {hero.faction} · <span className="sheet-team">{TEAM_LABEL[hero.team]}</span>
          </div>
        </header>

        <section className="sheet-left">
          <Bar value={hero.pv} max={hero.stats.PV} kind="pv" label="PV" />
          {hero.stats.ARM > 0 && <Bar value={hero.arm} max={hero.stats.ARM} kind="arm" label="Armure" />}
          <div className="sheet-stats">
            {STATS.map(([k, icon, title]) => {
              const v = effStat(hero, k), base = hero.stats[k];
              return (
                <div key={k} className={`sheet-stat ${v > base ? 'bonus' : v < base ? 'malus' : ''}`} title={title}>
                  <i>{icon}</i><span>{k === 'CAC' ? 'CàC' : k}</span><b>{v}</b>{v !== base && <small>({base})</small>}
                </div>
              );
            })}
            <div className="sheet-stat" title="PE apportés à la réserve de l'équipe"><i>⚡</i><span>PE</span><b>{hero.stats.PE}</b></div>
          </div>
          {!preview && (
            <>
              <div className="sheet-xp">◆ {hero.xp} XP{nextTier ? ` / ${nextTier}` : ' · max'}</div>
              <h3>États</h3>
              <StatusChips hero={hero} detailed />
            </>
          )}
        </section>

        <section className="sheet-center">
          <div className="sheet-glow" />
          <div className="sheet-pedestal" />
          <HeroPortrait hero={hero} big />
          {!hero.alive && <div className="sheet-ko">Hors combat</div>}
        </section>

        <section className="sheet-right">
          {passives.length > 0 && (
            <>
              <h3>Passifs</h3>
              <ul className="passive-list">
                {passives.map(({ c, i, def }) => (
                  <li key={c.nom} className={`passive-row ${def?.manual ? 'manual' : ''}`}>
                    <SkillIcon url={skillIconUrl(hero, i)} category="passive" size={34} />
                    <div>
                      <div className="pr-head">
                        <b>{c.nom}</b>
                        <em>{def?.manual ? 'Non automatisé' : 'Se déclenche seul'}</em>
                        {def?.note && <span className="sk-info" title={def.note}>⚙</span>}
                      </div>
                      <p><RichText text={c.description} /></p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h3>Compétences</h3>
          <ul className="skill-list">
            {actives.map(({ c, i, def }) => {
              const cat = skillCategory(def);
              return (
                <li key={c.nom} className="skill-row" style={{ '--cat': CATEGORY_STYLE[cat].bg }}>
                  <SkillIcon url={skillIconUrl(hero, i)} category={cat} size={44} />
                  <div>
                    <div className="sr-head">
                      <b>{c.nom}</b>
                      <span className="sc-tag">{CATEGORY_STYLE[cat].label}</span>
                      {def?.note && <span className="sk-info" title={def.note}>⚙</span>}
                      <em>{def?.activePassive ? 'Gratuit · 1/tour' : c.pe}</em>
                    </div>
                    <p><RichText text={c.description} /></p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
