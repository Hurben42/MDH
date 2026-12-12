/**
 * Fenêtre de connexion (au style du jeu) : se connecter ou créer un compte, puis choisir son pseudo, ou choisir un
 * nouveau mot de passe au retour d'un lien « mot de passe oublié ». Une fois le joueur connecté avec son profil, elle
 * se ferme d'elle-même (le compte se consulte ensuite sur sa page, AccountPage) ; après le choix du pseudo, elle
 * laisse place à la bienvenue.
 */
import { useEffect, useState } from 'react';
import { useAccount } from '../ui/account';
import { CreateProfile, NewPassword, SignInForm, WelcomeSplash } from './AccountForms';
import './legal.css';
import './account.css';

export default function AccountModal({ onClose }) {
  const account = useAccount();
  const [welcome, setWelcome] = useState(null);
  const done = account.status === 'signed' && account.profile && !account.needsPseudo && !account.recovery;
  useEffect(() => {
    if (welcome) return undefined; // la bienvenue gère elle-même ses touches
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, welcome]);
  // Connecté avec un profil (et pas de bienvenue à montrer) : plus rien à faire ici.
  useEffect(() => { if (done && !welcome) onClose(); }, [done, welcome, onClose]);
  if (welcome) return <WelcomeSplash pseudo={welcome.pseudo} avatar={welcome.avatar} onDone={onClose} />;

  let title = 'Compte';
  let body;
  if (account.status === 'off') body = <p className="ac-hint">Les comptes arrivent bientôt. En attendant, vous jouez en invité : votre progression est gardée dans ce navigateur.</p>;
  else if (account.status === 'loading') body = <p className="ac-hint">Chargement…</p>;
  else if (account.recovery) { title = 'Nouveau mot de passe'; body = <NewPassword />; }
  else if (account.needsPseudo) { title = 'Votre nom de héros'; body = <CreateProfile onCreated={setWelcome} />; }
  else body = <SignInForm />;
  return (
    <div className="legal-back ac-back" onClick={onClose}>
      <div className="legal account" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="legal-close" onClick={onClose} aria-label="Fermer">✕</button>
        <h2 className="ac-title">{title}</h2>
        <div className="legal-body ac-body">{body}</div>
      </div>
    </div>
  );
}
