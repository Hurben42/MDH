/**
 * Vue mobile : une page entière qui s'ouvre par-dessus l'écran (au lieu d'un bloc déplié qu'il faut aller chercher en
 * faisant défiler). Barre du haut avec le retour et le titre ; Échap ferme aussi. Styles : mobile.css (.m-page).
 */
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

/** `portal` : la page sort de son écran (posée sur le document), pour passer au-dessus de ses barres fixes. */
export function MobilePage({ title, onClose, children, portal = false, style, className = '' }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const page = (
    <div className={`m-page ${className}`.trim()} role="dialog" aria-modal="true" aria-label={title} style={style}>
      <header className="m-page-head">
        <button type="button" className="m-back" onClick={onClose} aria-label="Retour">‹</button>
        <b>{title}</b>
      </header>
      <div className="m-page-body">{children}</div>
    </div>
  );
  return portal ? createPortal(page, document.body) : page;
}
