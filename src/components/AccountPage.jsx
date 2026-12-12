/**
 * Page du compte (plein écran, joueur connecté) : à gauche la carte du joueur (portrait, pseudo définitif, rang,
 * niveau, bilan), à droite quatre rubriques — Profil (portrait), Hauts faits, Paramètres (son), Sécurité.
 */
import { useEffect, useState } from 'react';
import herosData from '../data/HerosData.json';
import { factionBgUrl, heroImageUrl } from './sprites';
import { MusicSliders } from './MusicControl';
import GameIcon from './GameIcon';
import { profile } from '../ui/profile';
import { FEATS, FEAT_GROUPS, nextRank } from '../ui/feats';
import { changeAvatar, deleteAccount, setNewPassword, signOut, useAccount } from '../ui/account';
import { AvatarPicker, Face, Note, PasswordCheck } from './AccountForms';
import './legal.css';
import './account.css';

const HEROES = herosData.HerosData.filter((h) => !h.bientot && heroImageUrl(h));

/** Date d'inscription, en clair (« décembre 2026 »). */
const since = (iso) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : null);

/** Emblème du rang : l'image peinte si elle existe (docs/prompts-progression.md), sinon un écu dessiné. */
export function RankBadge({ rank, level, size = 44 }) {
  return (
    <span className={`acp-rank r-${rank.id}`} style={{ '--rk': `${size}px` }} title={`${rank.name} · niveau ${level}`}>
      <GameIcon name={`rangs/${rank.id}`} size={size} fallback={<svg viewBox="0 0 40 46" aria-hidden="true"><path d="M20 2 37 8v14c0 11-7.5 18.5-17 22C10.5 40.5 3 33 3 22V8z" /></svg>} />
      <b>{level}</b>
    </span>
  );
}

/** Anneau du taux de victoire (SVG), avec le pourcentage au centre. */
function WinRing({ rate }) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <svg className="acp-ring" viewBox="0 0 84 84" role="img" aria-label={`${rate} % de victoires`}>
      <circle cx="42" cy="42" r={r} className="track" />
      <circle cx="42" cy="42" r={r} className="fill" strokeDasharray={`${(c * rate) / 100} ${c}`} transform="rotate(-90 42 42)" />
      <text x="42" y="40" textAnchor="middle">{rate}<tspan>%</tspan></text>
      <text x="42" y="56" textAnchor="middle" className="sub">réussite</text>
    </svg>
  );
}

/** Carte d'identité du joueur : portrait sur le décor de sa faction, pseudo (définitif), rang, niveau et bilan. */
function IdCard({ pseudo, avatar, email, createdAt, games, wins }) {
  const hero = HEROES.find((h) => h.nom === avatar);
  const bg = hero && factionBgUrl(hero);
  const me = profile();
  const rate = games ? Math.round((wins / games) * 100) : 0;
  const next = nextRank(me.level);
  const featCount = FEATS.filter((f) => !f.soon).length;
  return (
    <section className="acp-id" style={bg ? { '--acp-bg': `url("${bg}")` } : undefined}>
      <div className="acp-portrait">{hero && <Face hero={hero} />}</div>
      <h2>{pseudo}</h2>
      <span className="acp-badge" title="Le pseudo est acquis à vie"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2h.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm1.6 0h3.8V5a1.9 1.9 0 0 0-3.8 0z" /></svg>Pseudo définitif</span>
      {email && <small className="acp-mail">{email}</small>}
      {createdAt && <small className="acp-since">Membre depuis {since(createdAt)}</small>}

      <div className="acp-progress">
        <RankBadge rank={me.rank} level={me.level} />
        <div>
          <span className="acp-rank-name">{me.rank.name} <small>· Niveau {me.level}</small></span>
          <span className="acp-xp"><i style={{ width: `${Math.round(me.progress * 100)}%` }} /></span>
          <small className="acp-xp-text">{me.xpInLevel} / {me.xpPerLevel} XP{next ? ` · ${next.name} au niveau ${next.from}` : ''}</small>
        </div>
      </div>

      <div className="acp-record">
        <WinRing rate={rate} />
        <ul>
          <li className="w"><GameIcon name="ui/victoire" size={20} fallback="" /><b>{wins}</b><span>victoire{wins > 1 ? 's' : ''}</span></li>
          <li className="l"><GameIcon name="ui/ko" size={20} fallback="" /><b>{games - wins}</b><span>défaite{games - wins > 1 ? 's' : ''}</span></li>
          <li><GameIcon name="ui/des" size={20} fallback="" /><b>{games}</b><span>duel{games > 1 ? 's' : ''} contre l'IA</span></li>
          <li><GameIcon name="ui/regle" size={20} fallback="" /><b>{me.unlocked.size}</b><span>haut{me.unlocked.size > 1 ? 's' : ''} fait{me.unlocked.size > 1 ? 's' : ''} sur {featCount}</span></li>
        </ul>
      </div>
      {games > 0 && <span className="acp-split" aria-hidden="true"><i style={{ width: `${rate}%` }} /></span>}
    </section>
  );
}

