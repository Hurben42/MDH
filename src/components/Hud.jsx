/**
 * Éléments d'interface de l'arène (frise des tours, barre de sorts, infobulles, fenêtres).
 * Purement présentatifs : ils lisent l'état du moteur et remontent des intentions.
 */
import { useState } from 'react';
import { roleIcon, TEAM_LABEL, CONDITION_STYLE } from '../ui/constants';
import { getHero, activeHero, teamHeroes, OTHER, CONDITIONS, TEAM_PE, effStat } from '../engine/game';

const XP_TIERS = [3, 6, 10];

/** Texte des cartes : **gras** → <b>. */
export const RichText = ({ text }) => (
  <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}</>
);

export function Portrait({ hero, size = 44, onClick, title }) {
  const pct = Math.round((hero.pv / hero.stats.PV) * 100);
  return (
    <button type="button" className={`portrait team-${hero.team} ${hero.alive ? '' : 'dead'}`}
      style={{ '--size': `${size}px`, '--pv': `${pct}%` }} onClick={onClick} title={title ?? hero.nom}>
      <span className="portrait-icon">{hero.alive ? roleIcon(hero.role) : '☠'}</span>
      {hero.isCaptain && <span className="portrait-star">★</span>}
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
        <span className="tg-orbs" title="Orbes d'équipe (améliorations)">◆ {game.orbs[team]}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panneau d'informations du héros survolé / actif
// ---------------------------------------------------------------------------

export function HeroInfo({ hero, preview }) {
  if (!hero) return null;
  const nextTier = XP_TIERS.find((t) => hero.xp < t);
  return (
    <div className={`hero-info team-${hero.team}`}>
      <div className="hi-head">
        <Portrait hero={hero} size={48} />
        <div>
          <div className="hi-name">{hero.nom}{hero.isCaptain && <span className="hi-cap">Capitaine</span>}</div>
          <div className="hi-sub">{hero.role} · {hero.faction} · {TEAM_LABEL[hero.team]}</div>
        </div>
      </div>
      <Bar value={hero.pv} max={hero.stats.PV} kind="pv" label="PV" />
      {hero.stats.ARM > 0 && <Bar value={hero.arm} max={hero.stats.ARM} kind="arm" label="Armure" />}
      <div className="hi-stats">
        <Stat icon="⚔" label="ATT" v={effStat(hero, 'ATT')} base={hero.stats.ATT} />
        <Stat icon="🛡" label="DEF" v={effStat(hero, 'DEF')} base={hero.stats.DEF} />
        <Stat icon="👣" label="MOUV" v={effStat(hero, 'MOUV')} base={hero.stats.MOUV} />
        <Stat icon="↔" label="CàC" v={effStat(hero, 'CAC')} base={hero.stats.CAC} />
        <Stat icon="🎯" label="DIST" v={effStat(hero, 'DIST')} base={hero.stats.DIST} />
        <Stat icon="⚡" label="PE" v={hero.stats.PE} />
      </div>
      <div className="hi-tags">
        {hero.conditions.map((c) => (
          <span key={c.nom} className="chip cond" title={CONDITIONS[c.nom]?.removable ? 'Supprimable pour 1 PE en fin de tour' : 'Ne peut pas être supprimée'}>
            {CONDITION_STYLE[c.nom]?.icon} {c.nom}{c.turns ? ` (${c.turns})` : ''}
          </span>
        ))}
        {hero.engagedWith.length > 0 && <span className="chip warn">⚔️ Engagé au CàC</span>}
        {hero.invisible && <span className="chip invis">Invisible</span>}
        {hero.mods.map((m, i) => (
          <span key={i} className={`chip ${m.v > 0 ? 'buff' : 'debuff'}`} title={`${m.src ?? ''} · ${UNTIL[m.until] ?? ''}`}>
            {m.v > 0 ? '+' : ''}{m.v} {STAT_LABEL[m.stat] ?? m.stat}{m.scope ? (m.scope === 'ranged' ? ' (dist.)' : ' (CàC)') : ''}
          </span>
        ))}
        {hero.nextAttack && <span className="chip buff" title="Prochaine attaque">⚡ Prochaine attaque{nextLabel(hero.nextAttack)}</span>}
        <span className="chip xp">{hero.xp} XP{nextTier ? ` / ${nextTier}` : ' · max'}</span>
        {!hero.alive && <span className="chip dead">Hors combat</span>}
      </div>
      {preview && (
        <div className="hi-preview">
          <div className="hi-preview-title">{preview.kind === 'melee' ? '⚔ Attaque au CàC' : '🎯 Attaque à distance'}</div>
          <div>{preview.att} dés ATT contre {preview.def} dés DEF{preview.ignoreArmor && ' · armure ignorée'}</div>
          <div className="hi-odds">
            <span>~{preview.expected.toFixed(1)} PV perdus</span>
            {preview.expectedDamage - preview.expected > 0.05 && (
              <span className="muted">🛡 ~{(preview.expectedDamage - preview.expected).toFixed(1)}</span>
            )}
            <span className={preview.killChance > 0.5 ? 'hot' : ''}>{Math.round(preview.killChance * 100)} % de K.O.</span>
          </div>
        </div>
      )}
    </div>
  );
}

const STAT_LABEL = { DMG_ONCE: 'DMG', DMG_EACH: 'DMG/dé', ATTACKER_ATT: 'ATT adverse', REROLL: 'relance', CAC: 'CàC' };
const UNTIL = { tdj: 'jusqu\'à la fin du tour', next: 'jusqu\'à la fin de sa prochaine activation', activation: 'pendant cette activation' };
const nextLabel = (n) => [n.att && ` +${n.att}D ATT`, n.dmgOnce && ` +${n.dmgOnce} DMG`, n.dmgEach && ` +${n.dmgEach} DMG/dé`, n.conds?.length && ` ${n.conds.join(', ')}`]
  .filter(Boolean).join(' ·');

const Stat = ({ icon, label, v, base }) => (
  <div className={`stat ${base !== undefined && v < base ? 'malus' : ''} ${base !== undefined && v > base ? 'bonus' : ''}`}>
    <span className="stat-icon">{icon}</span><span className="stat-label">{label}</span><b>{v}</b>
  </div>
);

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
export function ActionBar({ game, hero, options, slots, onSlot, onEnd, timer, placement }) {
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
      <div className="ab-hero">
        <Portrait hero={hero} size={52} />
        <div className="ab-res">
          <div className="ab-name">{hero.nom}</div>
          <div className="ab-counters">
            <span className="counter pe" title="PE encore dépensables par ce héros">⚡ {options.peLeft}</span>
            <span className="counter mv" title="Cases de déplacement restantes">👣 {mouv}</span>
            <span className="counter hp" title="Points de vie">♥ {hero.pv}</span>
          </div>
        </div>
      </div>
      <div className="ab-slots">
        {slots.map((s, i) => (
          <button key={s.id} type="button"
            className={`slot ${s.selected ? 'selected' : ''} ${s.passive ? 'passive' : ''} ${s.manual ? 'manual' : ''} ${s.used ? 'used' : ''} ${s.enabled || s.passive ? '' : 'off'}`}
            aria-disabled={!s.enabled} onClick={() => onSlot(s)}
            onMouseEnter={() => setTip(s)} onMouseLeave={() => setTip(null)}>
            <span className="slot-key">{i + 1}</span>
            <span className="slot-icon">{s.icon}</span>
            <span className="slot-name">{s.name}</span>
            <span className="slot-cost">{s.cost}</span>
          </button>
        ))}
      </div>
      {tip && (
        <div className="slot-tip">
          <b>{tip.name}</b> <em>{tip.cost}</em>
          <span><RichText text={tip.desc} /></span>
          {tip.note && <span className="tip-note">⚙ {tip.note}</span>}
          {tip.passive && <span className="soon-tag">{tip.used ? 'Déjà déclenchée ce tour.' : 'Passive : se déclenche automatiquement.'}</span>}
          {tip.reason && <span className="tip-reason">{tip.reason}</span>}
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

const faceClass = (v, kind) => {
  if (kind === 'atk') return v === 6 ? 'crit' : v >= 4 ? 'hit' : 'miss';
  return v >= 4 ? (v === 6 ? 'crit def' : 'def') : 'miss';
};
export const Die = ({ v, cls }) => <span className={`die ${cls}`}>{v}</span>;

export function DicePanel({ game }) {
  const ev = game.lastEvent;
  if (!ev || !['attack', 'heal', 'run', 'skill', 'dodge'].includes(ev.type)) return null;
  const who = getHero(game, ev.heroId);
  const target = ev.targetId && getHero(game, ev.targetId);
  return (
    <div className="dice-panel" key={game.log.length}>
      {ev.type === 'run' && <div><b>{who.nom}</b> court : MOUV + <Die v={ev.die} cls="hit" /></div>}
      {ev.type === 'dodge' && <div><b>{target.nom}</b> esquive l'attaque de <b>{who.nom}</b> : <Die v={ev.die} cls="def" /></div>}
      {ev.type === 'skill' && (
        <>
          <div className="dice-title"><b className={`team-${who.team}`}>{who.nom}</b> ✸ <b>{ev.name}</b>{target && <> → <b className={`team-${target.team}`}>{target.nom}</b></>}</div>
          {ev.precision != null && (
            <div className="dice-row"><span>Précision</span><Die v={ev.precision} cls={ev.precision >= 3 ? 'hit' : 'miss'} />
              <em className="muted">{ev.deviation ? `dévie de ${ev.deviation.dist} case(s)` : 'dans le mille'}</em></div>
          )}
        </>
      )}
      {ev.type === 'attack' && (
        <>
          <div className="dice-title"><b className={`team-${who.team}`}>{who.nom}</b> {ev.kind === 'melee' ? '⚔' : '🎯'} <b className={`team-${target.team}`}>{target.nom}</b></div>
          <div className="dice-row"><span>Attaque</span>{ev.atkDice.map((v, i) => <Die key={i} v={v} cls={faceClass(v, 'atk')} />)}</div>
          <div className="dice-row"><span>Défense</span>{ev.defDice.length ? ev.defDice.map((v, i) => <Die key={i} v={v} cls={faceClass(v, 'def')} />) : <em className="muted">aucun dé</em>}</div>
          <div className="dice-result">
            {ev.hits} touche(s) − {ev.blocks} parade(s) + {ev.crits} critique(s){ev.bonus > 0 && <> + {ev.bonus} bonus</>} = <b>{ev.damage}</b>
            {ev.absorbed > 0 && <> · 🛡 {ev.absorbed}</>} · <b className="loss">−{ev.pvLoss} PV</b>
          </div>
        </>
      )}
      {ev.type === 'heal' && (
        <>
          <div className="dice-title"><b>{who.nom}</b> 🌿 <b>{target.nom}</b></div>
          <div className="dice-row"><span>Lanceur</span>{ev.casterDice.map((v, i) => <Die key={i} v={v} cls={v === 6 ? 'crit' : v >= who.heal.threshold ? 'hit' : 'miss'} />)}</div>
          <div className="dice-row"><span>Receveur</span>{ev.receiverDice.length ? ev.receiverDice.map((v, i) => <Die key={i} v={v} cls={v >= 4 ? 'def' : 'miss'} />) : <em className="muted">—</em>}</div>
          <div className="dice-result"><b className="gain">+{ev.healed} PV</b></div>
        </>
      )}
    </div>
  );
}

export function VariantPicker({ def, onPick, onCancel }) {
  return (
    <div className="variant-picker">
      <div className="vp-title">{def.comp.nom} : choisissez</div>
      {def.variants.map((v, i) => (
        <button key={i} type="button" className="btn" onClick={() => onPick(i)}>{i + 1}) {v.label}</button>
      ))}
      <button type="button" className="btn ghost" onClick={onCancel}>Annuler</button>
    </div>
  );
}

export function CombatLog({ entries, open, onToggle }) {
  return (
    <div className={`combat-log ${open ? 'open' : ''}`}>
      <button type="button" className="log-toggle" onClick={onToggle}>Journal {open ? '▾' : '▴'}</button>
      {open && (
        <div className="log-body">
          {entries.slice(-40).map((e, i) => <div key={i} className={`log-${e.kind}`}>{e.text}</div>)}
        </div>
      )}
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
        <button type="button" className="btn primary" onClick={() => dispatch({ type: 'ROLL_INITIATIVE' })}>🎲 Lancer les dés</button>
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
  if (game.phase === 'CLEANUP') {
    const afflicted = game.heroes.filter((h) => h.alive && h.conditions.some((c) => CONDITIONS[c.nom]?.removable));
    return (
      <Modal title={`Fin du tour ${game.tdj}`}>
        <p>Les PE restants peuvent supprimer un malus (1 PE chacun). Les autres sont perdus.</p>
        {afflicted.map((h) => (
          <div key={h.id} className="cleanse-row">
            <b className={`team-${h.team}`}>{h.nom}</b>
            {h.conditions.filter((c) => CONDITIONS[c.nom]?.removable).map((c) => (
              <button type="button" key={c.nom} className="btn" disabled={game.pe[h.team] < 1}
                onClick={() => dispatch({ type: 'CLEANSE', heroId: h.id, condition: c.nom })}>
                Retirer {c.nom} · 1 PE (reste {game.pe[h.team]})
              </button>
            ))}
          </div>
        ))}
        <button type="button" className="btn primary" onClick={() => dispatch({ type: 'END_TDJ' })}>Appliquer les malus et continuer</button>
      </Modal>
    );
  }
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
              <span>◆ {game.orbs[t]} orbes</span>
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

const Modal = ({ title, children }) => (
  <div className="modal-back">
    <div className="modal-box">
      <h2>{title}</h2>
      {children}
    </div>
  </div>
);
