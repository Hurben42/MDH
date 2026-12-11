/**
 * Page d'accueil (prototype) : le logo, puis les grandes entrées du jeu. Seul le combat est jouable pour l'instant ;
 * les autres entrées (didacticiel, livre des règles, compte) annoncent ce qu'elles contiendront.
 * Fond : les décors des factions, en fondu enchaîné. Logo : src/assets/ui/logo.png s'il existe
 * (docs/prompts-logo.md), sinon le titre en lettres aux couleurs des factions.
 */
import { useEffect, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { ARENAS } from '../engine/maps';
import { factionBgUrl, factionEmblemUrl, logoUrl } from './sprites';
import './home.css';

const HEROES = herosData.HerosData;
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))];
const BG_HOLD_MS = 9000;

/** Lettres d'ARENA et leurs factions, comme sur le logo (docs/prompts-logo.md). */
const ARENA_LETTERS = [
  ['A', ['drakko', 'nain']], ['R', ['elfe', 'kawap']], ['E', ['scribs']], ['N', ['dévian', 'nalga']], ['A', ['gnome', 'nécro']],
];
const color = (faction) => FACTIONS_INFO[faction]?.color ?? '#f2c46b';

/**
 * Entrées du menu. `ready` : jouable aujourd'hui ; sinon l'entrée décrit ce qui est prévu (`planned`).
 */
const ENTRIES = [
  {
    id: 'combat', icon: '⚔', title: 'Duel', sub: 'Contre un joueur ou contre l\'IA', ready: true, cta: 'Entrer dans l\'arène',
    text: 'Trois héros contre trois, dans une arène tirée au sort. Affrontez un ami sur le même écran, ou l\'IA, à votre niveau.',
    facts: [`${FACTIONS.length} factions`, `${HEROES.filter((h) => !h.bientot).length} héros`, `${ARENAS.length} arènes`],
  },
  {
    id: 'tutorial', icon: '🎓', title: 'Didacticiel', sub: 'Apprendre en jouant', ready: true, cta: 'Commencer les leçons',
    text: 'Des leçons courtes, guidées pas à pas sur un terrain d\'entraînement, avec trois héros Kawap : chaque règle arrive au moment où elle sert.',
    facts: ['6 leçons', 'L\'écran de jeu', 'Se déplacer, attaquer, compétences', 'Le tour de jeu'],
    planned: ['États et soin', 'Orbes et éveil', 'Poser et combiner (Séí)', 'Combat final contre un adversaire'],
  },
  {
    id: 'rules', icon: '📖', title: 'Livre des règles', sub: 'Tout le jeu, page par page', ready: true, cta: 'Ouvrir le livre',
    text: 'Les règles complètes, illustrées et avec recherche par mots-clés. Aussi en pleine partie : menu ⚙, ou la touche L.',
    facts: ['11 chapitres', 'Schémas et captures', 'Recherche par mots-clés'],
  },
  {
    id: 'account', icon: '⚙', title: 'Compte', full: 'Compte et paramètres', sub: 'Profil, paramètres, son',
    text: 'Votre profil et vos réglages, gardés d\'une session à l\'autre.',
    planned: ['Profil : pseudo et blason', 'Son : musique et effets (déjà réglables en haut à droite)', 'Affichage et langue', 'Historique des parties'],
  },
];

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

/** Niveaux de l'IA proposés dans l'entrée Duel (src/ai/duel.js). */
const AI_LEVELS = [
  { id: 'facile', label: 'Facile', hint: 'Pour découvrir : elle se trompe souvent' },
  { id: 'normal', label: 'Normal', hint: 'Elle joue bien, sans être parfaite' },
  { id: 'difficile', label: 'Difficile', hint: 'Elle pèse chaque coup' },
];

