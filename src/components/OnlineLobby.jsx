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
import './online.css';

// Partie en cours, pour y revenir après avoir rechargé la page (propre à l'onglet).
const KEEP = 'mdh-partie';
const kept = () => { try { return sessionStorage.getItem(KEEP) ?? ''; } catch { return ''; } };
const keep = (code) => { try { if (code) sessionStorage.setItem(KEEP, code); else sessionStorage.removeItem(KEEP); } catch { /* stockage indisponible */ } };
const heroOf = (nom) => herosData.HerosData.find((h) => h.nom === nom) ?? herosData.HerosData.find((h) => h.nom === 'Bawal');

function Seat({ player, role, me }) {
  return (
    <div className={`ol-seat ${player ? '' : 'empty'} ${me ? 'me' : ''}`}>
      <span className="ol-face">{player ? <Face hero={heroOf(player.avatar)} /> : <i aria-hidden="true" />}</span>
      <b>{player ? player.pseudo : 'En attente…'}</b>
      <small>{role}{me ? ' · vous' : ''}</small>
    </div>
  );
}

export default function OnlineLobby({ initialCode = '', onBack }) {
  const account = useAccount();
  const signed = account.status === 'signed' && !!account.profile && !account.needsPseudo;
  // Le relais d'essai (deux onglets, `?reseau=local`) se passe de compte.
  const allowed = onlineMode === 'local' || (onlineMode === 'supabase' && signed);
  const [match, setMatch] = useState(null);
  const [code, setCode] = useState(initialCode);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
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
    <div className="online">
      <button type="button" className="sel-back" onClick={() => { leave(); onBack(); }}>‹ Accueil</button>
      <header className="ol-head">
        <h1>Duel en ligne</h1>
        <p>Chacun sur son écran. Invitez un adversaire avec un code, ou rejoignez sa partie.</p>
      </header>

      {!allowed ? (
        <section className="ol-card ol-gate">
          <b>{onlineMode === 'off' ? 'Le jeu en ligne n\'est pas configuré sur cette version.' : account.status === 'loading' ? 'Chargement du compte…' : 'Un compte est nécessaire pour jouer en ligne.'}</b>
          {onlineMode !== 'off' && account.status !== 'loading' && <p>Connectez-vous depuis l'accueil (en haut à droite), puis revenez ici : votre pseudo sera montré à votre adversaire.</p>}
        </section>
      ) : !match ? (
        <div className="ol-choices">
          <section className="ol-card">
            <h2>Créer une partie</h2>
            <p>Vous recevez un code à envoyer à votre adversaire.</p>
            <button type="button" className="ol-btn" disabled={busy} onClick={() => enter(createMatch)}>Créer une partie</button>
          </section>
          <section className="ol-card">
            <h2>Rejoindre une partie</h2>
            <p>Entrez le code que votre adversaire vous a envoyé.</p>
            <form onSubmit={(e) => { e.preventDefault(); if (typed.length === CODE_LENGTH) enter(() => joinMatch(typed)); }}>
              <input className="ol-code-input" value={code} onChange={(e) => setCode(cleanCode(e.target.value))} placeholder="CODE" aria-label="Code de la partie"
                maxLength={80} autoCapitalize="characters" autoComplete="off" spellCheck={false} />
              <button type="submit" className="ol-btn" disabled={busy || typed.length !== CODE_LENGTH}>Rejoindre</button>
            </form>
          </section>
        </div>
      ) : (
        <section className="ol-card ol-room">
          <div className="ol-seats">
            <Seat player={match.host} role="Hôte" me={match.role === 'host'} />
            <span className="ol-vs" aria-hidden="true">VS</span>
            <Seat player={match.guest} role="Invité" me={match.role === 'guest'} />
          </div>
          {cancelled ? (
            <p className="ol-status off">L'hôte a annulé la partie.</p>
          ) : both ? (
            <p className="ol-status on">Les deux joueurs sont là.</p>
          ) : (
            <>
              <p className="ol-status">En attente de votre adversaire…</p>
              <div className="ol-invite">
                <span className="ol-code" aria-label={`Code de la partie : ${match.code.split('').join(' ')}`}>{match.code}</span>
                <div className="ol-invite-btns">
                  <button type="button" className="ol-btn ghost" onClick={() => copy('code', match.code)}>{copied === 'code' ? 'Code copié' : 'Copier le code'}</button>
                  <button type="button" className="ol-btn ghost" onClick={() => copy('lien', inviteLink(match.code))}>{copied === 'lien' ? 'Lien copié' : 'Copier le lien'}</button>
                </div>
                <small>Envoyez ce code ou ce lien à votre adversaire.</small>
              </div>
            </>
          )}
          <button type="button" className="ol-btn ghost quit" onClick={leave}>{cancelled ? 'Retour' : match.role === 'host' ? 'Annuler la partie' : 'Quitter la partie'}</button>
        </section>
      )}
      {error && <p className="ol-error" role="alert">{error}</p>}
      {onlineMode === 'local' && <span className="ol-dev">Relais d'essai : deux onglets de ce navigateur</span>}
    </div>
  );
}
