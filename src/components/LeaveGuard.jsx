import { useEffect, useRef, useState } from 'react';

const TRAP = { mdhLeaveGuard: true };
/** Gardes montés : le piège ne se retire que quand le dernier est parti (en développement, React démonte et
 * remonte aussitôt chaque composant : retirer le piège à ce moment-là ferait croire à un retour arrière). */
let mounted = 0;

/**
 * Garde-fou pendant une partie : un retour arrière du navigateur (bouton « précédent » de la souris, glissé du
 * trackpad, Alt+←) ne quitte plus la page. Une entrée « piège » est ajoutée à l'historique : le retour la retire,
 * le jeu le voit et demande confirmation. « Rester » remet le piège ; « Quitter » ramène à l'accueil du jeu.
 * Fermer l'onglet ou recharger la page passe par la confirmation du navigateur (son texte ne se change pas).
 */
export default function LeaveGuard({ onLeave }) {
  const [asking, setAsking] = useState(false);
  const stayRef = useRef(null);

  useEffect(() => {
    mounted += 1;
    if (!history.state?.mdhLeaveGuard) history.pushState(TRAP, '');
    // Encore sur une entrée piège (double montage en développement) : rien à demander.
    const onPop = (e) => { if (!e.state?.mdhLeaveGuard) setAsking(true); };
    const onUnload = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('popstate', onPop);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('beforeunload', onUnload);
      // Partie quittée par le menu : le piège ne sert plus, on le retire de l'historique (après coup : un garde
      // remonté aussitôt le garde).
      mounted -= 1;
      setTimeout(() => { if (!mounted && history.state?.mdhLeaveGuard) history.back(); }, 0);
    };
  }, []);

  const stay = () => { history.pushState(TRAP, ''); setAsking(false); };

  useEffect(() => {
    if (!asking) return undefined;
    stayRef.current?.focus();
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      history.pushState(TRAP, '');
      setAsking(false);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [asking]);

  if (!asking) return null;
  return (
    <div className="jl-back leave-back">
      <div className="game-menu leave-guard" role="alertdialog" aria-modal="true" aria-labelledby="lg-title" aria-describedby="lg-text">
        <h2 id="lg-title">Quitter la partie ?</h2>
        <p id="lg-text">Êtes-vous sûr de vouloir quitter ? Vous perdrez le match : il sera compté comme une défaite, et comme une victoire automatique pour votre adversaire.</p>
        <footer>
          <button type="button" className="gm-btn gm-quit" onClick={onLeave}>Quitter</button>
          <button type="button" className="gm-btn leave-stay" ref={stayRef} onClick={stay}>Rester dans la partie</button>
        </footer>
      </div>
    </div>
  );
}
