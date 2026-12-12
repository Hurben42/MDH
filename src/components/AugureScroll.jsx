/**
 * Sanctuaire des augures (Scribs) : le Rouleau des augures, sous la frise des tours, et l'annonce du présage.
 *
 * - AugureScroll : le papyrus (augure-rouleau.webp, poignée bleue à gauche, rouge à droite), une croix sur le cercle du
 *   cran de l'augure, le présage qui frappera au début du tour suivant et celui d'après, en filigrane.
 * - AugureModal : au début de chaque tour (dès le 2), le présage du tour d'avant frappe le camp du côté duquel plane
 *   l'augure ; à sa fermeture, l'effet s'applique (AUGURE_OMEN).
 * Images des présages : src/assets/tiles/scribs/presage-<id>.webp (ibis, aigle, serpent, vautours) si elles existent.
 */
import { useCallback, useEffect, useState } from 'react';
import { OMENS, AUGURE_NAME, PYLON_COST, augureSide } from '../engine/game';
import './level.css';
import './augure.css';

const files = import.meta.glob('../assets/tiles/scribs/{augure-rouleau,augure-vol,augure-annonce,presage-*}.webp', { eager: true, query: '?url', import: 'default' });
const art = (name) => files[`../assets/tiles/scribs/${name}.webp`];
const META = import.meta.glob('../assets/tiles/scribs/augure-anim.json', { eager: true, import: 'default' })['../assets/tiles/scribs/augure-anim.json'];
const SLOTS = META?.rouleau?.slots ?? [-3, -2, -1, 0, 1, 2, 3].map((pos) => ({ pos, x: 0.5 + pos * 0.1, y: 0.52 }));
const CAMP = { A: 'bleu', B: 'rouge' };

/** Le présage, en une ligne : son nom, et son effet au cran `n` (ou sa nature, sans cran). */
function OmenChip({ id, n, next = false }) {
  const o = OMENS[id];
  if (!o) return null;
  const img = art(`presage-${id}`);
  return (
    <span className={`ag-omen ${o.bonus ? 'bonus' : 'malus'} ${next ? 'next' : ''}`}
      title={`${o.nom} (${o.bonus ? 'bonus' : 'malus'}) : ${o.effet(n || 1)} au cran 1, jusqu'à 3 au cran 3`}>
      {img ? <img src={img} alt="" /> : <i aria-hidden="true" />}
      <span>{next ? 'Puis ' : ''}<b>{o.nom}</b>{!next && <em>{n ? ` : ${o.effet(n)}` : ' : rien au centre'}</em>}</span>
    </span>
  );
}

/**
 * `inline` : dans la fiche de l'arène, en grand, avec les présages en toutes lettres. Sinon, compact à côté du nom de
 * l'arène : les présages au survol, la fiche de l'arène au clic (`onOpen`). On pousse l'augure en cliquant une pierre
 * levée (ou l'œuf) sur le plateau : AugurePushModal.
 */
