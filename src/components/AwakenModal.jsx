/**
 * Fenêtre de succès « Éveil » : le héros en grand sur le décor de sa faction, dans un halo de lumière,
 * et la compétence qu'il vient d'éveiller (icône, rang, coût, description).
 * Se ferme d'un clic, avec Entrée, Espace ou Échap.
 */
import { useEffect } from 'react';
import { skillDef } from '../engine/game';
import { RANK_LABEL, skillRank } from '../engine/ranks';
import { CATEGORY_STYLE, skillCategory } from '../ui/heroUi';
import { TEAM_LABEL } from '../ui/constants';
import { factionBgUrl, heroImageUrl, skillIconUrl } from './sprites';
import { RichText } from './Hud';
import SkillIcon from './SkillIcon';
import './round.css';
import './awaken.css';

const RANK_NAME = ['De base', 'Avancé', 'Ultime'];
/** Fermeture automatique : la barre en bas de la fenêtre montre le temps qui reste. */
const AUTO_CLOSE_MS = 6000;
const SPARKS = Array.from({ length: 16 }, (_, i) => i);

/** `more` : nombre d'éveils qui attendent derrière celui-ci (le bouton passe au suivant). */
export default function AwakenModal({ hero, index, auto = false, more = 0, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); e.stopPropagation(); onClose(); }
    };
    window.addEventListener('keydown', onKey, true);
    const t = setTimeout(onClose, AUTO_CLOSE_MS);
    return () => { window.removeEventListener('keydown', onKey, true); clearTimeout(t); };
  }, [onClose]);

  const comp = hero.competences[index];
  if (!comp) return null;
  const def = skillDef(hero, index);
  const rank = skillRank(comp), cat = skillCategory(def);
  const passive = def.passive && !def.activePassive;
  const art = heroImageUrl(hero), bg = factionBgUrl(hero);
  return (
    <div className="aw-back" onClick={onClose}>
      <div className={`aw-modal team-${hero.team} rank-${rank} ${bg ? 'has-bg' : ''}`} role="dialog" aria-modal="true"
        aria-labelledby="aw-title" onClick={(e) => e.stopPropagation()}
        style={{ '--cat': CATEGORY_STYLE[cat]?.bg, ...(bg ? { '--faction-bg': `url("${bg}")` } : null) }}>
        <div className="aw-stage" aria-hidden="true">
          <span className="aw-rays" />
          <span className="aw-halo" />
          {art && <img className="aw-hero" src={art} alt="" draggable={false} />}
          <span className="aw-sparks">{SPARKS.map((i) => <i key={i} style={{ '--i': i }} />)}</span>
        </div>
        <div className="aw-body">
          <small className="aw-kicker">{hero.nom} · {TEAM_LABEL[hero.team]}</small>
          <h2 id="aw-title">Éveil</h2>
          <div className="aw-skill">
            <span className="aw-icon"><SkillIcon url={skillIconUrl(hero, index)} category={cat} size={84} title="" /></span>
            <b className="aw-name">{comp.nom}</b>
            <div className="aw-tags">
              <span className="aw-rank">Rang {RANK_LABEL[rank - 1]} · {RANK_NAME[rank - 1]}</span>
              <span className="aw-cat">{CATEGORY_STYLE[cat]?.label}</span>
              <span className="aw-cost">{passive ? 'Passif' : def.activePassive ? (def.repeat ? 'Gratuit' : 'Gratuit · 1/tour') : comp.pe}</span>
            </div>
            <p><RichText text={comp.description} /></p>
          </div>
          {auto && <small className="aw-auto">Un seul choix possible : compétence éveillée automatiquement.</small>}
          <button type="button" className="btn primary aw-ok" onClick={onClose} autoFocus>
            {more > 0 ? `Éveil suivant (${more})` : 'Continuer'}
          </button>
        </div>
        <div className="rm-progress aw-progress" style={{ '--ms': `${AUTO_CLOSE_MS}ms` }} aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