/** `onPlay(ai)` : duel à deux sur cet écran (ai = null) ou contre l'IA (ai = niveau). */
export default function HomeScreen({ onPlay, onRules, onTutorial }) {
  const [level, setLevel] = useState(() => localStorage.getItem('mdh-ai-level') ?? 'normal');
  const pickLevel = (l) => { setLevel(l); localStorage.setItem('mdh-ai-level', l); };
  const [selected, setSelected] = useState('combat');
  // Décor de fond : une faction après l'autre. On garde la précédente dessous le temps du fondu.
  const [bg, setBg] = useState(() => Math.floor(Math.random() * FACTIONS.length));
  useEffect(() => {
    const id = setInterval(() => setBg((i) => i + 1), BG_HOLD_MS);
    return () => clearInterval(id);
  }, []);
  const entry = ENTRIES.find((e) => e.id === selected);
  const go = (e) => (e.id === 'rules' ? onRules?.() : e.id === 'tutorial' ? onTutorial?.() : onPlay(null));
  // Duel : le clic dans le menu ouvre seulement le détail, où l'on choisit JcJ ou IA.
  const open = (e) => { setSelected(e.id); if (e.ready && e.id !== 'combat') go(e); };
  const faction = FACTIONS[bg % FACTIONS.length];

  return (
    <div className="home">
      {[bg - 1, bg].map((i) => {
        const url = factionBgUrl({ faction: FACTIONS[((i % FACTIONS.length) + FACTIONS.length) % FACTIONS.length] });
        return url ? <div key={i} className="home-bg" style={{ backgroundImage: `url("${url}")` }} aria-hidden="true" /> : null;
      })}
      <div className="home-veil" aria-hidden="true" />

      <header className="home-head">
        <Logo />
        <ul className="home-factions" aria-label="Les factions">
          {FACTIONS.map((f) => (
            <li key={f} className={f === faction ? 'on' : ''} title={FACTIONS_INFO[f]?.nom} style={{ '--fc': color(f) }}>
              {factionEmblemUrl(f) ? <img src={factionEmblemUrl(f)} alt={FACTIONS_INFO[f]?.nom ?? f} draggable={false} /> : <span>{FACTIONS_INFO[f]?.icon}</span>}
            </li>
          ))}
        </ul>
      </header>

      <main className="home-main">
        <nav className="home-menu" aria-label="Menu principal">
          {ENTRIES.map((e) => (
            <button key={e.id} type="button" className={`home-entry ${e.id === selected ? 'on' : ''} ${e.ready ? 'ready' : ''}`}
              aria-current={e.id === selected} onMouseEnter={() => setSelected(e.id)} onFocus={() => setSelected(e.id)} onClick={() => open(e)}>
              <span className="he-icon" aria-hidden="true">{e.icon}</span>
              <span className="he-text"><b>{e.title}</b><small>{e.sub}</small></span>
              {!e.ready && <span className="he-soon">Bientôt</span>}
            </button>
          ))}
        </nav>

        <section className="home-detail" aria-live="polite">
          <h2><span aria-hidden="true">{entry.icon}</span> {entry.full ?? entry.title}</h2>
          <p>{entry.text}</p>
          {entry.facts && <ul className="hd-facts">{entry.facts.map((f) => <li key={f}>{f}</li>)}</ul>}
          {entry.planned && (
            <>
              <h3>{entry.ready ? 'Bientôt' : 'Au programme'}</h3>
              <ul className="hd-planned">{entry.planned.map((p) => <li key={p}>{p}</li>)}</ul>
            </>
          )}
          {entry.id === 'combat' ? (
            <div className="hd-duel">
              <button type="button" className="hd-mode" onClick={() => onPlay(null)}>
                <span className="hm-icon" aria-hidden="true">👥</span>
                <span className="hm-text"><b>Joueur contre joueur</b><small>À deux sur le même écran</small></span>
              </button>
              <div className="hd-mode ai">
                <button type="button" className="hm-go" onClick={() => onPlay(level)}>
                  <span className="hm-icon" aria-hidden="true">🤖</span>
                  <span className="hm-text"><b>Contre l'IA</b><small>{AI_LEVELS.find((l) => l.id === level)?.hint}</small></span>
                </button>
                <div className="hm-levels" role="radiogroup" aria-label="Niveau de l'IA">
                  {AI_LEVELS.map((l) => (
                    <button key={l.id} type="button" role="radio" aria-checked={level === l.id} className={level === l.id ? 'on' : ''}
                      onClick={() => pickLevel(l.id)}>{l.label}</button>
                  ))}
                </div>
              </div>
            </div>
          ) : entry.ready
            ? <button type="button" className="btn primary hd-cta" onClick={() => go(entry)}>{entry.id === 'rules' ? '📖' : entry.id === 'tutorial' ? '🎓' : '⚔'} {entry.cta}</button>
            : <span className="hd-soon">Bientôt disponible</span>}
        </section>
      </main>

      <footer className="home-foot">
        <span>Version bêta</span>
        <span className="hf-faction" style={{ '--fc': color(faction) }}>Décor : {FACTIONS_INFO[faction]?.nom ?? faction}</span>
      </footer>
    </div>
  );
}
