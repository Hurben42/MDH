/**
 * Panneaux d'équipe (cartes des héros sur les côtés du plateau) et fiche détaillée d'un héros (fenêtre).
 */
import { useEffect } from 'react';
import { roleIcon, TEAM_LABEL } from '../ui/constants';
import { CATEGORY_STYLE, heroStatuses, skillCategory, UNTIL_SHORT } from '../ui/heroUi';
import { baseStat, effStat, skillDef, teamHeroes } from '../engine/game';
import { innatePassives } from '../engine/skillDefs';
import { faceFocus, factionBgUrl, factionEmblemUrl, heroImageUrl, iconUrl, skillIconUrl, slug } from './sprites';
import { RichText, TeamGauge } from './Hud';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import './teams.css';
import GameIcon, { LockIcon } from './GameIcon';
import { awakenOptions, nextTier as nextXpTier, skillRank, RANK_LABEL, unlockHint } from '../engine/ranks';


/** Décor de la faction en variable CSS (utilisé par rpg.css). */
const bgStyle = (hero) => {
  const url = factionBgUrl(hero);
  return url ? { '--faction-bg': `url("${url}")` } : undefined;
};

function HeroPortrait({ hero, big = false }) {
  const url = heroImageUrl(hero);
  return url
    ? <img {...(big ? { className: 'sheet-art' } : faceFocus(hero, 'hc-art'))} src={url} alt={hero.nom} draggable={false} />
    : <span className={big ? 'sheet-emoji' : 'hc-emoji'}>{roleIcon(hero.role)}</span>;
}

function StatusChips({ hero, detailed = false }) {
  const list = heroStatuses(hero);
  if (!list.length) return detailed ? <div className="muted small">Aucun état actif.</div> : null;
  return (
    <div className={detailed ? 'sheet-states' : 'hc-states'}>
      {list.map((s) => (
        <span key={s.key} className={`st st-${s.tone}`} title={`${s.label}${s.detail ? ` — ${s.detail}` : ''}`}>
          <i>{s.iconKey ? <GameIcon name={s.iconKey} size={detailed ? 18 : 15} fallback={s.icon} /> : s.icon}</i>{detailed && <><b>{s.label}</b>{s.detail && <em>{s.detail}</em>}</>}
        </span>
      ))}
    </div>
  );
}

/** Progression vers le prochain palier d'XP (0 → 1), à partir du palier précédent. */
function xpProgress(xp) {
  const next = nextXpTier(xp);
  if (!next) return 1;
  const prev = [0, 3, 6, 10].filter((t) => t < next).pop() ?? 0;
  return Math.max(0, Math.min(1, (xp - prev) / (next - prev)));
}
const xpTitle = (h) => {
  const next = nextXpTier(h.xp);
  return next ? `Expérience : ${h.xp} XP, prochain palier (point d'éveil) à ${next} XP` : `Expérience : ${h.xp} XP, Maîtrise atteinte`;
};

function HeroCard({ hero, active, hovered, side, onOpen }) {
  const pvPct = Math.max(0, (hero.pv / hero.stats.PV) * 100);
  // Éveil possible tout de suite, avec un point d'éveil du héros.
  const awakenXp = awakenOptions(hero).length > 0;
  const cls = [
    'hero-card', `team-${hero.team}`, side,
    active && 'active', hovered && 'hovered', hero.activated && !active && 'done', !hero.alive && 'dead',
    factionBgUrl(hero) && 'has-bg', awakenXp && 'can-awaken',
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} onClick={() => onOpen(hero.id)}
      title={awakenXp ? `${hero.nom} peut éveiller une compétence : ouvrir sa fiche` : `Fiche de ${hero.nom}`}
      style={bgStyle(hero)}>
      <span className="hc-portrait">
        <HeroPortrait hero={hero} />
        {hero.isCaptain && <span className="hc-star" title="Capitaine"><GameIcon name="ui/capitaine" size={18} fallback="★" /></span>}
        {!hero.alive && <span className="hc-ko">K.O.</span>}
      </span>
      <span className="hc-body">
        <span className="hc-name">{hero.nom}</span>
        <span className="hc-bar pv" title={`Points de vie : ${hero.pv} / ${hero.stats.PV}`}><i style={{ width: `${pvPct}%` }} /><b>{hero.pv}/{hero.stats.PV} PV</b></span>
        {hero.stats.ARM > 0 && (
          <span className="hc-bar arm" title={`Armure : ${hero.arm} / ${hero.stats.ARM} (absorbe les dégâts avant les PV)`}>
            <i style={{ width: `${(hero.arm / hero.stats.ARM) * 100}%` }} /><b>{hero.arm}/{hero.stats.ARM} Armure</b>
          </span>
        )}
        <span className="hc-res">
          {hero.stats.ARM > 0 && <span className="hc-arm" title="Armure"><StatIcon stat="armure" size={16} />{hero.arm}</span>}
          <span className="hc-xp" title={xpTitle(hero)}><StatIcon stat="xp" size={17} />{hero.xp}{nextXpTier(hero.xp) ? <small>/{nextXpTier(hero.xp)}</small> : null}</span>
        </span>
        <span className="hc-bar xp" title={xpTitle(hero)}><i style={{ width: `${xpProgress(hero.xp) * 100}%` }} /></span>
        <StatusChips hero={hero} />
      </span>
      {/* Appel à l'action sur toute la largeur de la carte, sous le portrait et les jauges. */}
      {awakenXp && <span className="hc-cta">✦ Éveiller une compétence</span>}
    </button>
  );
}

