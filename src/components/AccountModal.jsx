/**
 * Fenêtre de connexion (au style du jeu) : se connecter ou créer un compte, puis choisir son pseudo, ou choisir un
 * nouveau mot de passe au retour d'un lien « mot de passe oublié ». Une fois le joueur connecté avec son profil, elle
 * se ferme d'elle-même (le compte se consulte ensuite sur sa page, AccountPage) ; après le choix du pseudo, elle
 * laisse place à la bienvenue.
 */
import { useEffect, useState } from 'react';
import { retryProfile, signOut, useAccount } from '../ui/account';
import { CreateProfile, NewPassword, SignInForm, WelcomeSplash } from './AccountForms';
import './legal.css';
import './account.css';

export default function AccountModal({ onClose, mode = 'in' }) {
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

  let title = 'Se connecter';
  let body;
  if (account.status === 'off') body = <p className="ac-hint">Les comptes arrivent bientôt. En attendant, vous jouez en invité : votre progression est gardée dans ce navigateur.</p>;
  else if (account.recovery) { title = 'Nouveau mot de passe'; body = <NewPassword />; }
  else if (account.needsPseudo) { title = 'Votre nom de héros'; body = <CreateProfile onCreated={setWelcome} />; }
  else if (account.status === 'signed' && !account.profile) {
    // Connecté, profil en route (ou introuvable : on dit pourquoi, avec de quoi réessayer).
    body = account.profileError ? (
      <div className="ac-sign ac-wait">
        <p>Votre profil ne se charge pas</p>
        <small className="ac-err-detail">{account.profileError}</small>
        <div className="ac-actions">
          <button type="button" className="ac-ghost" onClick={signOut}>Se déconnecter</button>
          <button type="button" className="ac-main acp-short" onClick={retryProfile}>Réessayer</button>
        </div>
      </div>
    ) : (
      <div className="ac-sign ac-wait" role="status"><span className="ac-spinner" aria-hidden="true" /><p>Ouverture de votre compte…</p><small>{account.email}</small></div>
    );
  }
  else body = <SignInForm initialMode={mode} />;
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
