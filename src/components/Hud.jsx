/**
 * Éléments d'interface de l'arène (frise des tours, barre de sorts, infobulles, fenêtres).
 * Purement présentatifs : ils lisent l'état du moteur et remontent des intentions.
 */
import { useState } from 'react';
import { roleIcon, TEAM_LABEL } from '../ui/constants';
import SkillIcon from './SkillIcon';
import StatIcon from './StatIcon';
import { factionEmblemUrl, heroImageUrl } from './sprites';
import { CATEGORY_STYLE, heroStatuses } from '../ui/heroUi';
import { getHero, activeHero, teamHeroes, OTHER, CONDITIONS, TEAM_PE } from '../engine/game';
import GameIcon, { LockIcon } from './GameIcon';

/** Texte des cartes : **gras** → <b>. */
export const RichText = ({ text }) => (
  <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</>
);

export function Portrait({ hero, size = 44, onClick, title }) {
  const pct = Math.round((hero.pv / hero.stats.PV) * 100);
  return (
    <button type="button" className={`portrait team-${hero.team} ${hero.alive ? '' : 'dead'}`}
      style={{ '--size': `${size}px`, '--pv': `${pct}%` }} onClick={onClick} title={title ?? hero.nom}>
      {heroImageUrl(hero)
        ? <span className="portrait-face"><img src={heroImageUrl(hero)} alt="" draggable={false} /></span>
        : <span className="portrait-icon">{hero.alive ? roleIcon(hero.role) : <GameIcon name="ui/ko" size={size * 0.55} fallback="☠" />}</span>}
      {hero.isCaptain && <span className="portrait-star"><GameIcon name="ui/capitaine" size={16} fallback="★" /></span>}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Frise des tours (ordre d'activation)
// ---------------------------------------------------------------------------

function timeline(game) {
  const alive = (h) => h.alive;
  if (game.phase !== 'BATTLE' && game.phase !== 'CLEANUP') {
    const a = teamHeroes(game, 'A'), b = teamHeroes(game, 'B');
    return Array.from({ length: 3 }, (_, i) => [a[i], b[i]]).flat().filter(Boolean).map((h) => ({ h, state: 'wait' }));
  }
  const done = game.activations.map((id) => getHero(game, id)).filter(alive).map((h) => ({ h, state: 'done' }));
  const active = activeHero(game);
  const rest = {
    A: teamHeroes(game, 'A').filter((h) => h.alive && !h.activated && h.id !== active?.id),
    B: teamHeroes(game, 'B').filter((h) => h.alive && !h.activated && h.id !== active?.id),
  };
  // Les activations alternent : on montre les héros restants dans l'ordre des équipes.
  let team = active ? OTHER[game.currentPlayer] : game.currentPlayer;
  const upcoming = [];
  while (rest.A.length || rest.B.length) {
    if (!rest[team].length) team = OTHER[team];
    upcoming.push({ h: rest[team].shift(), state: 'next' });
    team = OTHER[team];
  }
  const dead = game.heroes.filter((h) => !h.alive).map((h) => ({ h, state: 'dead' }));
  return [...done, ...(active ? [{ h: active, state: 'active' }] : []), ...upcoming, ...dead];
}

export function Timeline({ game, onPick, onInspect }) {
  return (
    <div className="timeline">
      <div className="timeline-tdj">
        <span>Tour</span><b>{game.tdj || '–'}</b>
      </div>
      {timeline(game).map(({ h, state }) => (
        <div key={h.id} className={`tl-item ${state}`} onMouseEnter={() => onInspect(h.id)} onMouseLeave={() => onInspect(null)}>
          <Portrait hero={h} size={state === 'active' ? 54 : 42} onClick={() => onPick(h)}
            title={`${h.nom} — ${h.pv}/${h.stats.PV} PV${state === 'done' ? ' (activé)' : ''}`} />
          <span className="tl-name">{h.nom}</span>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Réserves de PE des deux joueurs
// ---------------------------------------------------------------------------

export function TeamGauge({ game, team }) {
  const current = game.currentPlayer === team && game.phase !== 'END';
  return (
    <div className={`team-gauge team-${team} ${current ? 'current' : ''}`}>
      <div className="tg-name">{TEAM_LABEL[team]}{current && <span className="tg-turn">à jouer</span>}</div>
      <div className="tg-row">
        <div className="pe-pips" title="Points d'énergie de l'équipe pour ce tour">
          {Array.from({ length: TEAM_PE }, (_, i) => <i key={i} className={i < game.pe[team] ? 'full' : ''} />)}
        </div>
        <span className="tg-pe">{game.pe[team]} PE</span>
        <span className="tg-orbs" title="Orbes d'équipe (améliorations)"><GameIcon name="ui/orbe" size={16} fallback="◆" /> {game.orbs[team]}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Aperçu de l'attaque sur l'ennemi survolé
// ---------------------------------------------------------------------------

export function AttackPreview({ preview, target }) {
  if (!preview || !target) return null;
  return (
    <div className="attack-preview">
      <span>{preview.kind === 'melee' ? '⚔' : '🎯'} <b>{target.nom}</b></span>
      <span>{preview.att} dés ATT contre {preview.def} DEF{preview.ignoreArmor && ' · armure ignorée'}</span>
      <b>~{preview.expected.toFixed(1)} PV</b>
      <b className={preview.killChance > 0.5 ? 'hot' : ''}>{Math.round(preview.killChance * 100)} % de K.O.</b>
    </div>
  );
}

export function Bar({ value, max, kind, label }) {
  return (
    <div className={`bar ${kind}`}>
      <div className="bar-fill" style={{ width: `${(value / max) * 100}%` }} />
      <span>{label} {value} / {max}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Barre d'actions façon « barre de sorts »
// ---------------------------------------------------------------------------

/**
 * slots : [{ id, icon, name, cost, enabled, selected, desc, soon }]
 */
export function ActionBar({ game, hero, options, slots, onSlot, onEnd, timer, placement, onPreview }) {
  const [tip, setTip] = useState(null);
  if (placement) {
    return (
      <div className="action-bar">
        <div className="ab-hero">
          <div className="ab-title">Placement</div>
          <div className="muted small">{TEAM_LABEL[game.currentPlayer]} : choisissez un héros puis une case colorée.</div>
        </div>
        <div className="ab-slots">
          {placement.heroes.map((h) => (
            <button key={h.id} type="button" className={`slot ${h.id === placement.selectedId ? 'selected' : ''}`}
              disabled={h.placed} onClick={() => placement.onSelect(h.id)}>
              <span className="slot-icon">{roleIcon(h.role)}</span>
              <span className="slot-name">{h.nom}</span>
              {h.placed && <span className="slot-cost">placé</span>}
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (!hero) {
    return (
      <div className="action-bar">
        <div className="ab-hero">
          <div className="ab-title">{TEAM_LABEL[game.currentPlayer]}</div>
          <div className="muted small">Choisissez un héros à activer (sur la carte ou dans la frise).</div>
        </div>
        {timer}
      </div>
    );
  }
  const mouv = options.mouvLeft;
  return (
    <div className="action-bar">
      <div className={`ab-hero ${heroImageUrl(hero) ? 'has-bust' : ''}`}>
        {heroImageUrl(hero)
          ? (
            // Le héros entier, debout dans la barre : le haut du corps dépasse du cadre.
            <div className="ab-bust" aria-hidden="true">
              <img src={heroImageUrl(hero)} alt="" draggable={false} />
            </div>
          )
          : <Portrait hero={hero} size={52} />}
        <div className="ab-res">
          <div className="ab-name">{hero.nom}</div>
          <div className="ab-counters">
            <span className="counter pe" title="PE encore dépensables par ce héros"><StatIcon stat="pe" size={16} />{options.peLeft}</span>
            <span className="counter mv" title="Cases de déplacement restantes"><StatIcon stat="mouv" size={16} />{mouv}</span>
            <span className="counter hp" title="Points de vie"><StatIcon stat="pv" size={16} />{hero.pv}</span>
          </div>
        </div>
      </div>
      <div className="ab-slots">
        {slots.map((s, i) => (
          <button key={s.id} type="button"
            className={`slot ${s.selected ? 'selected' : ''} ${s.passive ? 'passive' : ''} ${s.manual ? 'manual' : ''} ${s.used ? 'used' : ''} ${s.locked ? 'locked' : ''} ${s.enabled || s.passive ? '' : 'off'}`}
            aria-disabled={!s.enabled} aria-label={s.name} onClick={() => onSlot(s)}
            onMouseEnter={() => { setTip(s); onPreview?.(s); }} onMouseLeave={() => { setTip(null); onPreview?.(null); }}>
            <span className="slot-key">{i + 1}</span>
            <SkillIcon url={s.iconUrl} category={s.category} glyph={s.icon} size={46} title="" />
            {s.locked && <LockIcon size={20} className="slot-lock" />}
            <span className="slot-cost">{s.locked ? `Rang ${['I', 'II', 'III'][s.rank - 1]}` : s.used ? 'Utilisée' : s.passive ? 'Passif' : s.cost}</span>
          </button>
        ))}
      </div>
      {tip && (
        <div className="slot-tip" style={{ '--cat': CATEGORY_STYLE[tip.category]?.bg }}>
          <div className="tip-head">
            <SkillIcon url={tip.iconUrl} category={tip.category} glyph={tip.icon} size={44} title="" />
            <div>
              <div className="tip-name">{tip.name}</div>
              <div className="tip-tags">
                <span className="tip-cat">{CATEGORY_STYLE[tip.category]?.label}</span>
                {!tip.passive && <span className="tip-cost">{tip.cost}</span>}
              </div>
            </div>
          </div>
          <p className="tip-desc"><RichText text={tip.desc} /></p>
          {tip.note && <p className="tip-note"><GameIcon name="ui/regle" size={14} fallback="⚙" /> {tip.note}</p>}
          {tip.passive && <p className="tip-foot">{tip.used ? 'Déjà déclenchée ce tour.' : 'Se déclenche automatiquement.'}</p>}
          {tip.reason && <p className="tip-reason">⛔ {tip.reason}</p>}
        </div>
      )}
      <div className="ab-end">
        {timer}
        <button type="button" className="end-btn" onClick={onEnd}>Fin d'activation<small>Espace</small></button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dés du dernier jet
// ---------------------------------------------------------------------------

export const Die = ({ v, cls }) => <span className={`die ${cls}`}>{v}</span>;

export function VariantPicker({ def, onPick, onCancel }) {
  return (
    <div className="variant-picker">
      <div className="vp-title">{def.comp.nom} : choisissez</div>
      {def.variants.map((v, i) => (
        <button key={i} type="button" className="btn" onClick={() => onPick(i)}>{v.label}</button>
      ))}
      <button type="button" className="btn ghost" onClick={onCancel}>Annuler</button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fenêtres de phase
// ---------------------------------------------------------------------------

export function PhaseOverlay({ game, dispatch, onExit }) {
  if (game.phase === 'INITIATIVE') {
    return (
      <Modal title="Initiative">
        <p>Chaque joueur lance 2D6. Le plus haut score choisit qui commence (égalité : on relance).</p>
        <button type="button" className="btn primary" onClick={() => dispatch({ type: 'ROLL_INITIATIVE' })}><GameIcon name="ui/des" size={20} fallback="🎲" /> Lancer les dés</button>
      </Modal>
    );
  }
  if (game.phase === 'CHOOSE_FIRST') {
    const { A, B, winner, rerolls } = game.initiative;
    return (
      <Modal title="Initiative">
        <div className="init-dice">
          {['A', 'B'].map((t) => {
            const d = t === 'A' ? A : B;
            return (
              <div key={t} className={`team-${t} ${winner === t ? 'win' : ''}`}>
                <span>{TEAM_LABEL[t]}</span>
                <div>{d.map((v, i) => <Die key={i} v={v} cls="hit" />)}</div>
                <b>{d[0] + d[1]}</b>
              </div>
            );
          })}
        </div>
        {rerolls > 0 && <p className="muted">{rerolls} relance(s) pour égalité.</p>}
        <p><b className={`team-${winner}`}>{TEAM_LABEL[winner]}</b> gagne l'initiative. Qui commence ?</p>
        <div className="modal-actions">
          <button type="button" className="btn primary" onClick={() => dispatch({ type: 'CHOOSE_FIRST', startFirst: true })}>Je commence</button>
          <button type="button" className="btn" onClick={() => dispatch({ type: 'CHOOSE_FIRST', startFirst: false })}>L'adversaire commence</button>
        </div>
      </Modal>
    );
  }
  if (game.phase === 'CLEANUP') return <CleanupModal game={game} dispatch={dispatch} />;
  if (game.phase === 'END') {
    const stats = (t) => teamHeroes(game, t).filter((h) => h.alive).length;
    return (
      <Modal title={game.winner ? `Victoire du ${TEAM_LABEL[game.winner]} !` : 'Égalité'} wide>
        <p>Partie terminée au tour {game.tdj}.</p>
        <div className="end-stats">
          {['A', 'B'].map((t) => (
            <div key={t} className={`team-${t}`}>
              <b>{TEAM_LABEL[t]}</b>
              <span>{stats(t)} héros debout</span>
              <span><GameIcon name="ui/orbe" size={16} fallback="◆" /> {game.orbs[t]} orbes</span>
              <span>{teamHeroes(game, t).reduce((n, h) => n + h.xp, 0)} XP</span>
            </div>
          ))}
        </div>
        <button type="button" className="btn primary" onClick={onExit}>Nouvelle partie</button>
      </Modal>
    );
  }
  return null;
}

const Modal = ({ title, children, className = '' }) => (
  <div className="modal-back">
    <div className={`modal-box ${className}`}>
      <h2>{title}</h2>
      {children}
    </div>
  </div>
);

/**
 * Fin du tour : chaque équipe peut dépenser ses PE restants pour retirer un malus (1 PE chacun).
 * Par équipe : PE restants, puis chaque héros touché avec ses malus (icône, effet, bouton « Retirer »).
 */
function CleanupModal({ game, dispatch }) {
  const removable = (h) => heroStatuses(h).filter((st) => st.tone === 'cond' && CONDITIONS[st.name]?.removable);
  const dot = (h) => h.conditions.reduce((n, c) => n + (CONDITIONS[c.nom]?.dot ?? 0), 0);
  return (
    <Modal title={`Fin du tour ${game.tdj}`} className="cleanup-modal">
      <p className="cu-intro">
        Les malus de dégâts s'appliquent maintenant. Chaque équipe peut dépenser ses <b>PE restants</b> pour en retirer
        (<b>1 PE</b> par malus) ; les PE non utilisés sont perdus.
      </p>
      <div className="cu-teams">
        {['A', 'B'].map((team) => {
          const heroes = game.heroes.filter((h) => h.team === team && h.alive && removable(h).length);
          const faction = game.heroes.find((h) => h.team === team)?.faction;
          const pe = game.pe[team];
          return (
            <section key={team} className={`cu-team team-${team}`}>
              <header>
                {factionEmblemUrl(faction) && <img className="cu-emblem" src={factionEmblemUrl(faction)} alt="" />}
                <b>{TEAM_LABEL[team]}</b>
                <span className="cu-pe" title="PE restants de l'équipe">
                  {Array.from({ length: TEAM_PE }, (_, i) => <i key={i} className={i < pe ? 'full' : ''} />)}
                  <em><StatIcon stat="pe" size={16} />{pe} PE</em>
                </span>
              </header>
              {heroes.length === 0 && <p className="cu-none">Aucun malus à retirer.</p>}
              {heroes.map((h) => (
                <div key={h.id} className="cu-hero">
                  <div className="cu-who">
                    {heroImageUrl(h) ? <img src={heroImageUrl(h)} alt="" /> : <span>{roleIcon(h.role)}</span>}
                    <div>
                      <b>{h.nom}</b>
                      <small><StatIcon stat="pv" size={13} />{h.pv}/{h.stats.PV} PV{dot(h) ? <em> · −{dot(h)} PV à la fin du tour</em> : null}</small>
                    </div>
                  </div>
                  <ul className="cu-conds">
                    {removable(h).map((st) => (
                      <li key={st.key} title={st.detail}>
                        <GameIcon name={st.iconKey} size={30} fallback={st.icon} />
                        <span><b>{st.name}</b><small>{st.short}</small></span>
                        <button type="button" className="btn cu-btn" disabled={pe < 1}
                          onClick={() => dispatch({ type: 'CLEANSE', heroId: h.id, condition: st.name })}>
                          Retirer · 1 <StatIcon stat="pe" size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          );
        })}
      </div>
      <button type="button" className="btn primary cu-go" onClick={() => dispatch({ type: 'END_TDJ' })}>Appliquer les malus et continuer</button>
    </Modal>
  );
}
