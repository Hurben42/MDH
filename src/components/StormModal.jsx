/**
 * Annonce de l'Tempête des glaces (Lac givré) : au début de chaque tour à partir du tour 2, après la fenêtre de fin
 * de tour. Même mise en scène que la Charge du Bison-Esprit (BisonModal) : rayons, halo, des mains de morts-vivants qui
 * sortent de terre, poussière de tombe, titre et effet. À sa fermeture (clic, Entrée, Échap ou au bout de SHOW_MS), les
 * mains sortent sur le plateau.
 * Image : src/assets/tiles/devian/tempete.png (ou .webp) si elle existe, sinon des mains dessinées.
 */
import { useCallback, useEffect, useState } from 'react';
import { METEOR_NAME, METEOR_SHIELD, STORM_NAME, SUPPLY_NAME, CRATE_TDJS } from '../engine/game';
import './level.css';
import './storm.css';

/** Illustration de la tempête, une fois générée (src/assets/tiles/devian/tempete.png ou .webp). */
const ART = Object.values(import.meta.glob('../assets/tiles/devian/tempete.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

/** Illustration de la pluie de météorites (src/assets/tiles/kosmo/meteorites-annonce.webp), sinon des météorites dessinées. */
const METEOR_ART = Object.values(import.meta.glob('../assets/tiles/kosmo/meteorites-annonce.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

/** Illustration du largage (Hangar à vapeur : tiles/hangar/annonce-largage), sinon des caisses dessinées. */
const CRATE_ART = Object.values(import.meta.glob('../assets/tiles/hangar/annonce-largage.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];

/** Une caisse qui tombe de son crochet (en attendant l'illustration). */
function Crate({ x, delay }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path stroke="#8a7a6a" strokeWidth="2" d="M0 0 L0 30" />
      <g className="st-shard" style={{ '--d': `${delay}s` }}>
        <rect x="-14" y="92" width="28" height="26" rx="2" fill="#a8713a" stroke="#5e3c1c" strokeWidth="2" />
        <path d="M-14 100 L14 100 M-14 110 L14 110" stroke="#c9a25a" strokeWidth="2" />
        <circle cx="0" cy="105" r="4" fill="#f2c46b" />
      </g>
    </g>
  );
}

const SHOW_MS = 3200;
const FADE_MS = 400;

/** Un pic de glace qui tombe (en attendant l'illustration). */
function Shard({ x, h, delay }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="st-shard" style={{ '--d': `${delay}s` }}>
        <path d={`M-7 ${120 - h} L7 ${120 - h} L0 120 Z`} />
        <path className="st-shine" d={`M-2 ${124 - h} L1 ${124 - h} L0 ${112} Z`} />
      </g>
    </g>
  );
}

/** Une météorite qui tombe (en attendant l'illustration). */
function Meteor({ x, r, delay }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="st-shard" style={{ '--d': `${delay}s` }}>
        <path fill="#ff9a3c" opacity=".7" d={`M${-r} ${112 - r} L${-r * 2.4} ${40 - r} L${r} ${108 - r} Z`} />
        <path fill="#2a2140" d={`M${-r} ${118 - r} L${-r * 0.3} ${120 - 2 * r} L${r * 0.8} ${120 - 1.7 * r} L${r} ${122 - r} L${r * 0.2} 122 L${-r * 0.7} ${120 - r * 0.3} Z`} />
        <path fill="#ff9a3c" d={`M${-r * 0.7} ${120 - r * 0.3} L${r * 0.2} 122 L${r} ${122 - r} L0 ${121 - r * 0.6} Z`} />
      </g>
    </g>
  );
}

export default function StormModal({ tdj, meteor = false, crates = false, onClose }) {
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

  return (
    <div className={`lv-modal storm-modal ${meteor ? 'meteor-modal' : ''} ${leaving ? 'out' : ''}`} role="status" aria-labelledby="st-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        <span className={`st-art ${(meteor && METEOR_ART) || (crates && CRATE_ART) ? 'st-wide' : ''}`}>
          {crates ? (CRATE_ART ? <img src={CRATE_ART} alt="" /> : (
            <svg viewBox="-80 0 160 130" aria-hidden="true">
              {[[-50, 0.2], [0, 0], [50, 0.35]].map(([x, d]) => <Crate key={x} x={x} delay={d} />)}
            </svg>
          )) : meteor && METEOR_ART ? <img src={METEOR_ART} alt="" /> : meteor ? (
            <svg viewBox="-80 0 160 130" aria-hidden="true">
              {[[-42, 13, 0.3], [4, 18, 0], [46, 12, 0.5]].map(([x, r, d]) => <Meteor key={x} x={x} r={r} delay={d} />)}
            </svg>
          ) : ART ? <img src={ART} alt="" /> : (
            <svg viewBox="-80 0 160 130" aria-hidden="true">
              {[[-55, 70, 0.2], [-28, 95, 0], [0, 80, 0.35], [26, 100, 0.12], [52, 72, 0.45]].map(([x, h, d]) => <Shard key={x} x={x} h={h} delay={d} />)}
              <path className="st-ground" d="M-80 122 C-50 116 -20 126 10 118 C40 112 60 124 80 118 L80 130 L-80 130 Z" />
            </svg>
          )}
        </span>
        <span className="st-snow" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>Tour de jeu {tdj} · {crates ? 'Hangar à vapeur' : meteor ? 'Verrière des constellations' : 'Lac givré'}</small>
        <h2 id="st-title">{crates ? SUPPLY_NAME : meteor ? METEOR_NAME : STORM_NAME}</h2>
        {crates ? (
          <>
            <p>La chaîne de montage largue trois caisses de matériel : une près de chaque camp, une au centre.</p>
            <div className="sn-effect bonus st-effect">
              <b>Ouvrir une caisse</b> au contact, 1 PE : un objet à usage unique (bonus, arme ou zone)
            </div>
            <div className="sn-effect malus st-effect">
              <b>Sous une caisse</b> −1 PV · les caisses oubliées sont reprises · prochains largages : tours {CRATE_TDJS.filter((t) => t > tdj).join(', ') || 'aucun'}
            </div>
          </>
        ) : meteor ? (
          <>
            <p>Trois météorites tombent du ciel, chacune sur une zone de 3 × 3, au hasard.</p>
            <div className="sn-effect malus st-effect">
              <b>Sous une météorite</b> −1 PV et Aveuglement
            </div>
            <div className="sn-effect bonus st-effect">
              <b>{METEOR_SHIELD}</b> si l'une d'elles frappe une étoile, les Kosmo ne subissent rien ce tour
            </div>
          </>
        ) : (
          <>
            <p>Le ciel se fend : des pics de glace s'abattent sur deux zones du lac, au hasard.</p>
            <div className="sn-effect malus st-effect">
              <b>Sous les pics</b> −1 PV et −1 mouvement jusqu'à la fin du tour
            </div>
          </>
        )}
      </div>
    </div>
  );
}
