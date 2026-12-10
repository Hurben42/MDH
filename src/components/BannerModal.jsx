/**
 * Capture de bannière : l'annonce épique, au moment où le porteur plante la bannière adverse sur sa base. Même
 * mise en scène que les annonces de niveau et de saison (level.css) : la bannière volée au centre d'un halo de
 * rayons dorés, des étincelles qui montent, le titre, puis le bonus gagné par toute l'équipe.
 * Elle reste SHOW_MS, puis s'efface en FADE_MS (un clic, Entrée ou Échap l'efface aussitôt).
 */
import { useCallback, useEffect, useState } from 'react';
import { BANNER_BONUS } from '../engine/game.js';
import { TEAM_LABEL } from '../ui/constants';
import { bannerTeamUrl } from './sprites';
import './level.css';
import './banner.css';

const SHOW_MS = 4200;
const FADE_MS = 450;

/** `capture` : { team (l'équipe qui marque), banner (l'équipe volée), hero (nom du porteur), faction (de la bannière volée), arena }. */
export default function BannerModal({ capture, onClose }) {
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

  const url = bannerTeamUrl(capture.arena, capture.faction, capture.banner);
  return (
    <div className={`lv-modal bn-modal t-${capture.team} ${leaving ? 'out' : ''}`} role="status" aria-labelledby="bn-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {url ? <img className="bn-flag" src={url} alt="" /> : <span className="bn-flag bn-glyph">⚑</span>}
        <span className="bn-sparks" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
        </span>
      </div>
      <div className="lv-text">
        <small>{TEAM_LABEL[capture.team]} · {capture.hero}</small>
        <h2 id="bn-title">Bannière capturée !</h2>
        <p>La bannière {capture.faction ?? 'adverse'} trône désormais sur votre base.</p>
        <div className="bn-effect">
          <b>Toute l'équipe, jusqu'à la fin de la partie</b>
          <span>+1 dé d'ATT ou de TIR · +1 DEF · +1 SORT · +{BANNER_BONUS.PV} PV</span>
        </div>
      </div>
    </div>
  );
}
