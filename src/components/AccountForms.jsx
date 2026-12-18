/**
 * Formulaires du compte, partagés par la fenêtre de connexion (AccountModal) et la page du compte (AccountPage) :
 * connexion et création, choix du pseudo, portrait, mot de passe, bienvenue du nouveau joueur.
 */
import { useEffect, useRef, useState } from 'react';
import herosData from '../data/HerosData.json';
import { faceFocus, factionEmblemUrl, heroImageUrl } from './sprites';
import { pseudoProblem } from '../ui/pseudoFilter';
import { googleEnabled } from '../net/supabase';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { DEFAULT_AVATAR, profile } from '../ui/profile';
import {
  PSEUDO_RE, resendConfirmation, createProfile, isPseudoFree, sendPasswordReset, setNewPassword, signIn, signInWithGoogle, signUp,
} from '../ui/account';
import './legal.css';
import './account.css';

const HEROES = herosData.HerosData.filter((h) => !h.bientot && heroImageUrl(h));
// Illustration de bienvenue (docs/prompts-bienvenue.md) : facultative, le jeu s'en passe tant qu'elle n'existe pas.
const WELCOME_ART = Object.values(import.meta.glob('../assets/ui/bienvenue.{png,webp,jpg}', { eager: true, query: '?url', import: 'default' }))[0];
const WELCOME_MS = 5000;
// Factions par ordre alphabétique.
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))].sort((a, b) => a.localeCompare(b, 'fr'));
const factionName = (f) => FACTIONS_INFO[f]?.nom ?? f.charAt(0).toUpperCase() + f.slice(1);

/** Message d'erreur ou d'information sous un formulaire. */
export function Note({ msg }) {
  if (!msg?.error && !msg?.info) return null;
  return <p className={`ac-note ${msg.error ? 'err' : 'ok'}`} role={msg.error ? 'alert' : 'status'}>{msg.error ?? msg.info}</p>;
}

/** Visage rond d'un héros (cadré comme dans la frise). */
export function Face({ hero }) {
  return (
    <span className="ac-face">
      <img {...faceFocus(hero, '', true)} src={heroImageUrl(hero)} alt="" draggable={false} />
    </span>
  );
}

