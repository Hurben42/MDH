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
import { OMENS, AUGURE_NAME, augureSide } from '../engine/game';
import { iconUrl } from './sprites';
import './level.css';
import './augure.css';

const files = import.meta.glob('../assets/tiles/scribs/{augure-rouleau,augure-vol,augure-annonce,presage-*}.webp', { eager: true, query: '?url', import: 'default' });
const art = (name) => files[`../assets/tiles/scribs/${name}.webp`];
const META = import.meta.glob('../assets/tiles/scribs/augure-anim.json', { eager: true, import: 'default' })['../assets/tiles/scribs/augure-anim.json'];
const SLOTS = META?.rouleau?.slots ?? [-3, -2, -1, 0, 1, 2, 3].map((pos) => ({ pos, x: 0.5 + pos * 0.1, y: 0.52 }));
const CAMP = { A: 'bleu', B: 'rouge' };

/** L'effet du présage en abrégé, au cran `n` (bandeau du haut, carte du présage). */
const OMEN_SHORT = { ibis: (n) => `+${n} PV`, aigle: (n) => `+${n} MOUV`, serpent: (n) => `−${n} PV`, vautours: (n) => `−${n} PE` };

/** Icône du présage (src/assets/icons/arenes/<id>.png), cerclée de vert (bonus) ou de rouge (malus). */
export function OmenIcon({ id, size = 30 }) {
  const o = OMENS[id], url = iconUrl(`arenes/${id}`) ?? art(`presage-${id}`);
  return (
    <span className={`ag-ico ${o?.bonus ? 'bonus' : 'malus'}`} style={{ '--s': `${size}px` }}>
      {url ? <img src={url} alt="" draggable={false} /> : <i aria-hidden="true" />}
    </span>
  );
}

/** Ce que fera le présage : « Camp rouge : chaque héros soigne 1 PV », ou personne si l'augure est au centre. */
function OmenTarget({ id, pos }) {
  const side = augureSide(pos), n = Math.abs(pos);
  return side
    ? <span className={`ag-hit team-${side}`}><b>Camp {CAMP[side]}</b> : {OMENS[id].effet(n)}</span>
    : <span className="ag-hit none"><b>Personne</b> : l'augure est au centre</span>;
}

/** La carte du présage à disputer (fiche de l'arène) : son icône, sa nature, qui il frappera au début du tour suivant. */
function OmenCard({ augure, tdj = null }) {
  const id = augure.omens[0], o = OMENS[id];
  return (
    <div className={`ag-card ${o.bonus ? 'bonus' : 'malus'}`}>
      <OmenIcon id={id} size={68} />
      <div className="ag-card-txt">
        <small>Frappera au début du {tdj ? `tour ${tdj + 1}` : 'prochain tour'}</small>
        <h4>{o.nom} <span className={`ag-tag ${o.bonus ? 'bonus' : 'malus'}`}>{o.bonus ? 'Bonus' : 'Malus'}</span></h4>
        <OmenTarget id={id} pos={augure.pos} />
        <p className="ag-scale">Plus l'augure est loin du centre, plus c'est fort : {[1, 2, 3].map((k) => `cran ${k} ${OMEN_SHORT[id](k)}`).join(' · ')}</p>
      </div>
    </div>
  );
}

/** Le papyrus : la croix sur le cercle du cran de l'augure, les cercles allumés de son côté. */
export function Paper({ augure, ghost = null, className = '' }) {
  const slot = SLOTS.find((s) => s.pos === augure.pos) ?? SLOTS[3];
  const side = augureSide(augure.pos), n = Math.abs(augure.pos);
  return (
    <span className={`ag-paper ${className}`} style={{ '--ratio': META?.rouleau?.ratio ?? 3.3 }}>
      {art('augure-rouleau') && <img className="ag-bg" src={art('augure-rouleau')} alt="" />}
      {SLOTS.filter((s) => s.pos && Math.sign(s.pos) === Math.sign(augure.pos) && Math.abs(s.pos) <= n).map((s) => (
        <span key={s.pos} className={`ag-lit team-${augureSide(s.pos)}`} style={{ left: `${s.x * 100}%`, top: `${s.y * 100}%` }} />
      ))}
      {/* La place de l'augure : une croix griffonnée à l'encre sur son cercle (l'oiseau, lui, vole sur le plateau). */}
      <svg className={`ag-mark ${side ? `team-${side}` : ''}`} viewBox="-10 -10 20 20" aria-hidden="true"
        style={{ left: `${slot.x * 100}%`, top: `${slot.y * 100}%` }}>
        <path d="M-6.5 -5.5 C-3 -2 1 2.5 6 6.2 M5.8 -6.2 C2.5 -2.5 -1.5 1.5 -6 6.4" />
      </svg>
      {/* Aperçu : la place où irait l'augure (survol d'un choix). */}
      {ghost != null && ghost !== augure.pos && SLOTS.find((s) => s.pos === ghost) && (
        <svg className={`ag-mark ghost ${augureSide(ghost) ? `team-${augureSide(ghost)}` : ''}`} viewBox="-10 -10 20 20" aria-hidden="true"
          style={{ left: `${SLOTS.find((s) => s.pos === ghost).x * 100}%`, top: `${SLOTS.find((s) => s.pos === ghost).y * 100}%` }}>
          <path d="M-6.5 -5.5 C-3 -2 1 2.5 6 6.2 M5.8 -6.2 C2.5 -2.5 -1.5 1.5 -6 6.4" />
        </svg>
      )}
    </span>
  );
}