export function AugureScroll({ augure, onOpen, inline = false }) {
  if (!augure) return null;
  const slot = SLOTS.find((s) => s.pos === augure.pos) ?? SLOTS[3];
  const side = augureSide(augure.pos), n = Math.abs(augure.pos);
  const cur = OMENS[augure.omens[0]], next = OMENS[augure.omens[1]];
  const summary = `${AUGURE_NAME} : ${cur?.nom} ${side ? `frappera le camp ${CAMP[side]} au cran ${n} (${cur?.effet(n)})` : 'ne frappera personne (augure au centre)'} ; puis ${next?.nom}.`;
  return (
    <div className={`ag-scroll ${inline ? 'inline' : 'compact'}`} role="group" aria-label={summary} title={inline ? undefined : `${summary} Cliquez pour la fiche de l'arène.`}>
      <div className="ag-paper" style={{ '--ratio': META?.rouleau?.ratio ?? 3.3 }} onClick={inline ? undefined : onOpen}>
        {art('augure-rouleau') && <img className="ag-bg" src={art('augure-rouleau')} alt="" />}
        {SLOTS.filter((s) => s.pos && Math.sign(s.pos) === Math.sign(augure.pos) && Math.abs(s.pos) <= n).map((s) => (
          <span key={s.pos} className={`ag-lit team-${augureSide(s.pos)}`} style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%` }} />
        ))}
        {/* La place de l'augure : une croix griffonnée à l'encre sur son cercle (l'oiseau, lui, vole sur le plateau). */}
        <svg className={`ag-mark ${side ? `team-${side}` : ''}`} viewBox="-10 -10 20 20" aria-hidden="true"
          style={{ left: `${slot.x * 100}%`, top: `${slot.y * 100}%` }}>
          <path d="M-6.5 -5.5 C-3 -2 1 2.5 6 6.2 M5.8 -6.2 C2.5 -2.5 -1.5 1.5 -6 6.4" />
        </svg>
      </div>
      {inline && <div className="ag-omens">
        <OmenChip id={augure.omens[0]} n={n} />
        <span className={`ag-target ${side ? `team-${side}` : ''}`}>{side ? `→ camp ${CAMP[side]}, cran ${n}` : '→ personne'}</span>
        <OmenChip id={augure.omens[1]} next />
      </div>}
    </div>
  );
}

const SHOW_MS = 3600;
const FADE_MS = 400;

export function AugureModal({ tdj, augure, onClose }) {
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);
  useEffect(() => {
    if (leaving) {
      const t = setTimeout(onClose, FADE_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(leave, SHOW_MS);
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); leave(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey, true); };
  }, [leaving, leave, onClose]);

  const id = augure.omens[0], o = OMENS[id], side = augureSide(augure.pos), n = Math.abs(augure.pos);
  const img = art(`presage-${id}`) ?? art('augure-annonce');
  return (
    <div className={`lv-modal augure-modal ${o.bonus ? 'bonus' : 'malus'} ${leaving ? 'out' : ''}`} role="status"
      aria-labelledby="ag-title" style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {img && <img className="ag-art" src={img} alt="" />}
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · {AUGURE_NAME}</small>
        <h2 id="ag-title">{o.nom}</h2>
        <p>{side ? `L'augure plane côté ${CAMP[side]}, au cran ${n} : le présage frappe ce camp.` : 'L\'augure plane au-dessus du Grand nid : le présage se perd dans le vent.'}</p>
        <div className={`sn-effect ${side ? (o.bonus ? 'bonus' : 'malus') : ''}`}>
          <b>{side ? `Camp ${CAMP[side]}` : 'Personne'}</b> {side ? o.effet(n) : 'rien ne se passe'}
        </div>
      </div>
    </div>
  );
}

/**
 * Choix au pied d'une pierre levée (ou de l'œuf du Grand nid) : pousser l'augure d'un cran vers le camp bleu (à gauche)
 * ou vers le camp rouge (à droite). Pendant ce choix, le plateau montre le partage des deux camps. La fenêtre montre le
 * présage qui frappera (son illustration), la voie de l'augure avec sa place et celle qu'il prendra au survol d'un
 * choix, et ce que chaque geste vaut pour le joueur (tirer vers soi, pousser chez l'adversaire).
 */
export function AugurePushModal({ augure, team, stone, onPush, onClose }) {
  const [hover, setHover] = useState(0);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); }
      if (e.key === 'ArrowLeft' && augure.pos > -3) { e.preventDefault(); onPush(-1); }
      if (e.key === 'ArrowRight' && augure.pos < 3) { e.preventDefault(); onPush(1); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [augure.pos, onPush, onClose]);
  const id = augure.omens[0], o = OMENS[id], img = art(`presage-${id}`) ?? art('augure-annonce');
  const good = (pos) => { const side = augureSide(pos); return side ? (side === team) === o.bonus : null; };
  const outcome = (pos) => {
    const side = augureSide(pos);
    return side ? <>frappe le camp <b className={`camp team-${side}`}>{CAMP[side]}</b> : {o.effet(Math.abs(pos))}</> : <>ne frappe personne</>;
  };
  const choice = (dir) => {
    const pos = augure.pos + dir, toward = dir < 0 ? 'A' : 'B', mine = toward === team, end = Math.abs(pos) > 3;
    const verdict = end ? null : good(pos);
    return (
      <button type="button" className={`agp-btn team-${toward}`} disabled={end} onClick={() => onPush(dir)}
        onMouseEnter={() => setHover(dir)} onMouseLeave={() => setHover(0)} onFocus={() => setHover(dir)} onBlur={() => setHover(0)}>
        <span className="agp-arrow" aria-hidden="true">{dir < 0 ? '◀' : '▶'}</span>
        <span className="agp-txt">
          <b>{mine ? 'Tirer vers nous' : 'Pousser chez eux'}</b>
          <small>Vers le camp {CAMP[toward]}</small>
          <em className={verdict === true ? 'good' : verdict === false ? 'bad' : ''}>
            {end ? 'Déjà au bout de la voie' : <>{o.nom} {outcome(pos)}</>}
          </em>
        </span>
      </button>
    );
  };
  const shown = augure.pos + hover;
  return (
    <div className={`agp-panel ${o.bonus ? 'bonus' : 'malus'}`} role="dialog" aria-label={`Activer ${stone}`}>
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Annuler">✕</button>
      <div className="agp-head">
        <div className="agp-art"><img src={img} alt={o.nom} /></div>
        <div className="agp-info">
          <span className="agp-kicker">{stone} · {PYLON_COST} PE</span>
          <h3>{o.nom} <span className={`agp-tag ${o.bonus ? 'bonus' : 'malus'}`}>{o.bonus ? 'Bonus' : 'Malus'}</span></h3>
          <p>Frappera au début du tour suivant le camp du côté duquel plane l'augure, avec la force de son cran.</p>
          <div className="agp-track" aria-label={`Augure au cran ${augure.pos}`}>
            <span className="agp-end team-A">Bleu</span>
            {[-3, -2, -1, 0, 1, 2, 3].map((p) => (
              <i key={p} className={[p === augure.pos && 'cur', hover && p === shown && 'next', p < 0 ? 'team-A' : p > 0 ? 'team-B' : 'mid'].filter(Boolean).join(' ')}>
                {p === augure.pos && <svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M-6 -5 L6 6 M6 -6 L-6 6" /></svg>}
              </i>
            ))}
            <span className="agp-end team-B">Rouge</span>
          </div>
          <p className="agp-now">En ce moment, {o.nom} {outcome(augure.pos)}.</p>
        </div>
      </div>
      <div className="agp-choices">{choice(-1)}{choice(1)}</div>
    </div>
  );
}
