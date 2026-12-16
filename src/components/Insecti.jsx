/**
 * Insecti-cycle des Hexapoda : la roue (illustration tournante sous un pointeur fixe), le tirage animé avant la pose
 * des héros, et le choix de fin de tour (reculer / tour suivant / avancer) autour de la roue.
 *
 * La roue (tiles/hexapoda/insecti-roue) porte les cinq crans dans l'ordre d'INSECTI, dans le sens des aiguilles d'une
 * montre à partir du haut : le cran i est centré à i × 72°. Tourner l'image de -i × 72° l'amène sous le pointeur.
 */
import { useEffect, useRef, useState } from 'react';
import { INSECTI, insectiParts, insectiOf, insectiNext, insectiShiftOptions, LAST_TDJ } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import { iconUrl, tileUrl } from './sprites';
import './insecti.css';

const STEP = 360 / INSECTI.length;
const SPIN_MS = 4200;
const wheelUrl = () => tileUrl('hexapoda', 'insecti-roue');
const artUrl = (id) => tileUrl('hexapoda', `insecti-${id}`) ?? iconUrl(`hexapoda/cycle-${id}`);

/** Effet d'un cran, sa partie forte en gras. */
const Effect = ({ c }) => {
  const p = insectiParts(c);
  return <>{p[0]}<b>{p[1]}</b>{p[2]}.</>;
};

/**
 * La roue, le cran `focus` sous le pointeur. Elle tourne toujours vers l'avant par le plus court chemin ; avec `spin`,
 * elle fait d'abord plusieurs tours complets et ralentit jusqu'au cran (puis appelle `onDone`).
 */
export function InsectiWheel({ focus, size = 180, spin = false, onDone }) {
  const [angle, setAngle] = useState(spin ? 0 : -focus * STEP);
  const last = useRef(angle);
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; });
  useEffect(() => {
    if (spin) {
      const id = requestAnimationFrame(() => {
        const a = -(360 * 6) - focus * STEP;
        last.current = a; setAngle(a);
      });
      const t = setTimeout(() => done.current?.(), SPIN_MS + 100);
      return () => { cancelAnimationFrame(id); clearTimeout(t); };
    }
    // Plus court chemin depuis l'angle courant (sans faire un tour entier pour un cran).
    const want = -focus * STEP;
    let d = (want - last.current) % 360;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    last.current += d; setAngle(last.current);
    return undefined;
  }, [focus, spin]);
  const url = wheelUrl();
  return (
    <div className={`iw ${spin ? 'iw-spin' : ''}`} style={{ '--size': `${size}px`, '--spin-ms': `${SPIN_MS}ms` }}>
      <span className="iw-glow" aria-hidden="true" />
      <div className="iw-disc" style={{ transform: `rotate(${angle}deg)` }}>
        {url ? <img src={url} alt="" draggable={false} /> : (
          <svg viewBox="-50 -50 100 100" aria-hidden="true">
            {INSECTI.map((c, i) => <text key={c.id} transform={`rotate(${i * STEP}) translate(0 -32) rotate(${-i * STEP})`} textAnchor="middle" dominantBaseline="middle">{c.nom[0]}</text>)}
          </svg>
        )}
      </div>
      {/* Pointeur fixe : l'image dédiée si elle existe (tiles/hexapoda/insecti-pointeur), sinon une pointe dessinée. */}
      {tileUrl('hexapoda', 'insecti-pointeur')
        ? <img className="iw-pointer-img" src={tileUrl('hexapoda', 'insecti-pointeur')} alt="" draggable={false} />
        : <span className="iw-pointer" aria-hidden="true" />}
    </div>
  );
}

