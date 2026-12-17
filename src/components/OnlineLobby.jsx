/**
 * Duel en ligne : créer une partie (elle reçoit un code d'invitation et un lien à envoyer), ou en rejoindre une avec
 * son code, puis le salon où les deux joueurs se retrouvent. Chacun est sur son propre écran : à ne pas confondre
 * avec « Entre amis », qui se joue à deux sur le même écran.
 *
 * `initialCode` : code reçu par un lien d'invitation (`?partie=…`), rejoint d'entrée.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import herosData from '../data/HerosData.json';
import { useAccount } from '../ui/account';
import { CODE_LENGTH, cleanCode, createMatch, inviteLink, joinMatch, leaveMatch, onlineMode, watchMatch } from '../net/duel';
import { Face } from './AccountForms';
import AccountModal from './AccountModal';
import './online.css';

// Fond de l'écran : l'illustration de la carte « En ligne », passée en sépia comme le fantôme du choix des factions.
// En tête des encarts : leur illustration si elle existe (prompts dans docs/prompts-accueil.md, « Écran En ligne »),
// et pour l'encart « compte nécessaire », Merlo sans compte (en-ligne-compte), à défaut le bureau au profil (accueil-compte).
const ARTS = import.meta.glob('../assets/ui/{en-ligne,en-ligne-creer,en-ligne-rejoindre,en-ligne-compte,en-ligne-annulee,accueil-compte}.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' });
const art = (name) => Object.entries(ARTS).find(([path]) => path.replace(/^.*\//, '').replace(/\.\w+$/, '') === name)?.[1];
const BG_ART = art('en-ligne');
const CREATE_ART = art('en-ligne-creer');
const JOIN_ART = art('en-ligne-rejoindre');
const ACCOUNT_ART = art('en-ligne-compte') ?? art('accueil-compte');
const CANCEL_ART = art('en-ligne-annulee'); // Jindo déconnecté : la partie a été annulée

/** Bandeau illustré en tête d'un encart (rien si l'image manque). */
const CardArt = ({ src, children }) => (src ? <div className="ol-art" style={{ '--art': `url("${src}")` }}>{children}</div> : null);

/** Les six cases du code : chaque lettre dans sa case gravée. Le vrai champ, invisible, est posé par-dessus. */
function CodeSlots({ value, children }) {
  return (
    <div className="ol-slots">
      {Array.from({ length: CODE_LENGTH }, (_, i) => <span key={i} className={value[i] ? 'full' : i === value.length ? 'next' : ''}>{value[i] ?? ''}</span>)}
      {children}
    </div>
  );
}

// Partie en cours, pour y revenir après avoir rechargé la page (propre à l'onglet).
const KEEP = 'mdh-partie';
const kept = () => { try { return sessionStorage.getItem(KEEP) ?? ''; } catch { return ''; } };
const keep = (code) => { try { if (code) sessionStorage.setItem(KEEP, code); else sessionStorage.removeItem(KEEP); } catch { /* stockage indisponible */ } };
const heroOf = (nom) => herosData.HerosData.find((h) => h.nom === nom) ?? herosData.HerosData.find((h) => h.nom === 'Bawal');

