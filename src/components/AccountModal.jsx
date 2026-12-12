import { useEffect, useState } from 'react';
import herosData from '../data/HerosData.json';
import { faceFocus, heroImageUrl } from './sprites';
import { MusicSliders } from './MusicControl';
import { profile } from '../ui/profile';
import {
  PSEUDO_RE, changeAvatar, resendConfirmation, changePseudo, createProfile, deleteAccount, isPseudoFree, sendPasswordReset, setNewPassword,
  signIn, signInWithGoogle, signOut, signUp, useAccount,
} from '../ui/account';
import './legal.css';
import './account.css';

const HEROES = herosData.HerosData.filter((h) => !h.bientot && heroImageUrl(h));

/** Message d'erreur ou d'information sous un formulaire. */
function Note({ msg }) {
  if (!msg?.error && !msg?.info) return null;
  return <p className={`ac-note ${msg.error ? 'err' : 'ok'}`} role={msg.error ? 'alert' : 'status'}>{msg.error ?? msg.info}</p>;
}

/** Visage rond d'un héros (cadré comme dans la frise). */
function Face({ hero }) {
  return (
    <span className="ac-face portrait-face">
      <img {...faceFocus(hero, '', true)} src={heroImageUrl(hero)} alt="" draggable={false} />
    </span>
  );
}

/** Choix de l'avatar : les visages des héros. */
function AvatarPicker({ value, onPick }) {
  return (
    <div className="ac-avatars" role="radiogroup" aria-label="Avatar">
      {HEROES.map((h) => (
        <button key={h.nom} type="button" role="radio" aria-checked={value === h.nom} title={h.nom}
          className={value === h.nom ? 'on' : ''} onClick={() => onPick(h.nom)}><Face hero={h} /></button>
      ))}
    </div>
  );
}

/** Force d'un mot de passe, de 0 à 4 (longueur, majuscules et minuscules, chiffres, signes). */
function strength(pw) {
  if (!pw) return 0;
  let s = pw.length >= 8 ? 1 : 0;
  if (pw.length >= 12) s += 1;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s += 1;
  if (/\d/.test(pw) && /[^\w]/.test(pw)) s += 1;
  else if (/\d/.test(pw) || /[^\w]/.test(pw)) s += 0.5;
  return Math.min(4, Math.floor(s));
}
const STRENGTH = ['Trop court', 'Faible', 'Correct', 'Solide', 'Excellent'];

/** Jauge de force du mot de passe et accord des deux saisies, mis à jour à la frappe. */
function PasswordCheck({ pw, pw2 }) {
  const s = pw.length < 8 ? 0 : Math.max(1, strength(pw));
  return (
    <div className="ac-pwcheck" aria-live="polite">
      <span className={`ac-meter s${s}`}>{[1, 2, 3, 4].map((i) => <i key={i} className={i <= s ? 'on' : ''} />)}</span>
      <span className={`ac-meter-label s${s}`}>{pw ? STRENGTH[s] : '8 caractères au moins'}</span>
      {pw2 && <span className={`ac-match ${pw2 === pw ? 'ok' : 'ko'}`}>{pw2 === pw ? '✓ Identiques' : '✗ Différents'}</span>}
    </div>
  );
}