/** Éclats dorés autour de la roue quand elle s'arrête. */
// Écarts fixes (pseudo-hasard) : la même gerbe à chaque tirage.
const jitter = (i, k) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
const SPARKS = Array.from({ length: 18 }, (_, i) => ({ a: (i / 18) * 360 + jitter(i, 1) * 12, d: 90 + jitter(i, 2) * 70, s: 4 + jitter(i, 3) * 6 }));
function Burst() {
  const sparks = SPARKS;
  return (
    <span className="iw-burst" aria-hidden="true">
      <i className="iw-flash" />
      {sparks.map((p, i) => <i key={i} className="iw-spark" style={{ '--a': `${p.a}deg`, '--d': `${p.d}px`, '--s': `${p.s}px`, animationDelay: `${(i % 6) * 25}ms` }} />)}
    </span>
  );
}

/**
 * Tirage de la roue, avant la pose des héros : la roue tourne, ralentit et s'arrête sur le cran du tour 1, puis
 * l'annonce (illustration, effet). Les deux joueurs la voient. Contre l'IA seule, elle se ferme d'elle-même.
 */
export function InsectiDrawModal({ game, auto = false, onClose }) {
  const teams = Object.keys(game.insecti ?? {});
  const [done, setDone] = useState(false);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    if (!auto || !done) return undefined;
    const t = setTimeout(() => close.current?.(), 2500);
    return () => clearTimeout(t);
  }, [auto, done]);
  if (!teams.length) return null;
  const team = teams[0], now = insectiOf(game, team), solo = teams.length === 1;
  return (
    <div className="modal-back iw-back">
      <div className="iw-draw">
        <h2>Insecti-cycle</h2>
        <p className="iw-lead">{solo ? `${TEAM_LABEL[team]} · ` : ''}La roue des Hexapoda tourne : son cran vaut pour le tour 1, les autres suivent dans l'ordre, et l'Essaimage vient toujours en cinquième.</p>
        <div className="iw-stage">
          <InsectiWheel focus={INSECTI.findIndex((c) => c.id === now.id)} size={300} spin onDone={() => setDone(true)} />
          {done && <Burst />}
        </div>
        <div className={`iw-result ${done ? 'on' : ''}`}>
          {artUrl(now.id) && <img src={artUrl(now.id)} alt="" draggable={false} />}
          <div>
            <b>{now.nom}</b>
            <span><Effect c={now} /></span>
            <ol className="iw-order">
              {game.insecti[team].order.map((ci, k) => <li key={ci} className={INSECTI[ci].id === 'essaimage' ? 'top' : ''}><i>{k + 1}</i>{INSECTI[ci].nom}</li>)}
            </ol>
            {teams.length > 1 && <small>{teams.map((t) => `${TEAM_LABEL[t]} : ${insectiOf(game, t).nom}`).join(' · ')}</small>}
          </div>
        </div>
        <button type="button" className="btn primary iw-go" disabled={!done} onClick={onClose}>Placer les héros</button>
      </div>
    </div>
  );
}