/** Choix de l'avatar : les visages des héros. */
export function AvatarPicker({ value, onPick }) {
  // Une faction à la fois (sept héros environ) : pas de longue liste à faire défiler. On ouvre sur celle de l'avatar actuel.
  const [faction, setFaction] = useState(() => HEROES.find((h) => h.nom === value)?.faction ?? FACTIONS[0]);
  return (
    <div className="ac-picker">
      <div className="ac-factions" role="tablist" aria-label="Factions">
        {FACTIONS.map((f) => {
          const url = factionEmblemUrl(f);
          return (
            <button key={f} type="button" role="tab" aria-selected={f === faction} title={factionName(f)}
              className={f === faction ? 'on' : ''} onClick={() => setFaction(f)}>
              {url ? <img src={url} alt={factionName(f)} draggable={false} /> : factionName(f).slice(0, 2)}
            </button>
          );
        })}
      </div>
      <p className="ac-faction-name">{factionName(faction)} <small>· {HEROES.filter((h) => h.faction === faction).length} héros</small></p>
      <div className="ac-avatars" role="radiogroup" aria-label={`Avatar : héros ${factionName(faction)}`}>
        {HEROES.filter((h) => h.faction === faction).map((h) => (
          <button key={h.nom} type="button" role="radio" aria-checked={value === h.nom}
            className={value === h.nom ? 'on' : ''} onClick={() => onPick(h.nom)}>
            <Face hero={h} /><span>{h.nom}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Avatar donné d'office au nouveau compte : celui choisi en invité, sinon un héros au hasard. */
function startAvatar() {
  const a = profile().avatar;
  if (a && a !== DEFAULT_AVATAR && HEROES.some((h) => h.nom === a)) return a;
  return HEROES[Math.floor(Math.random() * HEROES.length)]?.nom ?? DEFAULT_AVATAR;
}

/** Disponibilité du pseudo pendant la frappe : format vérifié tout de suite, puis une requête après une pause. */
function usePseudoCheck(pseudo) {
  const p = pseudo.trim();
  const valid = PSEUDO_RE.test(p);
  const banned = valid ? pseudoProblem(p) : null; // mots interdits : refusés sans requête
  const [res, setRes] = useState({ p: null, free: null });
  useEffect(() => {
    if (!valid || banned) return undefined;
    let live = true;
    const id = setTimeout(async () => { const free = await isPseudoFree(p); if (live) setRes({ p, free }); }, 600);
    return () => { live = false; clearTimeout(id); };
  }, [p, valid, banned]);
  if (!p) return { state: 'empty' };
  if (!valid) return { state: 'bad' };
  if (banned) return { state: 'banned', text: banned };
  if (res.p !== p) return { state: 'checking' };
  return { state: res.free === false ? 'taken' : 'free' };
}

const PSEUDO_TEXT = {
  empty: '3 à 20 caractères : lettres, chiffres, espace, - ou _',
  bad: '3 à 20 caractères : lettres, chiffres, espace, - ou _',
  checking: 'Vérification…',
  taken: 'Ce pseudo est déjà pris',
  free: 'Disponible',
};
function PseudoStatus({ check }) {
  return <span className={`ac-pseudo-state ${check.state}`} aria-live="polite">{check.text ?? PSEUDO_TEXT[check.state]}</span>;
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
export function PasswordCheck({ pw, pw2 }) {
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
export function SignInForm({ initialMode = 'in' }) {
  const [mode, setMode] = useState(initialMode); // in | up | lost
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState(''); // création : le mot de passe une seconde fois
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false); // connecté : on attend le profil (la fenêtre se fermera seule)
  const [msg, setMsg] = useState(null);
  const run = async (fn, then) => {
    setBusy(true); setMsg(null);
    const r = await fn();
    setBusy(false); setMsg(r);
    if (!r.error && !r.info && !r.sent && then) then();
  };
  if (msg?.sent) return <MailSent email={email} onSignIn={() => { setMode('in'); setPassword(''); setPassword2(''); setMsg(null); }} />;
  const submit = (e) => {
    e.preventDefault();
    if (mode === 'lost') run(() => sendPasswordReset(email));
    else if (mode === 'up') {
      run(() => (password.length < 8 ? { error: 'Mot de passe : 8 caractères au moins.' }
        : password !== password2 ? { error: 'Les deux mots de passe ne sont pas identiques.' }
          : signUp(email, password)));
    }
    else run(() => signIn(email, password), () => setWaiting(true));
  };
  if (busy || waiting) {
    const label = waiting ? 'Ouverture de votre compte…' : mode === 'up' ? 'Création du compte…' : mode === 'lost' ? 'Envoi du lien…' : 'Connexion…';
    return (
      <div className="ac-sign ac-wait" role="status" aria-live="polite">
        <span className="ac-spinner" aria-hidden="true" />
        <p>{label}</p>
        <small>{email}</small>
      </div>
    );
  }
  return (
    <div className="ac-sign">
      <div className="ac-switch" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'in'} className={mode === 'in' ? 'on' : ''} onClick={() => { setMode('in'); setMsg(null); }}>Se connecter</button>
        <button type="button" role="tab" aria-selected={mode === 'up'} className={mode === 'up' ? 'on' : ''} onClick={() => { setMode('up'); setMsg(null); }}>Créer un compte</button>
      </div>
      {googleEnabled && <>
      <button type="button" className="ac-google" disabled={busy} onClick={() => run(signInWithGoogle)}>
        <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" /><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" /><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" /><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" /></svg>
        Continuer avec Google
      </button>
      <div className="ac-or"><span>ou avec votre e-mail</span></div>
      </>}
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
      {msg?.unconfirmed && (
        <button type="button" className="ac-link" onClick={async () => setMsg(await resendConfirmation(email))}>
          Renvoyer l'e-mail de confirmation
        </button>
      )}
      <p className="ac-hint">Sans compte, vous jouez en invité : votre progression reste dans ce navigateur. En créant un compte, elle est reprise et vous la retrouvez sur tous vos appareils.</p>
    </div>
  );
}

/** Premier passage après la connexion : le pseudo (unique). L'avatar est donné d'office, il se change dans le compte. */
export function CreateProfile({ onCreated }) {
  const [pseudo, setPseudo] = useState(() => { const n = profile().name; return n === 'Joueur' ? '' : n; });
  const [avatar] = useState(startAvatar);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const check = usePseudoCheck(pseudo);
  const hero = HEROES.find((h) => h.nom === avatar);
  const ready = check.state === 'free';
  const submit = async (e) => {
    e.preventDefault();
    if (!ready) return;
    setBusy(true); setMsg(null);
    const r = await createProfile(pseudo, avatar);
    setBusy(false);
    if (r.error) setMsg(r);
    else onCreated?.({ pseudo: pseudo.trim(), avatar });
  };
  return (
    <form className="ac-form ac-create" onSubmit={submit}>
      <div className="ac-hero-card">
        {hero && <Face hero={hero} />}
        <div>
          <small>Bienvenue dans l'arène</small>
          <b className={pseudo.trim() ? '' : 'ph'}>{pseudo.trim() || 'Votre nom de héros'}</b>
          <em>Avatar : {avatar} — vous pourrez le changer dans votre compte</em>
        </div>
      </div>
      <label>
        <span>Choisissez votre pseudo</span>
        <input required maxLength={20} value={pseudo} autoFocus onChange={(e) => setPseudo(e.target.value)}
          placeholder="Ex. : Lame-de-Givre" aria-invalid={['bad', 'taken', 'banned'].includes(check.state)} />
      </label>
      <PseudoStatus check={check} />
      <p className="ac-forever">Choisissez bien : <b>le pseudo est définitif</b>, il ne pourra plus être changé.</p>
      <button type="submit" className="ac-main" disabled={busy || !ready}>Entrer dans l'arène</button>
      <Note msg={msg} />
    </form>
  );
}

/**
 * Bienvenue du nouveau joueur : grande illustration (Oka, sabre levé) avec son pseudo sur le ruban, 5 secondes,
 * puis la fenêtre se ferme. Un clic, Entrée ou Échap passent tout de suite.
 */
export function WelcomeSplash({ pseudo, avatar, onDone }) {
  // Le compte à rebours part une seule fois, même si l'accueil se redessine entre-temps (onDone change alors d'identité).
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; }, [onDone]);
  useEffect(() => {
    const id = setTimeout(() => done.current(), WELCOME_MS);
    const onKey = (e) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); done.current(); } };
    window.addEventListener('keydown', onKey, true);
    return () => { clearTimeout(id); window.removeEventListener('keydown', onKey, true); };
  }, []);
  const hero = HEROES.find((h) => h.nom === avatar);
  return (
    <div className="wl-back" onClick={onDone} role="dialog" aria-modal="true" aria-label={`Bienvenue, ${pseudo}`}>
      <div className={`wl ${WELCOME_ART ? 'has-art' : ''}`} style={WELCOME_ART ? { '--wl-art': `url("${WELCOME_ART}")` } : undefined}>
        {!WELCOME_ART && <span className="wl-rays" aria-hidden="true" />}
        {!WELCOME_ART && hero && <Face hero={hero} />}
        <div className="wl-banner"><small>Bienvenue dans l'arène</small><h2>{pseudo}</h2></div>
        <div className="wl-foot">
          <p>Votre compte est prêt : votre progression vous suit désormais sur tous vos appareils.</p>
          <span className="wl-timer" style={{ '--wl-ms': `${WELCOME_MS}ms` }}><i /></span>
          <em>Cliquez pour continuer</em>
        </div>
      </div>
    </div>
  );
}

/** Nouveau mot de passe, au retour d'un lien « mot de passe oublié ». */
export function NewPassword() {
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