/**
 * `inline` : dans la fiche de l'arène, le rouleau en grand et la carte du présage qui arrive. Sinon, un bandeau à côté
 * du nom de l'arène : l'icône du présage, son nom, le camp qu'il frappera et son effet, et le petit rouleau ; un clic
 * ouvre la fiche de l'arène (`onOpen`). On pousse l'augure en cliquant un pylône sur le plateau : AugurePushModal.
 */
export function AugureScroll({ augure, tdj = null, onOpen, inline = false }) {
  if (!augure) return null;
  const side = augureSide(augure.pos), n = Math.abs(augure.pos);
  const id = augure.omens[0], cur = OMENS[id];
  if (!cur) return null;
  const summary = `${AUGURE_NAME} : au début du prochain tour, ${cur.nom} (${cur.bonus ? 'bonus' : 'malus'}) ${side ? `frappera le camp ${CAMP[side]} : ${cur.effet(n)}` : 'ne frappera personne, l\'augure est au centre'}.`;
  if (inline) {
    return (
      <div className="ag-scroll inline" role="group" aria-label={summary}>
        <Paper augure={augure} />
        {augure.awake ? <OmenCard augure={augure} tdj={tdj} />
          : <p className="ag-asleep">L'augure dort au tour 1. Il s'éveille au début du tour 2 et annonce le présage qui frappera au début du tour 3.</p>}
      </div>
    );
  }
  // Sous la frise des héros : le rouleau seul, la croix sur le cran de l'augure ; un clic ouvre la fiche de l'arène.
  return (
    <button type="button" className="ag-track" onClick={onOpen} aria-label={summary} title={`${summary} Cliquez pour la fiche de l'arène.`}>
      <Paper augure={augure} />
    </button>
  );
}

/**
 * Dans le badge de l'arène (en haut à gauche) : le présage à disputer, son icône, son nom et ce qu'il fera au camp où
 * plane l'augure (« Camp bleu −1 PE »).
 */
