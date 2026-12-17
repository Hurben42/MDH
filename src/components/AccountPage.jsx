/**
 * Page du compte (plein écran, joueur connecté) : à gauche la carte du joueur (portrait à changer d'un clic sur le
 * crayon, pseudo, rang, niveau, bilan), à droite quatre rubriques — Profil (informations du compte, mot de passe,
 * session), Statistiques, Hauts faits, Paramètres (les réglages du jeu, appliqués au lancement de chaque partie).
 */
import { useEffect, useState } from 'react';
import herosData from '../data/HerosData.json';
import { factionBgUrl, factionEmblemUrl, heroImageUrl } from './sprites';
import { MusicSliders } from './MusicControl';
import { Switch } from './GameMenu';
import { toggleSound, useSoundOff } from '../ui/sound';
import { AI_LEVELS, AI_PACES, resetSettings, setSettings, useSettings } from '../ui/settings';
import { FACTIONS_INFO } from '../data/factionsInfo';
import GameIcon from './GameIcon';
import { profile } from '../ui/profile';
import { FEATS, FEAT_GROUPS, nextRank } from '../ui/feats';
import { statsSummary } from '../ui/stats';
import { changeAvatar, checkPassword, deleteAccount, setNewPassword, signOut, useAccount } from '../ui/account';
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

/** Anneau du bilan : l'arc doré des victoires, le rouge des défaites, le nombre de duels au centre. */
function DuelRing({ wins, losses }) {
  const r = 52, c = 2 * Math.PI * r, games = wins + losses, gap = games && wins && losses ? 4 : 0;
  const w = games ? (c * wins) / games : 0;
  return (
    <svg className="acp-duel-ring" viewBox="0 0 130 130" role="img" aria-label={`${games} duels : ${wins} victoires, ${losses} défaites`}>
      <circle cx="65" cy="65" r={r} className="track" />
      {losses > 0 && <circle cx="65" cy="65" r={r} className="l" strokeDasharray={`${Math.max(0, c - w - gap)} ${c}`} transform={`rotate(${-90 + ((w + gap / 2) / c) * 360} 65 65)`} />}
      {wins > 0 && <circle cx="65" cy="65" r={r} className="w" strokeDasharray={`${Math.max(0, w - gap)} ${c}`} transform={`rotate(${-90 + ((gap / 2) / c) * 360} 65 65)`} />}
      <text x="65" y="66" textAnchor="middle">{games}</text>
      <text x="65" y="86" textAnchor="middle" className="sub">{games > 1 ? 'duels' : 'duel'}</text>
    </svg>
  );
}