/**
 * Colonne d'équipe : un seul bloc par faction, centré verticalement — emblème de la faction en haut au milieu,
 * joueur, PE et orbes, puis les cartes des héros. `children` se range en bas de colonne (le journal, côté droit).
 */
/** Précision de règle d'une compétence (note du moteur) : écrite sous la description, avec une étiquette « Règle ». */
function SkillRule({ note }) {
  if (!note) return null;
  return (
    <p className="sk-rule">
      <span className="sk-rule-tag"><GameIcon name="ui/regle" size={12} fallback="⚙" /> Règle</span> {note}
    </p>
  );
}

export function TeamPanel({ game, team, side, hoveredId, onOpen, onOrbs, children }) {
  const heroes = teamHeroes(game, team);
  const emblem = factionEmblemUrl(heroes[0]?.faction);
  return (
    <div className={`team-panel ${side} team-${team} ${game.currentPlayer === team ? 'current' : ''}`}>
      <div className="tp-center">
        <section className={`team-block ${emblem ? 'has-emblem' : ''}`} aria-label={TEAM_LABEL[team]}>
          <span className="tb-beam" aria-hidden />
          {emblem && (
            <span className="tb-crest" aria-hidden>
              <span className="tb-crest-ring" />
              <img className="tb-emblem" src={emblem} alt="" draggable={false} />
            </span>
          )}
          <TeamGauge game={game} team={team} onOrbs={onOrbs} />
          {heroes.map((h) => (
            <HeroCard key={h.id} hero={h} side={side} active={h.id === game.activeHeroId} hovered={h.id === hoveredId} onOpen={onOpen} />
          ))}
        </section>
      </div>
      {children}
    </div>
  );
}

/** Icône de statistique pour un bonus/malus (les bonus de dégâts prennent l'icône d'attaque). */
const MOD_STAT = {
  ATT: 'att', TIR: 'tir', DEF: 'def', MOUV: 'mouv', CAC: 'cac', DIST: 'dist', SORT: 'sort', PE: 'pe',
  DMG_ONCE: 'att', DMG_EACH: 'att', ATTACKER_ATT: 'def', REROLL: 'att', SORT_ONCE: 'sort',
};