/** Inscription envoyée : l'enveloppe scellée, l'adresse, et de quoi renvoyer l'e-mail ou passer à la connexion. */
function MailSent({ email, onSignIn }) {
  const [wait, setWait] = useState(60); // on ne renvoie pas plus d'une fois par minute (limite d'e-mails)
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    if (wait <= 0) return undefined;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);
  return (
    <div className="ac-sent" role="status">
      <svg className="ac-env" viewBox="0 0 120 96" aria-hidden="true">
        <defs>
          <linearGradient id="ac-paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e7c4" /><stop offset="1" stopColor="#d9bd86" /></linearGradient>
          <radialGradient id="ac-wax" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#e0483a" /><stop offset="1" stopColor="#7a1410" /></radialGradient>
        </defs>
        <rect className="ac-env-back" x="8" y="22" width="104" height="66" rx="4" fill="url(#ac-paper)" stroke="#8a6a3a" strokeWidth="2" />
        <path className="ac-env-letter" d="M20 40h80v40H20z" fill="#fffaf0" stroke="#c9a45a" strokeWidth="1.5" />
        <path className="ac-env-lines" d="M30 52h60M30 60h48M30 68h54" stroke="#b9a47e" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 88l52-34 52 34" fill="url(#ac-paper)" stroke="#8a6a3a" strokeWidth="2" strokeLinejoin="round" />
        <path className="ac-env-flap" d="M8 22l52 38 52-38z" fill="#e8d3a2" stroke="#8a6a3a" strokeWidth="2" strokeLinejoin="round" />
        <g className="ac-env-seal">
          <circle cx="60" cy="58" r="12" fill="url(#ac-wax)" stroke="#5a0e0a" strokeWidth="1.5" />
          <path d="M54 58l4 4 8-9" fill="none" stroke="#ffe9c4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <h3>Plus qu'une étape !</h3>
      <p>Un e-mail de confirmation vient de partir vers<br /><b>{email}</b></p>
      <ol className="ac-steps">
        <li><i>1</i>Ouvrez l'e-mail (pensez aux indésirables)</li>
        <li><i>2</i>Cliquez sur le lien de confirmation</li>
        <li><i>3</i>Revenez ici et connectez-vous</li>
      </ol>
      <button type="button" className="ac-main" onClick={onSignIn}>J'ai confirmé, me connecter</button>
      <button type="button" className="ac-link" disabled={wait > 0}
        onClick={async () => { setMsg(await resendConfirmation(email)); setWait(60); }}>
        {wait > 0 ? `Renvoyer l'e-mail (${wait} s)` : 'Renvoyer l\'e-mail'}
      </button>
      <Note msg={msg} />
    </div>
  );
}

/** Connexion / création de compte (e-mail et mot de passe, ou Google) et mot de passe oublié. */
function SignInForm() {
  const [mode, setMode] = useState('in'); // in | up | lost
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState(''); // création : le mot de passe une seconde fois
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const run = async (fn) => { setBusy(true); setMsg(null); const r = await fn(); setBusy(false); setMsg(r); };
  if (msg?.sent) return <MailSent email={email} onSignIn={() => { setMode('in'); setPassword(''); setPassword2(''); setMsg(null); }} />;
  const submit = (e) => {
    e.preventDefault();
    if (mode === 'lost') run(() => sendPasswordReset(email));
    else if (mode === 'up') {
      run(() => (password.length < 8 ? { error: 'Mot de passe : 8 caractères au moins.' }
        : password !== password2 ? { error: 'Les deux mots de passe ne sont pas identiques.' }
          : signUp(email, password)));
    }
    else run(() => signIn(email, password));
  };
  return (
    <div className="ac-sign">
      <div className="ac-switch" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'in'} className={mode === 'in' ? 'on' : ''} onClick={() => { setMode('in'); setMsg(null); }}>Se connecter</button>
        <button type="button" role="tab" aria-selected={mode === 'up'} className={mode === 'up' ? 'on' : ''} onClick={() => { setMode('up'); setMsg(null); }}>Créer un compte</button>
      </div>
      <button type="button" className="ac-google" disabled={busy} onClick={() => run(signInWithGoogle)}>
        <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
        Continuer avec Google
      </button>
      <div className="ac-or"><span>ou avec votre e-mail</span></div>
      <form onSubmit={submit} className="ac-form">
        <label><span>E-mail</span><input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        {mode !== 'lost' && (
          <label><span>Mot de passe</span>
            <input type="password" required minLength={mode === 'up' ? 8 : undefined} autoComplete={mode === 'up' ? 'new-password' : 'current-password'}
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        )}
        {mode === 'up' && (
          <label><span>Confirmer le mot de passe</span>
            <input type="password" required minLength={8} autoComplete="new-password" value={password2}
              onChange={(e) => setPassword2(e.target.value)} aria-invalid={password2 !== '' && password2 !== password} />
          </label>
        )}
        {mode === 'up' && <PasswordCheck pw={password} pw2={password2} />}
        <button type="submit" className="ac-main" disabled={busy}>
          {mode === 'lost' ? 'Recevoir un lien' : mode === 'up' ? 'Créer mon compte' : 'Se connecter'}
        </button>
        {mode === 'in' && <button type="button" className="ac-link" onClick={() => { setMode('lost'); setMsg(null); }}>Mot de passe oublié ?</button>}
        {mode === 'lost' && <button type="button" className="ac-link" onClick={() => { setMode('in'); setMsg(null); }}>Retour à la connexion</button>}
      </form>
      <Note msg={msg} />
      <p className="ac-hint">Sans compte, vous jouez en invité : votre progression reste dans ce navigateur. En créant un compte, elle est reprise et vous la retrouvez sur tous vos appareils.</p>
    </div>
  );
}