export function AugureBadge({ augure, tdj = null }) {
  const id = augure.omens[0], o = OMENS[id], side = augureSide(augure.pos), n = Math.abs(augure.pos);
  if (!o) return null;
  return (
    <span className={`mb-augure ${o.bonus ? 'bonus' : 'malus'}`}>
      <OmenIcon id={id} size={30} />
      <span>
        <small>Présage{tdj ? ` · tour ${tdj + 1}` : ''}</small>
        <b>{o.nom.replace(/^(L'|Le |La |Les )/, '')}</b>
        <span className="ag-hud-hit">
          {side
            ? <><i className={`team-${side}`}>Camp {CAMP[side]}</i><em className={o.bonus ? 'bonus' : 'malus'}>{OMEN_SHORT[id]?.(n)}</em></>
            : <i className="none">Personne (au centre)</i>}
        </span>
      </span>
    </span>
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

  // Avant le présage : `augure.awake` faux au début du tour 2 (l'augure s'éveille et annonce), vrai ensuite (il frappe).
  const strike = augure.awake, id = augure.omens[0], side = augureSide(augure.pos), n = Math.abs(augure.pos);
  // Le présage à disputer pendant ce tour : celui qu'on annonce (tour 2), sinon celui qui prend la place après la frappe.
  const playId = strike ? augure.omens[1] : id, play = OMENS[playId], o = OMENS[id];
  const img = art(`presage-${strike ? id : playId}`) ?? art('augure-annonce');
  return (
    <div className={`lv-modal augure-modal ${(strike ? o : play).bonus ? 'bonus' : 'malus'} ${strike && side ? `camp-${side}` : ''} ${leaving ? 'out' : ''}`} role="status"
      aria-labelledby="ag-title" style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      {/* Présage qui frappe : la fenêtre prend la couleur du camp touché (voile qui balaie, cadre, bandeau). */}
      {strike && side && <span className="ag-camp-wash" aria-hidden="true" />}
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {img && <img className="ag-art" src={img} alt="" />}
      </div>
      <div className="lv-text">
        {strike ? <>
          <small>Tour de jeu {tdj} · le présage frappe</small>
          <h2 id="ag-title">{o.nom}</h2>
          <div className={`sn-effect ${side ? (o.bonus ? 'bonus' : 'malus') : ''}`}>
            {side ? <><b className="ag-camp">Camp {CAMP[side]}</b><i className="ag-pol">{o.bonus ? 'Bonus' : 'Malus'}</i> {o.effet(n)}</> : <><b>Personne</b> l'augure planait au centre</>}
          </div>
        </> : <>
          <small>Tour de jeu {tdj} · l'augure s'éveille</small>
          <h2 id="ag-title">{AUGURE_NAME}</h2>
          <p>Déplacez l'augure depuis les pylônes : au début du tour {tdj + 1}, le présage frappe le camp où il plane.</p>
        </>}
        {play && (
          <div className={`ag-then ${play.bonus ? 'bonus' : 'malus'}`}>
            <OmenIcon id={playId} size={40} />
            <span>
              <small>À disputer ce tour · frappe au début du tour {tdj + 1}</small>
              <b>{play.nom}</b> <em>{play.bonus ? 'Bonus : tirez-le vers vous' : 'Malus : poussez-le chez l\'adversaire'}</em>
            </span>
          </div>
        )}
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
export function AugurePushModal({ augure, team, stone, tdj = null, onPush, onClose }) {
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
  const choice = (dir) => {
    const pos = augure.pos + dir, toward = dir < 0 ? 'A' : 'B', mine = toward === team, end = Math.abs(pos) > 3;
    const verdict = end ? null : good(pos), side = augureSide(pos);
    return (
      <button type="button" className={`agp-btn team-${toward}`} disabled={end} onClick={() => onPush(dir)}
        onMouseEnter={() => setHover(dir)} onMouseLeave={() => setHover(0)} onFocus={() => setHover(dir)} onBlur={() => setHover(0)}>
        <span className="agp-arrow" aria-hidden="true">{dir < 0 ? '◀' : '▶'}</span>
        <span className="agp-txt">
          <b>{mine ? 'Tirer vers nous' : 'Pousser chez eux'}</b>
          {end ? <small>Déjà au bout de la voie</small> : (
            <span className="agp-res">
              {side ? <><i>Camp {CAMP[side]}</i><em className={o.bonus ? 'bonus' : 'malus'}>{OMEN_SHORT[id](Math.abs(pos))}</em></> : <i>Personne</i>}
            </span>
          )}
          {!end && <span className={`agp-verdict ${verdict === true ? 'good' : verdict === false ? 'bad' : ''}`}>
            {verdict === true ? 'Bon pour vous' : verdict === false ? 'Mauvais pour vous' : 'Sans effet'}
          </span>}
        </span>
      </button>
    );
  };
  return (
    <div className={`agp-panel ${o.bonus ? 'bonus' : 'malus'}`} role="dialog" aria-label={`Activer ${stone}`}>
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Annuler">✕</button>
      <div className="agp-head">
        <div className="agp-art"><img src={img} alt={o.nom} /></div>
        <div className="agp-info">
          <span className="agp-kicker">{stone} · gratuit</span>
          <h3>{o.nom} <span className={`agp-tag ${o.bonus ? 'bonus' : 'malus'}`}>{o.bonus ? 'Bonus' : 'Malus'}</span></h3>
          <p>
            Au début du {tdj ? `tour ${tdj + 1}` : 'prochain tour'}, il frappe le camp où plane l'augure.{' '}
            <b>{o.bonus ? 'C\'est un bonus : tirez l\'augure vers votre camp.' : 'C\'est un malus : poussez l\'augure chez l\'adversaire.'}</b>
          </p>
          <div className="agp-now"><span>Pour l'instant</span><OmenTarget id={id} pos={augure.pos} /></div>
        </div>
      </div>
      <div className="agp-scroll">
        <span className="agp-end team-A">Camp bleu</span>
        <Paper augure={augure} ghost={hover ? augure.pos + hover : null} className="agp-paper" />
        <span className="agp-end team-B">Camp rouge</span>
      </div>
      <div className="agp-choices">{choice(-1)}{choice(1)}</div>
    </div>
  );
}