/** Le livre des hauts faits, par catégorie : débloqués en or, les autres grisés avec leur condition. */
function FeatsBook({ unlocked }) {
  return FEAT_GROUPS.map((g) => {
    const list = FEATS.filter((f) => f.group === g.id);
    const got = list.filter((f) => unlocked.has(f.id)).length;
    return (
      <Panel key={g.id} title={<>{g.name} <small className="acp-count">{got} / {list.length}</small></>} hint={g.hint}>
        <ul className="acp-feats">
          {list.map((f) => {
            const on = unlocked.has(f.id);
            const xp = f.xp || f.lessonXp;
            return (
              <li key={f.id} className={on ? 'on' : f.soon ? 'soon' : ''}>
                <span className="acp-feat-ico"><GameIcon name={`hauts-faits/${f.id}`} size={40} fallback={<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" /><path d="M20 9l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L20 25.5l-6.5 3.4 1.3-7.2-5.3-5.1 7.3-1z" /></svg>} /></span>
                <span className="acp-feat-text"><b>{f.name}</b><small>{f.desc}</small></span>
                <span className="acp-feat-xp">{on ? 'Obtenu' : f.soon ? 'Bientôt' : xp ? `+${xp} XP` : ''}</span>
              </li>
            );
          })}
        </ul>
      </Panel>
    );
  });
}

/** Bloc de la page : un titre, une phrase d'aide et son contenu. */
function Panel({ title, hint, danger, children }) {
  return (
    <section className={`acp-panel ${danger ? 'danger' : ''}`}>
      <h3>{title}</h3>
      {hint && <p className="acp-hint">{hint}</p>}
      {children}
    </section>
  );
}

/** Mot de passe : en changer (compte connecté), avec la jauge et la confirmation. */
function ChangePassword() {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (pw.length < 8) { setMsg({ error: 'Mot de passe : 8 caractères au moins.' }); return; }
    if (pw !== pw2) { setMsg({ error: 'Les deux mots de passe ne sont pas identiques.' }); return; }
    setBusy(true); const r = await setNewPassword(pw); setBusy(false);
    setMsg(r.error ? r : { info: 'Mot de passe changé.' });
    if (!r.error) { setPw(''); setPw2(''); }
  };
  return (
    <form className="ac-form" onSubmit={submit}>
      <label><span>Nouveau mot de passe</span><input type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></label>
      <label><span>Confirmer</span><input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} aria-invalid={pw2 !== '' && pw2 !== pw} /></label>
      <PasswordCheck pw={pw} pw2={pw2} />
      <button type="submit" className="ac-main acp-short" disabled={busy || !pw}>Changer le mot de passe</button>
      <Note msg={msg} />
    </form>
  );
}