/** Premier passage après la connexion : choisir son pseudo (unique) et son avatar. */
function CreateProfile() {
  const [pseudo, setPseudo] = useState(() => { const n = profile().name; return n === 'Joueur' ? '' : n; });
  const [avatar, setAvatarPick] = useState(() => profile().avatar);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    if (!PSEUDO_RE.test(pseudo.trim())) { setMsg({ error: 'Pseudo : 3 à 20 caractères (lettres, chiffres, espace, - ou _).' }); return; }
    setBusy(true); setMsg(null);
    const free = await isPseudoFree(pseudo);
    const r = free === false ? { error: 'Ce pseudo est déjà pris.' } : await createProfile(pseudo, avatar);
    setBusy(false); setMsg(r);
  };
  return (
    <form className="ac-form ac-create" onSubmit={submit}>
      <h3>Bienvenue ! Choisissez votre nom de héros</h3>
      <label><span>Pseudo</span><input required maxLength={20} value={pseudo} onChange={(e) => setPseudo(e.target.value)} placeholder="3 à 20 caractères" /></label>
      <span className="ac-label">Avatar</span>
      <AvatarPicker value={avatar} onPick={setAvatarPick} />
      <button type="submit" className="ac-main" disabled={busy}>Valider</button>
      <Note msg={msg} />
    </form>
  );
}