/** Carte d'identité du joueur : portrait sur le décor de sa faction, pseudo (définitif), rang, niveau et bilan. */
function IdCard({ pseudo, avatar, createdAt, games, wins, onEditAvatar }) {
  const hero = HEROES.find((h) => h.nom === avatar);
  const bg = hero && factionBgUrl(hero);
  const me = profile();
  const rate = games ? Math.round((wins / games) * 100) : 0;
  const next = nextRank(me.level);
  const featCount = FEATS.filter((f) => !f.soon).length;
  return (
    <section className="acp-id" style={bg ? { '--acp-bg': `url("${bg}")` } : undefined}>
      <div className="acp-portrait">
        {hero && <Face hero={hero} />}
        <button type="button" className="acp-edit" onClick={onEditAvatar} title="Changer de portrait" aria-label="Changer de portrait">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M13.6 2.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L7.2 16.6 3 17.6l1-4.2zM12.2 5.4 5.8 11.8l-.5 2.1 2.1-.5 6.4-6.4z" /></svg>
        </button>
        {/* Le grade, en médaille qui pend sous le portrait. */}
        <span className="acp-medal"><RankBadge rank={me.rank} level={me.level} size={64} /></span>
      </div>
      <h2>{pseudo}</h2>
      {createdAt && <small className="acp-since">Membre depuis {since(createdAt)}</small>}

      <div className="acp-progress">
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
/** « Obtenu le 15 décembre 2026 », ou « Obtenu » pour un haut fait gagné avant que la date soit gardée. */
function featDate(day) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day ?? '');
  if (!m) return 'Obtenu';
  return `Obtenu le ${new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
}

function FeatsBook({ unlocked, dates = {} }) {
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
                <span className="acp-feat-ico"><GameIcon name={`hauts-faits/${f.id}`} size={40} fallback={f.faction && factionEmblemUrl(f.faction) ? <img className="acp-feat-emblem" src={factionEmblemUrl(f.faction)} alt="" draggable={false} /> : <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" /><path d="M20 9l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L20 25.5l-6.5 3.4 1.3-7.2-5.3-5.1 7.3-1z" /></svg>} /></span>
                <span className="acp-feat-text"><b>{f.name}</b><small>{f.desc}</small></span>
                <span className="acp-feat-xp">{on ? featDate(dates[f.id]) : f.soon ? 'Bientôt' : xp ? `+${xp} XP` : ''}</span>
              </li>
            );
          })}
        </ul>
      </Panel>
    );
  });
}

const plural = (n, one, many = `${one}s`) => `${n} ${n > 1 ? many : one}`;

/** Un podium de factions (les plus jouées, gagnées ou affrontées) : emblème, nom et nombre de duels. */
function FactionTop({ title, list, unit }) {
  return (
    <div className="acp-top3">
      <h4>{title}</h4>
      {list.length ? (
        <ol>
          {list.map(({ key, count }, i) => (
            <li key={key}>
              <span className="acp-place">{i + 1}</span>
              {factionEmblemUrl(key) ? <img className="acp-top3-emblem" src={factionEmblemUrl(key)} alt="" draggable={false} /> : <span className="acp-top3-emblem" />}
              <b>{factionName(key)}</b>
              <small>{plural(count, unit)}</small>
            </li>
          ))}
        </ol>
      ) : <p className="acp-empty">Pas encore de duel détaillé.</p>}
    </div>
  );
}

/** Rubrique Statistiques : bilan, parties par mode, factions et héros favoris. */
function StatsSection({ me }) {
  const st = statsSummary(me);
  const featCount = FEATS.filter((f) => !f.soon).length;
  if (!st.games && !st.modes.amis) {
    return (
      <Panel title="Statistiques" hint="Aucune partie enregistrée pour l'instant.">
        <p className="acp-empty">Jouez un duel contre l'IA ou entre amis : vos factions et vos héros favoris apparaîtront ici.</p>
      </Panel>
    );
  }
  return (
    <>
      <Panel title="Bilan" hint="Victoires et défaites des duels contre l'IA.">
        <div className="acp-record">
          <DuelRing wins={st.wins} losses={st.losses} />
          <div className="acp-wl">
            <div className="acp-wl-row w">
              <b>{st.wins}</b>
              <span>{st.wins > 1 ? 'victoires' : 'victoire'}</span>
              <em>{st.winRate} %</em>
            </div>
            <div className="acp-wl-row l">
              <b>{st.losses}</b>
              <span>{st.losses > 1 ? 'défaites' : 'défaite'}</span>
              <em>{st.lossRate} %</em>
            </div>
            <span className={`acp-wl-bar ${st.games ? '' : 'empty'}`} aria-hidden="true">
              <i className="w" style={{ flexGrow: st.wins }} />
              <i className="l" style={{ flexGrow: st.losses }} />
            </span>
          </div>
        </div>
        <ul className="acp-tiles">
          <li><span className="acp-medal-ico"><GameIcon name="ui/des" size={30} fallback="" /></span><b>{st.modes.ia}</b><span>contre l'IA</span></li>
          <li><span className="acp-medal-ico"><GameIcon name="ui/banniere" size={30} fallback="" /></span><b>{st.modes.amis}</b><span>entre amis</span></li>
          <li className="feats">
            <span className="acp-medal-ico"><GameIcon name="hauts-faits/premiere-victoire" size={30} fallback="" /></span>
            <b>{me.unlocked.size}<small> / {featCount}</small></b><span>hauts faits</span>
            <span className="acp-tile-bar" aria-hidden="true"><i style={{ width: `${Math.round((me.unlocked.size / Math.max(1, featCount)) * 100)}%` }} /></span>
          </li>
          <li className="soon"><span className="acp-medal-ico"><GameIcon name="hauts-faits/en-ligne-1" size={30} fallback="" /></span><b>—</b><span>en ligne</span><i className="acp-soon">Bientôt</i></li>
        </ul>
      </Panel>
      <Panel title="Factions" hint="D'après les duels contre l'IA, où votre camp est connu.">
        <div className="acp-top3s">
          <FactionTop title="Les plus jouées" list={st.played} unit="duel" />
          <FactionTop title="Les plus victorieuses" list={st.won} unit="victoire" />
          <FactionTop title="Les plus affrontées" list={st.faced} unit="duel" />
        </div>
      </Panel>
      <Panel title="Héros les plus joués">
        {st.heroes.length ? (
          <ol className="acp-heroes">
            {st.heroes.map(({ key, count }, i) => {
              const hero = HEROES.find((h) => h.nom === key);
              return (
                <li key={key}>
                  <span className="acp-place">{i + 1}</span>
                  {hero && <Face hero={hero} />}
                  <b>{key}</b>
                  <small>{hero ? factionName(hero.faction) : ''}</small>
                  <em>{plural(count, 'duel')}</em>
                </li>
              );
            })}
          </ol>
        ) : <p className="acp-empty">Pas encore de duel détaillé contre l'IA.</p>}
      </Panel>
      {st.legacyGames > 0 && (
        <p className="acp-legacy">{plural(st.legacyGames, 'duel joué', 'duels joués')} avant l'arrivée des statistiques {st.legacyGames > 1 ? 'comptent' : 'compte'} dans le bilan, sans le détail des factions et des héros.</p>
      )}
    </>
  );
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
function ChangePassword({ needsCurrent }) {
  const [current, setCurrent] = useState('');
  const [ok, setOk] = useState(!needsCurrent); // mot de passe actuel vérifié
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const verify = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null); const r = await checkPassword(current); setBusy(false);
    if (r.error) setMsg(r); else { setOk(true); setCurrent(''); }
  };
  if (!ok) {
    return (
      <form className="ac-form" onSubmit={verify}>
        <label><span>Mot de passe actuel</span><input type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} /></label>
        <button type="submit" className="ac-main acp-short" disabled={busy || !current}>{busy ? 'Vérification…' : 'Continuer'}</button>
        <Note msg={msg} />
      </form>
    );
  }
  const submit = async (e) => {
    e.preventDefault();
    if (pw.length < 8) { setMsg({ error: 'Mot de passe : 8 caractères au moins.' }); return; }
    if (pw !== pw2) { setMsg({ error: 'Les deux mots de passe ne sont pas identiques.' }); return; }
    setBusy(true); const r = await setNewPassword(pw); setBusy(false);
    setMsg(r.error ? r : { info: 'Mot de passe changé.' });
    if (!r.error) { setPw(''); setPw2(''); if (needsCurrent) setOk(false); }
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

/**
 * Choix du portrait, en fenêtre : à gauche l'aperçu du héros choisi (sur le décor de sa faction) et le tirage au
 * hasard, à droite les héros par faction. Rien n'est enregistré avant « Valider » ; « Annuler » ou Échap gardent l'ancien.
 */
function AvatarModal({ value, onClose }) {
  const [pick, setPick] = useState(value);
  const [draw, setDraw] = useState(0); // chaque tirage rouvre la liste sur la faction du héros tiré
  const hero = HEROES.find((h) => h.nom === pick);
  const bg = hero && factionBgUrl(hero);
  const random = () => {
    const others = HEROES.filter((h) => h.nom !== pick);
    setPick(others[Math.floor(Math.random() * others.length)].nom);
    setDraw((d) => d + 1);
  };
  const save = () => { if (pick !== value) changeAvatar(pick); onClose(); };
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key === 'Enter' && !e.target.closest?.('button')) { e.preventDefault(); save(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
  return (
    <div className="legal-back ac-back acp-modal-back" onClick={onClose}>
      <div className="legal account acp-avatar-modal" role="dialog" aria-modal="true" aria-labelledby="acp-av-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="legal-close" onClick={onClose} aria-label="Fermer">✕</button>
        <h2 className="ac-title" id="acp-av-title">Votre portrait</h2>
        <p className="acp-hint">Le héros qui vous représente : sur l'accueil, et bientôt face à vos adversaires.</p>
        <div className="acp-av-layout">
          <aside className="acp-av-preview" style={bg ? { '--acp-bg': `url("${bg}")` } : undefined}>
            <div className="acp-av-face" key={pick}>{hero && <Face hero={hero} />}</div>
            <b>{pick}</b>
            <small>{hero ? factionName(hero.faction) : ''}</small>
            <button type="button" className="ac-ghost acp-random" onClick={random}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm2 2.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm-4 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" /></svg>
              Au hasard
            </button>
          </aside>
          <AvatarPicker key={draw} value={pick} onPick={setPick} />
        </div>
        <footer className="acp-av-actions">
          <small>{pick === value ? 'Votre portrait actuel' : `Avant : ${value}`}</small>
          <button type="button" className="ac-ghost" onClick={onClose}>Annuler</button>
          <button type="button" className="ac-main acp-short" onClick={save} disabled={pick === value}>Valider</button>
        </footer>
      </div>
    </div>
  );
}

/** Une information du compte : son nom à gauche, la valeur à droite. */
function Info({ label, children }) {
  return <div className="acp-info"><span>{label}</span><b>{children}</b></div>;
}

const factionName = (f) => FACTIONS_INFO[f]?.nom ?? f.charAt(0).toUpperCase() + f.slice(1);
const dateTime = (iso) => (iso ? new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');
const PROVIDERS = { email: 'E-mail et mot de passe', google: 'Google' };

/** Rubrique Profil : informations du compte, mot de passe, session, suppression. */
function ProfileSection({ account }) {
  const p = account.profile;
  const hero = HEROES.find((h) => h.nom === p.avatar);
  const hasPassword = account.providers.includes('email');
  return (
    <>
      <Panel title="Informations du compte">
        <div className="acp-infos">
          <Info label="Pseudo">{p.pseudo} <small className="acp-lock">définitif</small></Info>
          <Info label="Adresse e-mail">{account.email}</Info>
          <Info label="Connexion">{account.providers.map((x) => PROVIDERS[x] ?? x).join(' · ') || '—'}</Info>
          <Info label="Membre depuis">{since(p.created_at) ?? '—'}</Info>
          <Info label="Dernière connexion">{dateTime(account.lastSignIn)}</Info>
          <Info label="Portrait">{hero ? `${hero.nom} · ${factionName(hero.faction)}` : '—'}</Info>
        </div>
      </Panel>
      <Panel title="Mot de passe" hint={hasPassword ? 'Pour en changer, confirmez d\'abord le mot de passe actuel.' : 'Vous vous connectez avec Google : vous pouvez aussi définir un mot de passe.'}>
        <ChangePassword needsCurrent={hasPassword} />
      </Panel>
      <Panel title="Session" hint="Vous retrouverez votre compte en vous reconnectant, sur cet appareil ou un autre.">
        <button type="button" className="ac-ghost acp-short" onClick={signOut}>Se déconnecter</button>
      </Panel>
      <Panel title="Zone de danger" hint="La suppression efface votre profil et votre progression, sans retour possible." danger>
        <DeleteAccount pseudo={p.pseudo} />
      </Panel>
    </>
  );
}

/** Choix parmi quelques valeurs, en boutons côte à côte. */
function Choice({ options, value, onChange, label }) {
  return (
    <span className="acp-choice" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className={value === o.id ? 'on' : ''}
          onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </span>
  );
}

/** Une ligne de réglage : nom, explication, et la commande. */
function Setting({ name, hint, children }) {
  return (
    <div className="acp-setting">
      <span><b>{name}</b>{hint && <small>{hint}</small>}</span>
      <span className="acp-ctl">{children}</span>
    </div>
  );
}

/** Rubrique Paramètres : les réglages avec lesquels chaque partie démarre (ceux du menu en jeu), et le son. */
function SettingsSection() {
  const s = useSettings();
  const soundOff = useSoundOff();
  return (
    <>
      <Panel title="Partie" hint="Appliqués au lancement de chaque duel ; ce que vous changez en partie est retenu ici.">
        <Setting name="Niveau de l'IA" hint="Le niveau proposé sur l'accueil">
          <Choice options={AI_LEVELS} value={s.aiLevel} onChange={(v) => setSettings({ aiLevel: v })} label="Niveau de l'IA" />
        </Setting>
        <Setting name="Rythme de l'IA" hint="Le temps laissé pour suivre chacun de ses gestes">
          <Choice options={AI_PACES} value={s.aiPace} onChange={(v) => setSettings({ aiPace: v })} label="Rythme de l'IA" />
        </Setting>
        <Setting name="Chrono entre amis" hint="Proposé d'office avant chaque partie sur le même écran (40 s par activation, +10 s à chaque action). Contre l'IA, le chrono est toujours actif.">
          <Switch on={s.friendsTimer} onChange={(v) => setSettings({ friendsTimer: v })} label="Chrono entre amis" />
        </Setting>
      </Panel>
      <Panel title="Plateau">
        <Setting name="Vue dégagée" hint="Décors et héros en silhouettes transparentes (ou maintenir Maj en partie)">
          <Switch on={s.xray} onChange={(v) => setSettings({ xray: v })} label="Vue dégagée" />
        </Setting>
        <Setting name="Portées" hint="Contours du tir, du sort et des compétences depuis la case survolée">
          <Switch on={s.ranges} onChange={(v) => setSettings({ ranges: v })} label="Portées" />
        </Setting>
        <Setting name="Zoom de départ" hint="Aussi à la molette en partie">
          <input type="range" className="gold-range" min="100" max="300" step="5" value={Math.round(s.zoom * 100)} aria-label="Zoom de départ"
            style={{ '--p': `${((s.zoom * 100 - 100) / 200) * 100}%` }}
            onChange={(e) => setSettings({ zoom: Number(e.target.value) / 100 })} />
          <b className="acp-num">{Math.round(s.zoom * 100)} %</b>
        </Setting>
      </Panel>
      <Panel title="Son">
        <Setting name="Son" hint="Tout couper ou remettre">
          <Switch on={!soundOff} onChange={toggleSound} label="Son" />
        </Setting>
        <div className="acp-sliders"><MusicSliders /></div>
      </Panel>
      <p className="acp-reset">
        <button type="button" className="ac-link" onClick={resetSettings}>Remettre les réglages d'origine</button>
        <small>Gardés sur cet appareil.</small>
      </p>
    </>
  );
}

const SECTIONS = [
  { id: 'profil', label: 'Profil' },
  { id: 'statistiques', label: 'Statistiques' },
  { id: 'hauts-faits', label: 'Hauts faits' },
  { id: 'parametres', label: 'Paramètres' },
];

/** `tab` : la rubrique ouverte au départ. Échap ou « Accueil » ferment la page ; elle se ferme seule à la déconnexion. */
export default function AccountPage({ tab: startTab = 'profil', onClose }) {
  const account = useAccount();
  const [tab, setTab] = useState(SECTIONS.some((s) => s.id === startTab) ? startTab : 'profil');
  const [editAvatar, setEditAvatar] = useState(false);
  const signed = account.status === 'signed' && account.profile && !account.needsPseudo;
  useEffect(() => {
    if (editAvatar) return undefined; // Échap ferme d'abord la fenêtre du portrait
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, editAvatar]);
  useEffect(() => { if (!signed && account.status !== 'loading') onClose(); }, [signed, account.status, onClose]);
  if (!signed) return null;
  const p = account.profile;
  const me = profile();

  let main;
  if (tab === 'parametres') main = <SettingsSection />;
  else if (tab === 'statistiques') main = <StatsSection me={me} />;
  else if (tab === 'hauts-faits') main = <FeatsBook unlocked={me.unlocked} dates={me.featDates} />;
  else main = <ProfileSection account={account} />;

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
      {/* Toute la page défile (barre au bord de la fenêtre), pas seulement la colonne centrale. */}
      <div className="pg-scroll">
      <div className="acp-body">
        <IdCard pseudo={p.pseudo} avatar={p.avatar} createdAt={p.created_at} games={p.games} wins={p.wins}
          onEditAvatar={() => setEditAvatar(true)} />
        <div className="acp-main" key={tab}>{main}</div>
      </div>
      </div>
      {editAvatar && <AvatarModal value={p.avatar} onClose={() => setEditAvatar(false)} />}
    </div>
  );
}