// Icônes des boutons de copie (dessinées, pas d'émoji).
const CopyIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
);
const LinkIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
);
const BrokenIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 15l-2 2a3 3 0 0 1-4.2-4.2l2-2M15 9l2-2a3 3 0 0 1 4.2 4.2l-2 2" /><path d="M8 3v3M3 8h3M16 21v-3M21 16h-3" /></svg>
);
// Les trois avantages du compte, en icônes dessinées.
const PERKS = [
  { text: 'Votre pseudo face à votre adversaire', d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0' },
  { text: 'Vos duels en ligne dans vos statistiques', d: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
  { text: 'Votre progression sur tous vos appareils', d: 'M3 5h13v9H3zM7 18h5M18 9h3v11h-3z' },
];
const CheckIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

// L'hôte joue le camp bleu (A), l'invité le camp rouge (B), comme sur le plateau.
function Seat({ player, role, me, side }) {
  return (
    <div className={`ol-seat ${side} ${player ? '' : 'empty'} ${me ? 'me' : ''}`}>
      <span className="ol-face">{player ? <Face hero={heroOf(player.avatar)} /> : <i aria-hidden="true" />}</span>
      <b>{player ? player.pseudo : 'En attente…'}</b>
      <small>{role}{me ? ' · vous' : ''}</small>
    </div>
  );
}

export default function OnlineLobby({ initialCode = '', onBack, onStart }) {
  const account = useAccount();
  const signed = account.status === 'signed' && !!account.profile && !account.needsPseudo;
  // Le relais d'essai (deux onglets, `?reseau=local`) se passe de compte.
  const allowed = onlineMode === 'local' || (onlineMode === 'supabase' && signed);
  const [match, setMatch] = useState(null);
  const [code, setCode] = useState(initialCode);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [signIn, setSignIn] = useState(null); // fenêtre de connexion : 'in' (se connecter) ou 'up' (créer un compte)
  const tried = useRef(false);

  const enter = useCallback(async (job) => {
    setBusy(true); setError('');
    try { const m = await job(); keep(m.code); setMatch(m); } catch (e) { setError(e.message); keep(''); } finally { setBusy(false); }
  }, []);
  // Lien d'invitation, ou page rechargée en pleine partie : on entre directement.
  useEffect(() => {
    if (!allowed || tried.current) return;
    const c = cleanCode(initialCode) || kept();
    if (c.length !== CODE_LENGTH) return;
    tried.current = true;
    enter(() => joinMatch(c));
  }, [allowed, initialCode, enter]);
  // Le salon suit la partie : l'adversaire arrive, repart, ou l'hôte annule.
  const id = match?.id;
  // Une nouvelle arrivée après mon départ (ma place rendue) ne me ramène pas au salon.
  useEffect(() => (id ? watchMatch(id, (m) => setMatch((cur) => (cur?.id === m.id && m.role ? m : cur))) : undefined), [id]);

  // Les deux joueurs sont là : le temps de se voir, puis chacun passe au choix de sa faction.
  const full = !!match?.guest && !!match?.role && match.status !== 'annulee';
  useEffect(() => {
    if (!full) return undefined;
    const t = setTimeout(() => onStart?.(match), 2200);
    return () => clearTimeout(t);
  }, [full, match, onStart]);

  const leave = () => {
    if (match && !['finie', 'annulee'].includes(match.status)) leaveMatch(match.id).catch(() => {});
    keep(''); setMatch(null); setCode(''); setError('');
  };
  const copy = async (what, text) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); setTimeout(() => setCopied(''), 1800); } catch { setError('Copie impossible : sélectionnez le texte à la main.'); }
  };

  const typed = cleanCode(code);
  const cancelled = match?.status === 'annulee';
  const both = !!match?.guest && !cancelled;
  return (
    <div className="ol-screen">
      {BG_ART && <img className="ol-ghost" src={BG_ART} alt="" draggable={false} aria-hidden="true" />}
      <span className="ol-frame" aria-hidden="true" />
      <button type="button" className="sel-back" onClick={() => { leave(); onBack(); }}>‹ Accueil</button>
      <header className="ol-head">
        <h1>Duel en ligne</h1>
        <span className="ol-rule" aria-hidden="true"><i /></span>
        <p>Chacun sur son écran. Invitez un adversaire avec un code, ou rejoignez sa partie.</p>
      </header>

      {!allowed ? (
        <section className="ol-card ol-gate">
          <CardArt src={ACCOUNT_ART} />
          <div className="ol-gate-body">
            {onlineMode === 'off' ? (
              <b>Le jeu en ligne n'est pas configuré sur cette version.</b>
            ) : account.status === 'loading' ? (
              <b>Chargement du compte…</b>
            ) : (
              <>
                <h2>Un compte pour jouer en ligne</h2>
                <span className="ol-rule" aria-hidden="true"><i /></span>
                <ul className="ol-perks">
                  {PERKS.map((p) => (
                    <li key={p.text}><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={p.d} /></svg></span>{p.text}</li>
                  ))}
                </ul>
                <button type="button" className="btn btn-epic ol-epic" onClick={() => setSignIn('in')}>
                  {account.status === 'signed' ? 'Choisir mon pseudo ›' : 'Se connecter ›'}
                </button>
                {account.status !== 'signed' && (
                  <div className="ol-signup">
                    <span>Pas encore de compte ?</span>
                    <button type="button" className="ol-copy" onClick={() => setSignIn('up')}>Créer un compte</button>
                    <small>Gratuit, en quelques secondes.</small>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      ) : !match ? (
        <div className="ol-choices">
          <section className="ol-card">
            <CardArt src={CREATE_ART} />
            <div className="ol-card-body">
              <h2>Créer une partie</h2>
              <p>Vous recevez un code d'invitation, à envoyer à votre adversaire par message.</p>
              <button type="button" className="btn btn-epic ol-epic" disabled={busy} onClick={() => enter(createMatch)}>Créer la partie ›</button>
            </div>
          </section>
          <span className="ol-or" aria-hidden="true">ou</span>
          <section className="ol-card">
            <CardArt src={JOIN_ART} />
            <div className="ol-card-body">
              <h2>Rejoindre une partie</h2>
              <p>Entrez les six lettres du code, ou collez le lien reçu.</p>
              <form onSubmit={(e) => { e.preventDefault(); if (typed.length === CODE_LENGTH) enter(() => joinMatch(typed)); }}>
                <CodeSlots value={typed}>
                  <input className="ol-code-input" value={code} onChange={(e) => setCode(cleanCode(e.target.value))} aria-label="Code de la partie"
                    maxLength={80} autoCapitalize="characters" autoComplete="off" spellCheck={false} />
                </CodeSlots>
                <button type="submit" className="btn btn-epic ol-epic" disabled={busy || typed.length !== CODE_LENGTH}>Rejoindre ›</button>
              </form>
            </div>
          </section>
        </div>
      ) : (
        cancelled ? (
          // L'hôte a annulé : plus de portraits ni de VS, seulement l'alerte (et Jindo déconnecté, si son image existe).
          <section className="ol-card ol-cancel" role="alert">
            <CardArt src={CANCEL_ART} />
            <div className="ol-card-body">
              <span className="ol-alert-icon"><BrokenIcon /></span>
              <h2>Partie annulée</h2>
              <p>L'hôte a annulé la partie avant votre arrivée. Demandez-lui un nouveau code, ou créez votre propre partie.</p>
              <button type="button" className="btn btn-epic ol-epic" onClick={leave}>Retour aux parties ›</button>
            </div>
          </section>
        ) : (
        <section className="ol-card ol-room">
          <CardArt src={BG_ART} />
          <div className="ol-seats">
            <Seat player={match.host} role="Hôte" side="a" me={match.role === 'host'} />
            <span className="ol-vs" aria-hidden="true"><span>VS</span></span>
            <Seat player={match.guest} role="Invité" side="b" me={match.role === 'guest'} />
          </div>
          {both ? (
            <p className="ol-status on">Les deux joueurs sont là. Choix des factions…</p>
          ) : (
            <>
              <p className="ol-status">En attente de votre adversaire…</p>
              <div className="ol-invite">
                <small>Code de la partie</small>
                <span className="ol-code" aria-label={`Code de la partie : ${match.code.split('').join(' ')}`}><CodeSlots value={match.code} /></span>
                <div className="ol-invite-btns">
                  <button type="button" className={`ol-copy ${copied === 'code' ? 'done' : ''}`} onClick={() => copy('code', match.code)}>
                    {copied === 'code' ? <CheckIcon /> : <CopyIcon />}{copied === 'code' ? 'Code copié' : 'Copier le code'}
                  </button>
                  <button type="button" className={`ol-copy ${copied === 'lien' ? 'done' : ''}`} onClick={() => copy('lien', inviteLink(match.code))}>
                    {copied === 'lien' ? <CheckIcon /> : <LinkIcon />}{copied === 'lien' ? 'Lien copié' : 'Copier le lien'}
                  </button>
                </div>
                <small>Envoyez ce code ou ce lien à votre adversaire : la partie commence dès qu'il arrive.</small>
              </div>
            </>
          )}
          <button type="button" className="ol-sub quit" onClick={leave}>{match.role === 'host' ? 'Annuler la partie' : 'Quitter la partie'}</button>
        </section>
        )
      )}
      {error && <p className="ol-error" role="alert">{error}</p>}
      {signIn && <AccountModal mode={signIn} onClose={() => setSignIn(null)} />}
      {onlineMode === 'local' && <span className="ol-dev">Relais d'essai : deux onglets de ce navigateur</span>}
    </div>
  );
}