/** Compte connecté : pseudo, avatar, bilan, déconnexion et suppression. */
function AccountView({ account }) {
  const p = account.profile;
  const [pseudo, setPseudo] = useState(p.pseudo);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [typed, setTyped] = useState('');
  const savePseudo = async (e) => {
    e.preventDefault();
    if (pseudo.trim() === p.pseudo) return;
    setBusy(true); setMsg(null);
    const free = PSEUDO_RE.test(pseudo.trim()) ? await isPseudoFree(pseudo) : true;
    const r = free === false ? { error: 'Ce pseudo est déjà pris.' } : await changePseudo(pseudo);
    setBusy(false); setMsg(r.error ? r : { info: 'Pseudo enregistré.' });
  };
  const hero = HEROES.find((h) => h.nom === p.avatar);
  const me = profile();
  return (
    <div className="ac-view">
      <div className="ac-id">
        {hero && <Face hero={hero} />}
        <div>
          <b>{p.pseudo}</b>
          <small>{account.email}</small>
          <span className="ac-stats">Niveau {me.level} · {p.games} duel{p.games > 1 ? 's' : ''} · {p.wins} victoire{p.wins > 1 ? 's' : ''}</span>
        </div>
      </div>
      <form className="ac-form ac-inline" onSubmit={savePseudo}>
        <label><span>Pseudo</span><input maxLength={20} value={pseudo} onChange={(e) => setPseudo(e.target.value)} /></label>
        <button type="submit" className="ac-main" disabled={busy || pseudo.trim() === p.pseudo}>Enregistrer</button>
      </form>
      <Note msg={msg} />
      <span className="ac-label">Avatar</span>
      <AvatarPicker value={p.avatar} onPick={(a) => { if (a !== p.avatar) changeAvatar(a); }} />
      <div className="ac-actions">
        <button type="button" className="ac-ghost" onClick={signOut}>Se déconnecter</button>
        <button type="button" className="ac-danger" onClick={() => setConfirmDel(true)}>Supprimer mon compte</button>
      </div>
      {confirmDel && (
        <div className="ac-confirm" role="alertdialog" aria-labelledby="ac-del-title">
          <h3 id="ac-del-title">Supprimer le compte ?</h3>
          <p>Votre profil, votre pseudo et votre progression seront effacés <b>définitivement</b>. Pour confirmer, tapez votre pseudo :</p>
          <input value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Votre pseudo" />
          <div className="ac-actions">
            <button type="button" className="ac-ghost" onClick={() => { setConfirmDel(false); setTyped(''); }}>Annuler</button>
            <button type="button" className="ac-danger" disabled={busy || typed.trim().toLowerCase() !== p.pseudo.toLowerCase()}
              onClick={async () => { setBusy(true); const r = await deleteAccount(); setBusy(false); if (r.error) setMsg(r); }}>Supprimer définitivement</button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Nouveau mot de passe, au retour d'un lien « mot de passe oublié ». */
function NewPassword() {
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState(null);
  return (
    <form className="ac-form" onSubmit={async (e) => { e.preventDefault(); setMsg(pw.length < 8 ? { error: 'Mot de passe : 8 caractères au moins.' } : await setNewPassword(pw)); }}>
      <h3>Choisissez un nouveau mot de passe</h3>
      <label><span>Nouveau mot de passe</span><input type="password" minLength={8} required autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
      <button type="submit" className="ac-main">Enregistrer</button>
      <Note msg={msg} />
    </form>
  );
}

/**
 * Fenêtre du compte (au style du jeu) : onglet « Compte » (connexion, profil) et onglet « Paramètres » (son).
 * `tab` : l'onglet ouvert au départ. Échap ou la croix la ferme.
 */
export default function AccountModal({ tab: startTab = 'compte', onClose }) {
  const account = useAccount();
  const [tab, setTab] = useState(startTab);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  let body;
  if (tab === 'parametres') body = <div className="ac-settings"><h3>Son</h3><MusicSliders /></div>;
  else if (account.status === 'off') body = <p className="ac-hint">Les comptes arrivent bientôt. En attendant, vous jouez en invité : votre progression est gardée dans ce navigateur.</p>;
  else if (account.status === 'loading') body = <p className="ac-hint">Chargement…</p>;
  else if (account.recovery) body = <NewPassword />;
  else if (account.status === 'guest') body = <SignInForm />;
  else if (account.needsPseudo) body = <CreateProfile />;
  else if (account.profile) body = <AccountView key={account.profile.pseudo} account={account} />;
  else body = <p className="ac-hint">Profil indisponible pour le moment, réessayez plus tard.</p>;
  return (
    <div className="legal-back ac-back" onClick={onClose}>
      <div className="legal account" role="dialog" aria-modal="true" aria-label="Compte" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="legal-close" onClick={onClose} aria-label="Fermer">✕</button>
        <nav className="legal-tabs">
          <button type="button" className={tab === 'compte' ? 'on' : ''} onClick={() => setTab('compte')}>Compte</button>
          <button type="button" className={tab === 'parametres' ? 'on' : ''} onClick={() => setTab('parametres')}>Paramètres</button>
        </nav>
        <div className="legal-body ac-body">{body}</div>
      </div>
    </div>
  );
}
