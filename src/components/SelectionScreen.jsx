import { useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { roleIcon } from '../ui/constants';
import { RichText } from './Hud';
import './selection.css';

// Règle : 3 héros d'une même faction, dont exactement 1 capitaine (5 PE).
const isCaptain = (h) => h.stats.PE === 5;
const teamValid = (p) => p.heroes.length === 3 && p.heroes.filter(isCaptain).length === 1;
const FACTIONS = [...new Set(herosData.HerosData.map((h) => h.faction))];
const STATS = [
  ['PV', 'PV', '♥'], ['ARMURE', 'ARM', '🛡'], ['ATT', 'ATT', '⚔'], ['DEF', 'DEF', '◈'],
  ['MOUV', 'MOUV', '👣'], ['CAC', 'CàC', '↔'], ['DIST', 'DIST', '🎯'], ['PE', 'PE', '⚡'],
];

export default function SelectionScreen({ onStartGame }) {
  const [players, setPlayers] = useState({ A: { faction: null, heroes: [] }, B: { faction: null, heroes: [] } });

  const update = (team, fn) => setPlayers((p) => ({ ...p, [team]: fn(p[team]) }));
  const toggleHero = (team, hero) => update(team, (p) => {
    if (p.heroes.some((h) => h.nom === hero.nom)) return { ...p, heroes: p.heroes.filter((h) => h.nom !== hero.nom) };
    const next = [...p.heroes, hero];
    // Le 3e emplacement est réservé au capitaine s'il n'a pas encore été choisi.
    if (next.length > 3 || (next.length === 3 && !next.some(isCaptain))) return p;
    return { ...p, heroes: next };
  });

  const ready = teamValid(players.A) && teamValid(players.B);

  return (
    <div className="selection">
      <header className="sel-header">
        <h1>MDH <span>Arène</span></h1>
        <p className="muted">Chaque joueur choisit une faction puis compose une équipe de 3 héros, dont 1 capitaine ★.</p>
      </header>

      <div className="sel-columns">
        {['A', 'B'].map((team) => (
          <PlayerColumn key={team} team={team} player={players[team]}
            onFaction={(f) => update(team, () => ({ faction: f, heroes: [] }))}
            onHero={(h) => toggleHero(team, h)} />
        ))}
      </div>

      <footer className="sel-footer">
        <button type="button" className="btn primary sel-start" disabled={!ready}
          onClick={() => onStartGame(players.A, players.B)}>
          {ready ? '⚔ Lancer le combat' : 'Composez les deux équipes'}
        </button>
      </footer>
    </div>
  );
}

function PlayerColumn({ team, player, onFaction, onHero }) {
  const heroes = player.faction
    ? herosData.HerosData.filter((h) => h.faction === player.faction).sort((a, b) => isCaptain(b) - isCaptain(a))
    : [];
  const captain = player.heroes.find(isCaptain);
  const others = player.heroes.filter((h) => !isCaptain(h));
  const info = player.faction && FACTIONS_INFO[player.faction];

  return (
    <section className={`sel-col team-${team}`}>
      <div className="sel-col-head">
        <h2>{team === 'A' ? 'Joueur 1' : 'Joueur 2'}</h2>
        <div className="team-slots">
          <Slot hero={captain} label="Capitaine" captain onRemove={onHero} />
          <Slot hero={others[0]} label="Héros" onRemove={onHero} />
          <Slot hero={others[1]} label="Héros" onRemove={onHero} />
        </div>
      </div>

      <div className="faction-grid">
        {FACTIONS.map((f) => {
          const fi = FACTIONS_INFO[f] ?? { nom: f, icon: '◆', color: '#888' };
          return (
            <button key={f} type="button" className={`faction ${player.faction === f ? 'on' : ''}`}
              style={{ '--fc': fi.color }} onClick={() => onFaction(f)}>
              <span className="faction-icon">{fi.icon}</span>
              <span>{fi.nom}</span>
            </button>
          );
        })}
      </div>

      {info && <p className="faction-blurb" style={{ '--fc': info.color }}><b>{info.nom}</b> — {info.orientation}</p>}

      <div className="hero-list">
        {!player.faction && <div className="empty muted">Choisissez une faction pour voir ses héros.</div>}
        {heroes.map((h) => {
          const selected = player.heroes.some((x) => x.nom === h.nom);
          const blocked = !selected && (player.heroes.length >= 3 || (player.heroes.length === 2 && !captain && !isCaptain(h)));
          return (
            <article key={h.nom} className={`hero-pick ${selected ? 'on' : ''} ${blocked ? 'blocked' : ''} ${isCaptain(h) ? 'cap' : ''}`}
              onClick={() => !blocked && onHero(h)}>
              <div className="hp-head">
                <span className="hp-medal">{roleIcon(h.role)}</span>
                <div>
                  <div className="hp-name">{h.nom}</div>
                  <div className="hp-role">{h.role}{isCaptain(h) && <span className="hp-cap">★ Capitaine</span>}</div>
                </div>
                <span className="hp-check">{selected ? '✓' : '+'}</span>
              </div>
              <div className="hp-stats">
                {STATS.map(([k, label, icon]) => (
                  <span key={k} title={label}><i>{icon}</i>{label}<b>{h.stats[k]}</b></span>
                ))}
              </div>
              <ul className="hp-skills">
                {h.competences.map((c) => (
                  <li key={c.nom} title={c.description.replace(/\*\*/g, '')}>
                    <span className={`cost ${c.pe === 'Passif' ? 'passive' : ''}`}>{c.pe === 'Passif' ? 'Passif' : c.pe}</span>
                    <span className="skill-name">{c.nom}</span>
                    <span className="skill-desc"><RichText text={c.description} /></span>
                  </li>
                ))}
              </ul>
              {blocked && player.heroes.length === 2 && <div className="hp-block">Il reste la place du capitaine</div>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Slot({ hero, label, captain, onRemove }) {
  return (
    <button type="button" className={`team-slot ${hero ? 'filled' : ''} ${captain ? 'captain' : ''}`}
      onClick={() => hero && onRemove(hero)} title={hero ? `Retirer ${hero.nom}` : label}>
      <span className="ts-icon">{hero ? roleIcon(hero.role) : captain ? '★' : '+'}</span>
      <span className="ts-name">{hero ? hero.nom : label}</span>
    </button>
  );
}
