import { useEffect } from 'react';
import ToolIcon from './ToolIcons';
import GameIcon from './GameIcon';
import { MusicSliders } from './MusicControl';
import { toggleSound, useSoundOff } from '../ui/sound';
import './gamemenu.css';

/** Une ligne du menu : icône, nom et explication, puis l'interrupteur ou le réglage. */
function Row({ icon, name, hint, children }) {
  return (
    <div className="gm-row">
      <span className="gm-ico">{icon}</span>
      <span className="gm-label"><b>{name}</b>{hint && <small>{hint}</small>}</span>
      <span className="gm-ctl">{children}</span>
    </div>
  );
}

/** Interrupteur oui / non. */
function Switch({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={`gm-switch ${on ? 'on' : ''}`}
      onClick={() => onChange(!on)}><i /></button>
  );
}

/**
 * Menu de jeu (roue dentée de la barre du haut) : au centre de l'écran, tous les outils avec leur explication,
 * et ce qui ne tient pas dans la barre (volumes, zoom au curseur, quitter la partie). Échap le ferme.
 */
export default function GameMenu({
  onClose, timer, onTimer, timerSeconds, xray, onXray, ranges, onRanges, turned, onTurn, zoom, onZoom,
  onJournal, onRules, onExit,
}) {
  const soundOff = useSoundOff();
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  return (
    <div className="jl-back" onClick={onClose}>
      <div className="game-menu" role="dialog" aria-modal="true" aria-labelledby="gm-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
        <h2 id="gm-title">Menu du jeu</h2>

        <section>
          <h3>Plateau</h3>
          <Row icon={<ToolIcon name="turn" />} name="Tourner le plateau" hint="Un quart de tour à chaque fois (touche R, Maj+R dans l'autre sens)">
            <Switch on={turned} onChange={onTurn} label="Tourner le plateau" />
          </Row>
          <Row icon={<ToolIcon name="xray" />} name="Vue dégagée" hint="Décors et héros en silhouettes transparentes (ou maintenir Maj)">
            <Switch on={xray} onChange={onXray} label="Vue dégagée" />
          </Row>
          <Row icon={<ToolIcon name="ranges" />} name="Portées" hint="Contours du tir, du sort et des compétences depuis la case survolée">
            <Switch on={ranges} onChange={onRanges} label="Portées" />
          </Row>
          <Row icon={<GameIcon name="ui/zoom" size={18} fallback="🔍" />} name="Zoom" hint="Aussi à la molette ; glisser pour déplacer la vue">
            <input type="range" min="60" max="250" step="5" value={Math.round(zoom * 100)} aria-label="Zoom"
              onChange={(e) => onZoom(Number(e.target.value) / 100)} />
            <b className="gm-num">{Math.round(zoom * 100)} %</b>
            <button type="button" className="gm-btn" onClick={() => onZoom(1)}>100 %</button>
          </Row>
        </section>

        <section>
          <h3>Partie</h3>
          <Row icon={<GameIcon name="ui/chrono" size={18} fallback="⏱" />} name="Chrono" hint={`${timerSeconds} secondes par activation`}>
            <Switch on={timer} onChange={onTimer} label="Chrono" />
          </Row>
          <Row icon={<ToolIcon name="journal" />} name="Journal" hint="Toute la partie, avec le détail des jets de dés">
            <button type="button" className="gm-btn" onClick={onJournal}>Ouvrir</button>
          </Row>
          <Row icon={<GameIcon name="ui/regle" size={18} fallback="📖" />} name="Livre des règles" hint="Toutes les règles, avec recherche (touche L)">
            <button type="button" className="gm-btn" onClick={onRules}>Ouvrir</button>
          </Row>
        </section>

        <section>
          <h3>Son</h3>
          <Row icon={<ToolIcon name={soundOff ? 'mute' : 'sound'} />} name="Son" hint="Tout couper ou remettre">
            <Switch on={!soundOff} onChange={toggleSound} label="Son" />
          </Row>
          <div className="gm-sliders"><MusicSliders /></div>
        </section>

        <footer>
          <button type="button" className="gm-btn gm-quit" onClick={() => { if (window.confirm('Abandonner la partie ?')) onExit(); }}>
            <ToolIcon name="exit" size={16} /> Quitter la partie</button>
          <button type="button" className="gm-btn" onClick={onClose}>Reprendre</button>
        </footer>
      </div>
    </div>
  );
}