/** Une carte de choix à côté de la roue : le cran visé, son illustration, son effet et le bouton. */
function ShiftCard({ c, dir, locked, onPick, onHover }) {
  if (!c) {
    return (
      <div className="ic-card off">
        <small className="ic-tag">Reculer</small>
        <span className="ic-txt">Impossible de revenir sur l'Essaimage.</span>
      </div>
    );
  }
  return (
    <div className={`ic-card ${dir < 0 ? 'back' : 'fwd'}`} onMouseEnter={() => onHover(c)} onMouseLeave={() => onHover(null)} onFocus={() => onHover(c)} onBlur={() => onHover(null)}>
      {artUrl(c.id) && <img src={artUrl(c.id)} alt="" draggable={false} />}
      <div className="ic-body">
        <small className="ic-tag">{dir < 0 ? 'Un cran en arrière' : 'Un cran en avant'}</small>
        <b>{c.nom}</b>
        <span className="ic-txt"><Effect c={c} /></span>
        <button type="button" className={`ic-go ${dir < 0 ? 'back' : 'fwd'}`} disabled={locked} onClick={onPick}>
          <span>{dir < 0 ? 'Reculer' : 'Avancer'}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Fenêtre de fin de tour : l'Insecti-cycle d'une équipe, sur toute la largeur. Au centre la roue, le cran du tour
 * suivant sous le pointeur ; de chaque côté, tant que le changement n'a pas servi, reculer et avancer d'un cran
 * (survoler une carte tourne la roue sur ce cran). Visible des deux joueurs, seul le camp Hexapoda clique.
 */
export function InsectiChoice({ game, team, dispatch, locked, showTeam }) {
  const [hover, setHover] = useState(null);
  // Demande de confirmation dans le même bloc (sens choisi : -1 / +1), avant d'user du changement unique.
  const [ask, setAsk] = useState(0);
  const w = game.insecti?.[team];
  if (!w || game.tdj >= LAST_TDJ) return null;
  const next = insectiNext(game, team), opts = insectiShiftOptions(game, team, LAST_TDJ);
  const shown = hover ?? next;
  const pick = (dir) => { setHover(null); setAsk(dir); };
  if (ask && opts) {
    const c = ask < 0 ? opts.back : opts.forward;
    return (
      <section className={`ic-block ic-ask team-${team}`}>
        <header><b>Insecti-cycle{showTeam ? ` · ${TEAM_LABEL[team]}` : ''}</b></header>
        <div className="ic-ask-row">
          <InsectiWheel focus={INSECTI.findIndex((x) => x.id === c.id)} size={130} />
          <div className="ic-ask-txt">
            <p>Êtes-vous sûr de vouloir <b>{ask < 0 ? 'reculer' : 'avancer'}</b> la roue d'un cran ? Ce changement ne sert qu'<b>une fois par partie</b>.</p>
            <p className="ic-txt">Le tour {game.tdj + 1} sera <b>{c.nom}</b> (au lieu de {opts.normal.nom}) : <Effect c={c} /></p>
            <div className="ic-ask-btns">
              <button type="button" className="ic-go fwd ic-yes" disabled={locked} onClick={() => { dispatch({ type: 'INSECTI_SHIFT', team, dir: ask }); setAsk(0); }}><span>Confirmer</span></button>
              <button type="button" className="btn cu-btn" onClick={() => setAsk(0)}>Annuler</button>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className={`ic-block team-${team}`}>
      <header>
        <b>Insecti-cycle{showTeam ? ` · ${TEAM_LABEL[team]}` : ''}</b>
        <small>
          {opts ? <>Une fois par partie : <b>reculer</b> ou <b>avancer d'un cran</b> la roue pour le tour {game.tdj + 1}.</>
            : w.shifted === game.tdj ? <>Votre choix : la roue {w.dir < 0 ? 'recule' : 'avance'} d'un cran, le tour {game.tdj + 1} sera <b>{next.nom}</b>.</>
              : <>Changement de cycle déjà utilisé : la roue avance d'un cran.</>}
        </small>
      </header>
      <div className={`ic-row ${opts ? 'ic-frise' : 'solo'}`}>
        {opts && <ShiftCard c={opts.back} dir={-1} locked={locked} onPick={() => pick(-1)} onHover={setHover} />}
        <div className="ic-center">
          {/* Halo flouté : la frise du temps passe derrière la roue et s'y perd. */}
          <span className="ic-halo" aria-hidden="true" />
          <InsectiWheel focus={INSECTI.findIndex((c) => c.id === shown.id)} size={150} />
          <small className="ic-tag">{hover ? 'Aperçu' : `Tour ${game.tdj + 1}`}</small>
          <b className="ic-name">{shown.nom}</b>
          <span className="ic-txt"><Effect c={shown} /></span>
        </div>
        {opts && <ShiftCard c={opts.forward} dir={1} locked={locked} onPick={() => pick(1)} onHover={setHover} />}
      </div>
    </section>
  );
}