/** États au-dessus du personnage : icône, effet court dessous, détail au survol (ou au focus clavier). */
function StateBadges({ hero }) {
  const list = heroStatuses(hero);
  if (!list.length) return <p className="sheet-badges-none">Aucun état : ni bonus, ni malus.</p>;
  // Une ligne par état : icône dans un médaillon à la couleur du type, nom, puis effet et durée.
  const rows = list.map((st) => {
    const isMod = st.tone === 'buff' || st.tone === 'debuff';
    const title = st.name ?? (isMod ? st.short : st.label);
    const sub = st.tone === 'cond'
      ? [st.short, st.turns ? `${st.turns} tour${st.turns > 1 ? 's' : ''}` : 'jusqu\'à suppression'].join(' · ')
      : st.sub ?? (isMod ? [st.src, UNTIL_SHORT[st.until]].filter(Boolean).join(' · ') : st.short !== title ? st.short : st.detail);
    return { st, title, sub };
  });
  return (
    <ul className="state-rows" aria-label="États actifs">
      {rows.map(({ st, title, sub }) => (
        <li key={st.key} className={`sr sb-${st.tone}`} tabIndex={0}>
          <span className="sr-ico">
            {st.stat && MOD_STAT[st.stat]
              ? <><StatIcon stat={MOD_STAT[st.stat]} size={22} /><i className="sr-arrow">{st.icon}</i></>
              : st.iconKey ? <GameIcon name={st.iconKey} size={22} fallback={st.icon} /> : <span className="sb-emoji">{st.icon}</span>}
          </span>
          <b className="sr-name">{title}</b>
          {st.turns ? <em className="sr-turns">{st.turns}</em> : null}
          {/* Détail au survol (ou au focus clavier) : effet, durée, source, règle complète. */}
          <span className="sr-tip" role="tooltip">
            <b>{st.label}</b>
            {sub && <span className="sr-sub">{sub}</span>}
            {st.detail && st.detail !== sub && <span>{st.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Caractéristiques de la fiche : clé, nom, précision, et si la valeur est un nombre de dés (affichée « N 🎲 »,
 * comme dans les infobulles des actions). Les caractéristiques en dés viennent d'abord, à la suite. TIR n'apparaît que pour les héros qui tirent, SORT que pour ceux qui en ont.
 */
const STATS = [
  ['ATT', 'Attaque', 'au corps à corps', true],
  ['TIR', 'Tir', 'à distance', true],
  ['SORT', 'Sort', 'attaque magique', true],
  ['DEF', 'Défense', 'contre les attaques', true],
  ['MOUV', 'Mouvement', 'cases par déplacement'],
  ['CAC', 'Allonge', 'portée au corps à corps'],
  ['DIST', 'Portée', 'portée des tirs'],
];

/** Jauge avec icône : PV, armure, expérience. */
function Gauge({ stat, kind, value, max, title }) {
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 100;
  return (
    <div className={`gauge ${kind}`} title={title}>
      <StatIcon stat={stat} size={30} />
      <div className="gauge-track"><i style={{ width: `${pct}%` }} /><b>{value} / {max}</b></div>
    </div>
  );
}

/** Fiche en grand : personnage au centre, caractéristiques à gauche, compétences à droite. */
/**
 * `nav` (facultatif) : { prev, next } avec { nom, go } pour passer au héros voisin (flèches à côté du nom,
 * et touches ← → du clavier).
 */
export function HeroSheet({ hero, onClose, preview = false, onAwaken = null, nav = null }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      else if (e.key === 'ArrowLeft' && nav?.prev) { e.preventDefault(); nav.prev.go(); }
      else if (e.key === 'ArrowRight' && nav?.next) { e.preventDefault(); nav.next.go(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, nav]);
  if (!hero) return null;
  const nextTier = nextXpTier(hero.xp);
  const skills = hero.competences.map((c, i) => ({ c, i, def: skillDef(hero, i) }));
  const isPassive = ({ def }) => !def || def.manual || (def.passive && !def.activePassive);
  const passives = skills.filter(isPassive);
  const innate = innatePassives(hero.nom);
  const actives = skills.filter((sk) => !isPassive(sk));
  return (
    <div className="sheet-back" onClick={onClose}>
      {/* Flèches posées à cheval sur les bords gauche et droit de la fiche, à mi-hauteur (hors de la fiche,
          qui rogne son contenu). */}
      {nav && ['prev', 'next'].map((dir) => {
        const to = nav[dir];
        const label = dir === 'prev' ? 'Héros précédent' : 'Héros suivant';
        return (
          <button key={dir} type="button" className={`sheet-nav ${dir}`} disabled={!to}
            onClick={(e) => { e.stopPropagation(); to?.go(); }}
            aria-label={to ? `${label} : ${to.nom}` : label} title={to ? `${to.nom} (${dir === 'prev' ? '←' : '→'})` : undefined}>
            {dir === 'prev' ? '‹' : '›'}
          </button>
        );
      })}
      <div className={`hero-sheet team-${hero.team} ${factionBgUrl(hero) ? 'has-bg' : ''}`} style={bgStyle(hero)}
        onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <header className="sheet-head">
          {!preview && (
            <div className="sheet-head-states">
              <h4>États actifs</h4>
              <StateBadges hero={hero} />
            </div>
          )}
          <div className="sheet-head-main">
            <div className="sheet-banner">
              {hero.isCaptain && <span className="sheet-seal" title="Capitaine"><GameIcon name="ui/capitaine" size={22} fallback="★" /></span>}
              <h2>{hero.nom}</h2>
            </div>
            <div className="sheet-sub">
              {hero.isCaptain && <b className="sheet-captain">Capitaine · </b>}
              {hero.role} · {hero.faction} · <span className="sheet-team">{TEAM_LABEL[hero.team]}</span>
            </div>
          </div>
        </header>

        <section className="sheet-left">
          <div className="sheet-vitals">
            <Gauge stat="pv" kind="pv" value={hero.pv} max={hero.stats.PV} title="Points de vie" />
            {hero.stats.ARM > 0 && <Gauge stat="armure" kind="arm" value={hero.arm} max={hero.stats.ARM} title="Armure : absorbe les dégâts avant les PV" />}
          </div>
          <ul className="sheet-stats">
            {STATS.filter(([k]) => (k !== 'SORT' || hero.stats.SORT > 0) && (k !== 'TIR' || hero.stats.TIR > 0)).map(([k, label, hint, dice]) => {
              const v = effStat(hero, k), base = baseStat(hero, k);
              return (
                <li key={k} className={`sheet-stat ${v > base ? 'bonus' : v < base ? 'malus' : ''}`}>
                  <StatIcon stat={k} size={28} />
                  <span className="ss-label"><b>{label}</b><small>{hint}</small></span>
                  <span className={`ss-val ${dice ? 'dice' : ''}`} title={dice ? `${v} dé${v > 1 ? 's' : ''}` : undefined}>
                    {v !== base && <small title="Valeur de base">{base}</small>}{v}
                    {dice && <GameIcon name="ui/des" size={22} fallback="🎲" />}
                  </span>
                </li>
              );
            })}
          </ul>
          {!preview && (
            <>
              <Gauge stat="xp" kind="xp" value={hero.xp} max={nextTier ?? hero.xp}
                title={nextTier ? `Expérience : prochain palier à ${nextTier} XP` : 'Expérience : palier maximum atteint'} />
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
          {passives.length + innate.length > 0 && (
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
                      </div>
                      <p><RichText text={c.description} /></p>
                      <SkillRule note={def?.note} />
                    </div>
                  </li>
                ))}
                {innate.map((p) => (
                  <li key={p.id} className="passive-row">
                    <SkillIcon url={iconUrl(`${slug(hero.faction)}/${slug(hero.nom)}-${p.id}`)} category="passive" glyph={p.glyph} size={34} />
                    <div>
                      <div className="pr-head">
                        <b>{p.nom}</b>
                        <em>Se déclenche seul</em>
                      </div>
                      <p><RichText text={p.description} /></p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
          {/* Seulement si un point peut vraiment éveiller une compétence verrouillée. */}
          {!preview && hero.awaken?.length > 0 && awakenOptions(hero).length > 0 && (
            <div className="awaken-banner">
              <b>Éveil disponible</b>
              <span>{hero.awaken.length} point{hero.awaken.length > 1 ? 's' : ''} : rang {Math.max(...hero.awaken) === 3 ? 'II ou III' : 'II'} — choisissez une compétence verrouillée.</span>
            </div>
          )}
          {[1, 2, 3].map((rank) => {
            const list = actives.filter(({ c }) => skillRank(c) === rank);
            if (!list.length) return null;
            return (
              <div key={rank} className={`rank-group rank-${rank}`}>
                <h3>Rang {RANK_LABEL[rank - 1]} · {['De base', 'Avancé', 'Ultime'][rank - 1]}</h3>
                <ul className="skill-list">
                  {list.map(({ c, i, def }) => {
                    const cat = skillCategory(def);
                    const locked = hero.unlocked && !hero.unlocked.includes(i);
                    const byXp = locked && hero.awaken?.some((max) => max >= rank);
                    return (
                      <li key={c.nom} className={`skill-row ${locked ? 'locked' : ''}`} style={{ '--cat': CATEGORY_STYLE[cat].bg }}>
                        <span className="sr-icon">
                          <SkillIcon url={skillIconUrl(hero, i)} category={cat} size={44} />
                          {locked && <LockIcon size={22} className="sr-lock" />}
                        </span>
                        <div>
                          <div className="sr-head">
                            <b>{c.nom}</b>
                            <span className="sc-tag">{CATEGORY_STYLE[cat].label}</span>
                            <em>{def?.activePassive ? 'Gratuit · 1/tour' : c.pe}</em>
                          </div>
                          <p><RichText text={c.description} /></p>
                          <SkillRule note={def?.note} />
                          {locked && (
                            <div className="sr-unlock">
                              {!preview && onAwaken && byXp && (
                                <button type="button" className="btn primary awaken-btn" onClick={() => onAwaken(i)}>Éveiller (point d'éveil)</button>
                              )}
                              {!byXp || preview || !onAwaken ? <small>Verrouillée : {unlockHint(rank)}.</small> : null}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
