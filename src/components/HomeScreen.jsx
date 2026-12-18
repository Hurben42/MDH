/**
 * Accueil, façon salle de jeu : en haut le logo à gauche, le profil et le son à droite ; à gauche un héros en
 * vedette en grand (il change seul, d'une faction à l'autre, ou d'un clic sur l'emblème d'une faction) ; à droite
 * toutes les entrées en vignettes illustrées, « Contre l'IA » en tête.
 * Fond : des séquences de vraies parties en boucle. Logo : src/assets/ui/logo.png s'il existe, sinon le titre.
 */
import ToolIcon from './ToolIcons';
import { useIsMobile } from '../ui/useMobile';
import { MusicSliders } from './MusicControl';
import { toggleSound, useSoundOff } from '../ui/sound';
import { useEffect, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { factionBgUrl, factionEmblemUrl, heroImageUrl, logoUrl, plateauUrl } from './sprites';
import { profile } from '../ui/profile';
import GameIcon from './GameIcon';
import HeroGallery from './HeroGallery';
import trailerUrl from '../assets/home/bande-annonce.mp4';
import trailerPoster from '../assets/home/bande-annonce.jpg';
import tutoShot from '../assets/ui/didacticiel-banniere.webp';
// Illustration de « Entre amis » (docs/prompts-accueil.md) : prise si elle existe, sinon le face-à-face de deux héros.
// Illustrations peintes des cartes (docs/prompts-accueil.md) : `src/assets/ui/accueil-<carte>.webp`, prise si elle existe.
const CARD_ARTS = import.meta.glob('../assets/ui/accueil-*.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' });
const cardArt = (id) => Object.entries(CARD_ARTS).find(([path]) => path.includes(`/accueil-${id}.`))?.[1];
const CAMPAIGN_ART = cardArt('campagne'), HEROES_ART = cardArt('heros'), RULES_ART = cardArt('regles');
// Illustration de « Duel » (même document) : prise si elle existe, sinon un héros seul.
const DUEL_ART = Object.values(import.meta.glob('../assets/ui/duel.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))[0];
const FRIENDS_ART = Object.values(import.meta.glob('../assets/ui/entre-amis.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))[0];
// Illustration de « En ligne » (docs/prompts-accueil.md) : prise si elle existe, sinon le face-à-face de deux héros.
const ONLINE_ART = Object.values(import.meta.glob('../assets/ui/en-ligne.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))[0];
import ruleAttack from '../assets/rules/attaque.webp';
import ruleInitiative from '../assets/rules/initiative.webp';
import ruleCapture from '../assets/rules/capture.webp';
import rulePlateau from '../assets/rules/plateau.webp';
import LegalPage from './LegalPage';
import CreditsPage from './CreditsPage';
import ArenasPage from './ArenasPage';
import AccountPage, { RankBadge } from './AccountPage';
import AccountModal from './AccountModal';
import { useSettings, setSettings } from '../ui/settings';
import { Face } from './AccountForms';
import { signOut, useAccount } from '../ui/account';
import { LEGAL_PAGES } from '../data/legal';
import './home.css';

const HEROES = herosData.HerosData.filter((h) => !h.bientot);
// Factions par ordre alphabétique.
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))].sort((a, b) => a.localeCompare(b, 'fr'));
const SHOWCASE = HEROES.filter((h) => heroImageUrl(h));
const SHOW_MS = 8000;
const SHOW_FACTIONS = FACTIONS.filter((f) => SHOWCASE.some((h) => h.faction === f));

/**
 * Rotation du héros en vedette : les factions dans l'ordre des emblèmes, et dans chaque faction un héros au hasard,
 * jamais deux fois le même tant qu'elle n'a pas tout montré.
 */
function makeRotation() {
  const seen = new Set();
  let last = null;
  const heroOf = (f) => {
    let pool = SHOWCASE.filter((h) => h.faction === f && !seen.has(h.nom));
    if (!pool.length) { // toute la faction est passée : elle repart de zéro
      SHOWCASE.forEach((h) => { if (h.faction === f) seen.delete(h.nom); });
      pool = SHOWCASE.filter((h) => h.faction === f);
    }
    const h = pool[Math.floor(Math.random() * pool.length)];
    seen.add(h.nom);
    last = f;
    return h;
  };
  // Les factions défilent dans l'ordre des emblèmes (de gauche à droite), en boucle ; le héros de chaque faction est
  // tiré au hasard (sans revoir le même avant d'avoir vu les autres). Un clic sur un emblème reprend la suite depuis lui.
  const ring = FACTIONS.filter((f) => SHOW_FACTIONS.includes(f));
  return {
    next() {
      const i = last == null ? -1 : ring.indexOf(last);
      return heroOf(ring[(i + 1) % ring.length]);
    },
    of(f) { return heroOf(f); },
  };
}
const byName = (nom) => HEROES.find((h) => h.nom === nom);
/** Portrait de l'invité : un de ces héros, tiré au hasard à l'ouverture de l'accueil. */
const GUEST_FACES = ['Oka', 'Frym', 'Kraama'];

/** Lettres d'ARENA et leurs factions, comme sur le logo (docs/prompts-logo.md). */
const ARENA_LETTERS = [
  ['A', ['drakko', 'nain']], ['R', ['elfe', 'kawap']], ['E', ['scribs']], ['N', ['dévian', 'nalga']], ['A', ['gnome', 'nécro']],
];
const color = (faction) => FACTIONS_INFO[faction]?.color ?? '#f2c46b';

/** Le logo : l'image si elle existe, sinon le titre composé, chaque lettre d'ARENA aux couleurs de ses factions. */
function Logo() {
  if (logoUrl) return <img className="home-logo" src={logoUrl} alt="Medieval Heroes Arena" draggable={false} />;
  return (
    <h1 className="home-logo text" aria-label="Medieval Heroes Arena">
      <span className="hl-top" aria-hidden="true">Medieval Heroes</span>
      <span className="hl-main" aria-hidden="true">
        {ARENA_LETTERS.map(([letter, factions], i) => (
          <span key={i} title={factions.map((f) => FACTIONS_INFO[f]?.nom).join(' · ')}
            style={{ '--c1': color(factions[0]), '--c2': color(factions.at(-1)) }}>{letter}</span>
        ))}
      </span>
    </h1>
  );
}


/** Niveaux de l'IA. */
const AI_LEVELS = [
  { id: 'facile', label: 'Facile' },
  { id: 'normal', label: 'Normal' },
  { id: 'difficile', label: 'Difficile' },
];

/** Vignette illustrée : le décor d'une faction, un ou deux héros devant, le titre sur un bandeau doré. */
function Tile({ className = '', faction, heroes = [], shot, title, sub, soon = false, onClick, children }) {
  // Une carte illustrée peut ne pas avoir de faction (Héros, Règles, Compte).
  const bg = faction ? factionBgUrl({ faction }) : null;
  return (
    <div className={`hm-tile ${className} ${soon ? 'soon' : ''}`} style={{ ...(faction ? { '--fc': color(faction) } : null), ...(bg ? { '--tile-bg': `url("${bg}")` } : null) }}>
      <span className="ht-in">
        <button type="button" className="ht-hit" onClick={onClick} disabled={soon} aria-label={title} />
        {shot && <img className="ht-video" src={shot} alt="" draggable={false} aria-hidden="true" />}
        <span className="ht-art" aria-hidden="true">
          {heroes.map((h, i) => h && heroImageUrl(h) && (
            <img key={h.nom} className={`ht-hero n${heroes.length} i${i}`} src={heroImageUrl(h)} alt="" draggable={false} />
          ))}
        </span>
        {soon && <span className="ht-soon">Bientôt</span>}
        <span className="ht-band"><span><b>{title}</b>{sub && <small>{sub}</small>}</span></span>
        {children}
      </span>
    </div>
  );
}

/**
 * Vignette montée : plusieurs images côte à côte, coupées en biais avec un trait d'or, comme le bandeau des saisons
 * de la Clairière. Chaque tranche : un fond (image ou décor de faction) et, devant, un héros ou une bannière.
 */
function MontageTile({ className = '', layers, title, sub, soon = false, onClick }) {
  const n = layers.length, SKEW = 8;
  const clip = (i) => {
    const l0 = i === 0 ? -20 : (i / n) * 100, l1 = i === n - 1 ? 120 : ((i + 1) / n) * 100;
    return `polygon(${l0 + SKEW}% 0, ${l1 + SKEW}% 0, ${l1 - SKEW}% 100%, ${l0 - SKEW}% 100%)`;
  };
  return (
    <div className={`hm-tile montage ${className} ${soon ? 'soon' : ''}`}>
      <span className="ht-in">
      <button type="button" className="ht-hit" onClick={onClick} disabled={soon} aria-label={title} />
      <span className="ht-art" aria-hidden="true">
        {layers.map((l, i) => (
          <span key={i} className="hmo-slice" style={{ clipPath: clip(i), ...(l.bg ? { '--slice-bg': `url("${l.bg}")` } : null) }}>
            {l.img && <img className={`hmo-img ${l.kind ?? 'hero'}`} src={l.img} alt="" draggable={false} style={{ left: `${((i + 0.5) / n) * 100}%` }} />}
          </span>
        ))}
        <svg className="hmo-cuts" viewBox="0 0 100 100" preserveAspectRatio="none">
          {layers.slice(1).map((_, k) => {
            const x = ((k + 1) / n) * 100;
            return <line key={k} x1={x + SKEW} y1="0" x2={x - SKEW} y2="100" />;
          })}
        </svg>
      </span>
      {soon && <span className="ht-soon">Bientôt</span>}
      <span className="ht-band"><span><b>{title}</b>{sub && <small>{sub}</small>}</span></span>
      </span>
    </div>
  );
}

/** Tranches des vignettes montées. */
const heroLayer = (nom) => { const h = byName(nom); return h && { bg: factionBgUrl(h), img: heroImageUrl(h) }; };
const HEROES_MONTAGE = ['Groum', 'Kaliana', 'Brakkar', 'Elowen'].map(heroLayer).filter(Boolean);
// « Entre amis » (sans son illustration) : deux héros côte à côte.
const FRIENDS_MONTAGE = ['Virgil', 'Bawal'].map(heroLayer).filter(Boolean);
// La campagne n'est pas encore prête : sa vignette est masquée.
const SHOW_CAMPAIGN = false;
const RULES_MONTAGE = [ruleInitiative, ruleAttack, rulePlateau, ruleCapture].map((bg) => ({ bg }));
// « Arènes » : trois plateaux peints, coupés en biais comme les saisons sur la fiche de la Clairière.
const ARENAS_MONTAGE = ['elfe', 'drakko', 'devian'].map((id) => ({ bg: plateauUrl(id) })).filter((l) => l.bg);

/**
 * Vignette « À deux » : bleu contre rouge. Deux moitiés coupées en biais, chacune sur le décor de sa faction teinté
 * aux couleurs du camp, un trait d'or le long de la coupe, un champion de chaque côté (comme l'annonce du tour).
 */
function VersusTile({ left, right, title, sub, onClick }) {
  const side = (h, team) => {
    const bg = factionBgUrl(h);
    return (
      <span className={`hv2-side team-${team}`} style={bg ? { '--side-bg': `url("${bg}")` } : undefined}>
        <img className="hv2-hero" src={heroImageUrl(h)} alt="" draggable={false} />
      </span>
    );
  };
  return (
    <div className="hm-tile versus">
      <span className="ht-in">
        <button type="button" className="ht-hit" onClick={onClick} aria-label={title} />
        <span className="ht-art" aria-hidden="true">{side(left, 'A')}{side(right, 'B')}<span className="hv2-vs">VS</span></span>
        <span className="ht-band"><span><b>{title}</b>{sub && <small>{sub}</small>}</span></span>
      </span>
    </div>
  );
}

/** `onPlay(ai)` : duel à deux sur cet écran (ai = null) ou contre l'IA (ai = niveau). */
export default function HomeScreen({ onPlay, onOnline, onRules, onTutorial }) {
  const { aiLevel: level } = useSettings();
  const pickLevel = (l) => setSettings({ aiLevel: l });
  // Le profil suit le compte (connexion, pseudo, avatar) : relu à chaque changement, sans requête.
  const account = useAccount();
  const me = profile(); // relu à chaque rendu : suit le compte (useAccount) sans requête
  const [accountTab, setAccountTab] = useState(null); // page du compte (connecté) : null fermée, sinon la rubrique ouverte
  const [signIn, setSignIn] = useState(false); // fenêtre de connexion (invité, choix du pseudo, nouveau mot de passe)
  const signed = account.status === 'signed' && !!account.profile && !account.needsPseudo;
  // Retour d'un lien (connexion Google, mot de passe oublié) : la fenêtre s'ouvre seule pour finir (pseudo, mot de passe).
  const pending = (account.status === 'signed' && account.needsPseudo) || account.recovery;
  const [later, setLater] = useState(false); // fenêtre refermée par le joueur : elle ne se rouvre plus seule
  const showSignIn = signIn || (pending && !later);
  const [arenas, setArenas] = useState(false); // page « Arènes »
  const mobile = useIsMobile();
  const soundOff = useSoundOff();
  const [menu, setMenu] = useState(false); // menu du compte (Compte, Paramètres, Se déconnecter)
  useEffect(() => {
    if (!menu) return undefined;
    const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest?.('.hp-wrap, .hmm-sheet, .hm-burger')) setMenu(false); };
    window.addEventListener('pointerdown', close); window.addEventListener('keydown', close);
    return () => { window.removeEventListener('pointerdown', close); window.removeEventListener('keydown', close); };
  }, [menu]);
  const [gallery, setGallery] = useState(null); // null fermée, sinon { faction }
  const [legal, setLegal] = useState(null); // page légale ouverte (mentions, confidentialité, conditions, cookies)
  // Héros en vedette : il change seul toutes les SHOW_MS (makeRotation) ; un emblème montre un héros de sa faction.
  const [rotation] = useState(makeRotation);
  const [hero, setHero] = useState(() => rotation.next());
  useEffect(() => {
    const id = setTimeout(() => setHero(rotation.next()), SHOW_MS);
    return () => clearTimeout(id);
  }, [hero, rotation]);
  const toFaction = (f) => { if (f !== hero.faction) setHero(rotation.of(f)); };
  const bg = factionBgUrl(hero);
  const avatar = byName(me.avatar) ?? byName('Bawal');
  const [guestFace] = useState(() => byName(GUEST_FACES[Math.floor(Math.random() * GUEST_FACES.length)]) ?? avatar);

  return (
    <div className={`home ${mobile ? 'is-mobile' : ''}`} style={{ '--fc': color(hero.faction) }}>
      {/* Fond : des séquences de vraies parties en boucle (bande-annonce montée depuis le mode démo, « ?demo »), sous le voile. */}
      <video className="home-video" src={trailerUrl} poster={trailerPoster} autoPlay muted loop playsInline aria-hidden="true" />
      {bg && <div key={hero.faction} className="home-bg tint" style={{ backgroundImage: `url("${bg}")` }} aria-hidden="true" />}
      <div className="home-veil" aria-hidden="true" />

      {/* Le logo à gauche ; le profil (local, en attendant les comptes) à droite, avant le bouton du son. */}
      <header className="home-top">
        <Logo />
        {/* Vue mobile : le logo seul, centré ; le compte et le son passent dans un menu (bouton en haut à droite). */}
        {mobile && (
          <button type="button" className={`hm-burger ${menu ? 'open' : ''}`} aria-haspopup="dialog" aria-expanded={menu}
            aria-label={menu ? 'Fermer le menu' : 'Menu : compte et son'} onClick={() => setMenu((m) => !m)}>
            <i /><i /><i />
          </button>
        )}
        {mobile && menu && (
          <div className="hmm-sheet" role="dialog" aria-label="Compte et son" onClick={(e) => { if (e.target === e.currentTarget) setMenu(false); }}>
            <div className="hmm-sheet-box">
              <div className="hm-me">
                <span className="hp-avatar"><Face hero={signed ? avatar : guestFace} /></span>
                <div className="hp-id">
                  <span className="hp-name">{signed ? me.name : 'Invité'}</span>
                  {signed && <span className="hp-level-line"><b>Niv. {me.level}</b> {me.rank.name}</span>}
                  {signed && <span className="hp-xp"><i style={{ width: `${Math.round(me.progress * 100)}%` }} /></span>}
                </div>
              </div>
              <ul className="hm-links">
                {signed ? (
                  <>
                    <li><button type="button" onClick={() => { setMenu(false); setAccountTab('profil'); }}>Mon compte</button></li>
                    <li><button type="button" onClick={() => { setMenu(false); setAccountTab('hauts-faits'); }}>Hauts faits</button></li>
                    <li><button type="button" onClick={() => { setMenu(false); setAccountTab('parametres'); }}>Paramètres</button></li>
                    <li><button type="button" className="out" onClick={() => { setMenu(false); signOut(); }}>Se déconnecter</button></li>
                  </>
                ) : (
                  <li><button type="button" onClick={() => { setMenu(false); setSignIn(true); }}>Se connecter</button></li>
                )}
              </ul>
              <div className="hm-sound">
                <button type="button" className={`hm-mute ${soundOff ? '' : 'on'}`} aria-pressed={!soundOff} onClick={toggleSound}>
                  <ToolIcon name={soundOff ? 'mute' : 'sound'} size={20} />{soundOff ? 'Son coupé' : 'Son activé'}
                </button>
                <MusicSliders />
              </div>
            </div>
          </div>
        )}
        {!mobile && <div className="hp-wrap">
        {signed ? (
          <>
            {/* Connecté : toute la carte ouvre le menu du compte. */}
            <button type="button" className={`hp-card ${menu ? 'open' : ''}`} aria-haspopup="menu" aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}>
              {/* Portrait du compte : la tête du héros choisi par le joueur, sur le décor de sa faction (ne suit pas la vedette). */}
              {/* L'emblème du rang pend sous le portrait, comme une médaille. */}
              <span className="hp-avatar">
                <Face hero={avatar} />
                <span className="hp-medal"><RankBadge rank={me.rank} level={me.level} size={30} /></span>
              </span>
              <div className="hp-id">
                <span className={`hp-name ${menu ? 'open' : ''}`}>{me.name}</span>
                <span className="hp-level-line" title={`${me.xpInLevel} / ${me.xpPerLevel} XP`}>
                  <b>Niv. {me.level}</b> {me.rank.name}
                </span>
                <span className="hp-xp"><i style={{ width: `${Math.round(me.progress * 100)}%` }} /></span>
              </div>
              <span className={`hp-drop ${menu ? 'open' : ''}`} aria-hidden="true"><i className="hp-caret" /></span>
            </button>
            {menu && (
              <ul className="hp-menu" role="menu">
                <li role="none"><button type="button" role="menuitem" onClick={() => { setMenu(false); setAccountTab('profil'); }}>Mon compte</button></li>
                <li role="none"><button type="button" role="menuitem" onClick={() => { setMenu(false); setAccountTab('hauts-faits'); }}>Hauts faits</button></li>
                <li role="none"><button type="button" role="menuitem" onClick={() => { setMenu(false); setAccountTab('parametres'); }}>Paramètres</button></li>
                <li role="none"><button type="button" role="menuitem" className="out" onClick={() => { setMenu(false); signOut(); }}>Se déconnecter</button></li>
              </ul>
            )}
          </>
        ) : (
          /* Invité : pas de niveau ni d'XP affichés ; un clic propose de se connecter. */
          <button type="button" className="hp-card guest" onClick={() => setSignIn(true)}>
            <span className="hp-avatar"><Face hero={guestFace} /></span>
            <div className="hp-id">
              <span className="hp-name">Invité</span>
            </div>
            <span className="hp-login">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8v-2h7V5H8z" /><path d="M3 10h8.2l-2.6-2.6L10 6l5 4-5 4-1.4-1.4 2.6-2.6H3z" /></svg>
              Se connecter
            </span>
          </button>
        )}
        </div>}
      </header>

      {/* Le héros en vedette. */}
      <section className="home-stage" aria-label="Héros en vedette">
        <img key={hero.nom} className="hv-hero" src={heroImageUrl(hero)} alt={hero.nom} draggable={false} />
        <ul className="hv-factions" aria-label="Les factions">
          {FACTIONS.map((f) => (
            <li key={f}>
              <button type="button" className={f === hero.faction ? 'on' : ''} title={FACTIONS_INFO[f]?.nom ?? f}
                style={{ '--fc': color(f) }} onClick={() => toFaction(f)}>
                {factionEmblemUrl(f) ? <img src={factionEmblemUrl(f)} alt={FACTIONS_INFO[f]?.nom ?? f} draggable={false} /> : FACTIONS_INFO[f]?.nom}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Toutes les entrées, en vignettes coupées en diagonale (la grille est inclinée, leur contenu redressé). */}
      <main className="home-play">
        <div className="hm-tiles">
          <Tile className="big" faction="nécro" shot={DUEL_ART} heroes={DUEL_ART ? [] : [byName('Alfred')]} title="Duel" sub="Contre l'IA · 3v3" onClick={() => onPlay(level)}>
            <div className="ht-levels" role="radiogroup" aria-label="Niveau de l'IA">
              {AI_LEVELS.map((l) => (
                <button key={l.id} type="button" role="radio" aria-checked={level === l.id} className={level === l.id ? 'on' : ''}
                  onClick={() => pickLevel(l.id)}>{l.label}</button>
              ))}
            </div>
          </Tile>
          {/* Duel en ligne : chacun sur son écran (« Entre amis » se joue sur le même écran, en bas). */}
          {onOnline && (ONLINE_ART
            ? <Tile className="lan" faction="kosmo" shot={ONLINE_ART} title="En ligne" sub="Chacun sur son écran" onClick={onOnline} />
            : <VersusTile left={byName('Virgil')} right={byName('Bawal')} title="En ligne" sub="Chacun sur son écran" onClick={onOnline} />)}
          {/* La bannière du didacticiel : Bawal, en pause, apprend à jouer sur un ordinateur. */}
          <Tile className="tuto" faction="kawap" shot={tutoShot} title="Didacticiel" sub="Apprendre en jouant" onClick={onTutorial} />
          {SHOW_CAMPAIGN && <Tile className="campaign" faction="drakko" shot={CAMPAIGN_ART} heroes={CAMPAIGN_ART ? [] : [byName('Brakkar')]} title="Campagne" soon />}
          {/* Les entrées secondaires : petites, sur une bande en dessous. */}
          <div className="hm-small">
            {RULES_ART ? <Tile className="small rules" shot={RULES_ART} title="Règles" onClick={onRules} /> : <MontageTile className="small" layers={RULES_MONTAGE} title="Règles" onClick={onRules} />}
            {HEROES_ART ? <Tile className="small" shot={HEROES_ART} title="Héros" onClick={() => setGallery({ faction: null })} /> : <MontageTile className="small" layers={HEROES_MONTAGE} title="Héros" onClick={() => setGallery({ faction: null })} />}
            <MontageTile className="small arenas" layers={ARENAS_MONTAGE} title="Arènes" onClick={() => setArenas(true)} />
            {/* Entre amis : à deux sur le même écran. */}
            {FRIENDS_ART
              ? <Tile className="small friends" shot={FRIENDS_ART} title="Entre amis" onClick={() => onPlay(null)} />
              : <MontageTile className="small" layers={FRIENDS_MONTAGE} title="Entre amis" onClick={() => onPlay(null)} />}
          </div>
        </div>
      </main>
      <span className="home-version">Version bêta</span>
      {/* Informations légales, discrètes en bas de l'écran. */}
      <nav className="home-legal" aria-label="Informations légales">
        {LEGAL_PAGES.map((p, i) => (
          <span key={p.id} style={{ display: 'contents' }}>
            {i > 0 && <i aria-hidden="true" />}
            <button type="button" onClick={() => setLegal(p.id)}>{p.title}</button>
          </span>
        ))}
        <i aria-hidden="true" />
        <button type="button" onClick={() => setLegal('credits')}>Crédits</button>
      </nav>
      {arenas && <ArenasPage onClose={() => setArenas(false)} />}
      {legal === 'credits' && <CreditsPage onClose={() => setLegal(null)} />}
      {legal && legal !== 'credits' && <LegalPage page={legal} onClose={() => setLegal(null)} />}
      {accountTab && signed && <AccountPage tab={accountTab} onClose={() => setAccountTab(null)} />}
      {showSignIn && !accountTab && <AccountModal onClose={() => { setSignIn(false); setLater(true); }} />}

      {gallery && <HeroGallery faction={gallery.faction} onClose={() => setGallery(null)} />}
    </div>
  );
}