/** Suppression du compte, confirmée en tapant son pseudo. */
function DeleteAccount({ pseudo }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  if (!open) return <button type="button" className="ac-danger acp-short" onClick={() => setOpen(true)}>Supprimer mon compte</button>;
  return (
    <div className="ac-confirm" role="alertdialog" aria-labelledby="ac-del-title">
      <h3 id="ac-del-title">Supprimer le compte ?</h3>
      <p>Votre profil, votre pseudo et votre progression seront effacés <b>définitivement</b>. Pour confirmer, tapez votre pseudo :</p>
      <input value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Votre pseudo" />
      <div className="ac-actions">
        <button type="button" className="ac-ghost" onClick={() => { setOpen(false); setTyped(''); }}>Annuler</button>
        <button type="button" className="ac-danger" disabled={busy || typed.trim().toLowerCase() !== pseudo.toLowerCase()}
          onClick={async () => { setBusy(true); const r = await deleteAccount(); setBusy(false); if (r.error) setMsg(r); }}>Supprimer définitivement</button>
      </div>
      <Note msg={msg} />
    </div>
  );
}

const SECTIONS = [
  { id: 'profil', label: 'Profil' },
  { id: 'hauts-faits', label: 'Hauts faits' },
  { id: 'parametres', label: 'Paramètres' },
  { id: 'securite', label: 'Sécurité' },
];

/** `tab` : la rubrique ouverte au départ. Échap ou « Accueil » ferment la page ; elle se ferme seule à la déconnexion. */
export default function AccountPage({ tab: startTab = 'profil', onClose }) {
  const account = useAccount();
  const [tab, setTab] = useState(SECTIONS.some((s) => s.id === startTab) ? startTab : 'profil');
  const signed = account.status === 'signed' && account.profile && !account.needsPseudo;
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  useEffect(() => { if (!signed && account.status !== 'loading') onClose(); }, [signed, account.status, onClose]);
  if (!signed) return null;
  const p = account.profile;
  const me = profile();

  let main;
  if (tab === 'parametres') {
    main = <Panel title="Son" hint="Volume de la musique et des effets, gardé sur cet appareil."><MusicSliders /></Panel>;
  } else if (tab === 'securite') {
    main = (
      <>
        <Panel title="Adresse e-mail" hint="L'adresse de connexion du compte."><p className="acp-value">{account.email}</p></Panel>
        <Panel title="Mot de passe" hint="8 caractères au moins. Connecté avec Google ? Vous pouvez aussi en définir un."><ChangePassword /></Panel>
        <Panel title="Session"><button type="button" className="ac-ghost acp-short" onClick={signOut}>Se déconnecter</button></Panel>
        <Panel title="Zone de danger" hint="La suppression efface votre profil et votre progression, sans retour possible." danger>
          <DeleteAccount pseudo={p.pseudo} />
        </Panel>
      </>
    );
  } else if (tab === 'hauts-faits') {
    main = <FeatsBook unlocked={me.unlocked} />;
  } else {
    main = (
      <Panel title="Portrait" hint="Le héros qui vous représente : sur l'accueil, et bientôt face à vos adversaires.">
        <AvatarPicker value={p.avatar} onPick={(a) => { if (a !== p.avatar) changeAvatar(a); }} />
      </Panel>
    );
  }

  return (
    <div className="acp" role="dialog" aria-modal="true" aria-label="Mon compte">
      <header className="acp-top">
        <button type="button" className="acp-back" onClick={onClose}><span aria-hidden="true">‹</span> Accueil</button>
        <h1>Mon compte</h1>
        <nav className="acp-tabs" role="tablist">
          {SECTIONS.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={tab === s.id} className={tab === s.id ? 'on' : ''}
              onClick={() => setTab(s.id)}>{s.label}</button>
          ))}
        </nav>
      </header>
      <div className="acp-body">
        <IdCard pseudo={p.pseudo} avatar={p.avatar} email={account.email} createdAt={p.created_at} games={p.games} wins={p.wins} />
        <div className="acp-main" key={tab}>{main}</div>
      </div>
    </div>
  );
}
