import { CATEGORY_STYLE } from '../ui/heroUi';
import './teams.css';

/** Icône carrée d'une action ou compétence : l'image générée si elle existe, sinon la couleur de sa catégorie. */
export default function SkillIcon({ url, category = 'buff', glyph, size = 44, title }) {
  const style = CATEGORY_STYLE[category] ?? CATEGORY_STYLE.buff;
  return (
    <span className={`skill-icon ${style.framed ? 'framed' : ''}`} style={{ '--size': `${size}px`, '--bg': style.bg }} title={title ?? style.label}>
      {url ? <img src={url} alt="" draggable={false} /> : <span className="si-glyph">{glyph ?? style.glyph}</span>}
    </span>
  );
}
