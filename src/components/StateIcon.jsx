/**
 * Icône d'un état dans son hexagone (plateau, cartes, fiche, barre d'action) : la bordure prend la couleur du type
 * (`ring` : vert bonus, rouge malus, doré neutre — POLARITY_COLOR), l'image remplit l'hexagone. Les états se
 * distinguent ainsi d'un coup d'œil des compétences et des statistiques, toutes rondes.
 */
import { iconUrl } from './sprites';

export default function StateIcon({ name, size = 26, ring = '#94a3b8', fallback = '•', className = '' }) {
  const url = name && iconUrl(name);
  return (
    <span className={`state-hex ${className}`} style={{ '--ring': ring, '--hex': `${size}px` }} aria-hidden="true">
      {url ? <img src={url} alt="" draggable={false} /> : <span className="state-hex-emoji">{fallback}</span>}
    </span>
  );
}
