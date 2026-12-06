/**
 * Écran de sélection en face à face : chaque joueur choisit une faction (bêta : ses 3 héros sont pris d'office).
 * Chaque côté présente la faction sur son décor : emblème, accroche, les 3 héros, forces, faiblesses
 * et compétences signatures.
 */
import { useMemo, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { FACTIONS_LORE } from '../data/factionsLore';
import { roleIcon } from '../ui/constants';
import { skillCategory } from '../ui/heroUi';
import { makeHero, skillDef } from '../engine/game';
import { factionBgUrl, factionEmblemUrl, heroImageUrl, heroSheetRatio, skillIconUrl } from './sprites';
import SkillIcon from './SkillIcon';
import { HeroSheet } from './TeamPanel';
import './selection.css';
import GameIcon from './GameIcon';

const HEROES = herosData.HerosData;
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))];
const isCaptain = (h) => h.stats.PE === 5;
/** Les 3 héros de la faction, capitaine en premier (ordre attendu par la partie). */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction).sort((a, b) => isCaptain(b) - isCaptain(a));
/** Ordre d'affichage sur la scène : capitaine au centre. */
const lineupOf = (heroes) => (heroes.length === 3 ? [heroes[1], heroes[0], heroes[2]] : heroes);
const heroByName = (nom) => HEROES.find((h) => h.nom === nom);

/** Emblème de la faction ; sans `size`, sa taille vient de la feuille de style (médaillons du choix de faction). */
function Emblem({ faction, size }) {
  const url = factionEmblemUrl(faction);
  return url
    ? <img className="emblem" src={url} alt="" draggable={false} style={size ? { width: size, height: size } : undefined} />
    : <span className="emblem emoji" style={size ? { fontSize: size * 0.6 } : undefined}>{FACTIONS_INFO[faction]?.icon ?? '◆'}</span>;
}

export default function SelectionScreen({ onStartGame }) {
  const [picks, setPicks] = useState({ A: null, B: null });
  // Fiche détaillée ouverte : camp et héros (brut). Les flèches passent aux autres héros de la même faction,
  // dans l'ordre de la scène, sans boucler.
  const [sheet, setSheet] = useState(null); // { team, raw }
  const sheetLineup = sheet ? lineupOf(teamOf(sheet.raw.faction)) : [];
  const sheetIdx = sheet ? sheetLineup.findIndex((h) => h.nom === sheet.raw.nom) : -1;
  const neighbour = (d) => {
    const raw = sheetLineup[sheetIdx + d];
    return raw ? { nom: raw.nom, go: () => setSheet((s) => ({ ...s, raw })) } : null;
  };
  const sheetHero = useMemo(() => (sheet ? makeHero(sheet.raw, sheet.team) : null), [sheet]);
  const ready = picks.A && picks.B;
  const start = () => onStartGame(
    { faction: picks.A, heroes: teamOf(picks.A) },
    { faction: picks.B, heroes: teamOf(picks.B) },
  );

  return (
    <div className="selection">
      <header className="sel-header">
        <h1>MDH <span>Arène</span></h1>
        <p>Chaque joueur choisit sa faction : ses trois héros entrent dans l'arène.</p>
      </header>

      <div className="sel-versus">
        <PlayerSide team="A" faction={picks.A} onPick={(f) => setPicks((p) => ({ ...p, A: f }))}
          onOpenHero={(raw) => setSheet({ team: 'A', raw })} />
        <div className="sel-vs" aria-hidden="true"><span>VS</span></div>
        <PlayerSide team="B" faction={picks.B} onPick={(f) => setPicks((p) => ({ ...p, B: f }))}
          onOpenHero={(raw) => setSheet({ team: 'B', raw })} />
      </div>

      <footer className="sel-footer">
        <button type="button" className="btn primary sel-start" disabled={!ready} onClick={start}>
          {ready ? '⚔ Lancer le combat' : 'Choisissez deux factions'}
        </button>
      </footer>

      {sheetHero && (
        <HeroSheet hero={sheetHero} preview nav={{ prev: neighbour(-1), next: neighbour(1) }}
          onClose={() => { setSheet(null); document.activeElement?.blur(); }} />
      )}
    </div>
  );
}

function PlayerSide({ team, faction: picked, onPick, onOpenHero }) {
  // Survol d'un emblème : tant qu'aucune faction n'est choisie, elle s'affiche en aperçu.
  // Une fois une faction choisie, le survol ne change plus l'affichage.
  const [hovered, setHovered] = useState(null);
  const faction = picked ?? hovered;
  const previewing = !picked && !!hovered;
  const info = faction ? FACTIONS_INFO[faction] : null;
  const lore = faction ? FACTIONS_LORE[faction] : null;
  const heroes = faction ? teamOf(faction) : [];
  // Capitaine au centre de la scène.
  const lineup = lineupOf(heroes);
  const bg = faction ? factionBgUrl({ faction }) : null;

  return (
    <section className={`sel-side side-${team} team-${team} ${faction ? 'chosen' : ''} ${previewing ? 'previewing' : ''}`}
      style={{ '--fc': info?.color ?? '#a77a3e', '--side-bg': bg ? `url("${bg}")` : 'none' }}>
      <div className="side-head">
        <h2>{team === 'A' ? 'Joueur 1' : 'Joueur 2'}</h2>
      </div>

      <div className="faction-picker" role="radiogroup" aria-label="Faction">
        {FACTIONS.map((f) => (
          <button key={f} type="button" role="radio" aria-checked={f === picked}
            className={`faction-btn ${f === picked ? 'on' : ''}`} style={{ '--fc': FACTIONS_INFO[f]?.color }}
            onClick={() => onPick(f)} title={FACTIONS_INFO[f]?.nom ?? f}
            onMouseEnter={() => setHovered(f)} onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(f)} onBlur={() => setHovered(null)}>
            <span className="fb-medal"><Emblem faction={f} /></span>
            <span className="fb-name">{FACTIONS_INFO[f]?.nom ?? f}</span>
          </button>
        ))}
      </div>

      {faction ? (
        <>
          <div className="faction-title">
            <Emblem faction={faction} size={76} />
            <div>
              <h3>{info?.nom ?? faction}{previewing && <span className="preview-tag">Aperçu</span>}</h3>
              <p>{lore?.tagline ?? info?.orientation}</p>
            </div>
          </div>

          <div className="lineup">
            {lineup.map((h) => <HeroStand key={h.nom} hero={h} onOpen={() => onOpenHero(h)} />)}
          </div>

          {lore && (
            <div className="faction-details">
              <div className="fd-col">
                <h4>Forces</h4>
                <ul className="fd-list">{lore.strengths.map((s) => <li key={s} className="plus">{s}</li>)}</ul>
                <h4>Faiblesses</h4>
                <ul className="fd-list">{lore.weaknesses.map((s) => <li key={s} className="minus">{s}</li>)}</ul>
              </div>
              <div className="fd-col">
                <h4>Compétences signatures</h4>
                <ul className="sig-list">
                  {lore.skills.map((sk) => <SignatureSkill key={`${sk.hero}-${sk.index}`} {...sk} />)}
                </ul>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="side-empty">
          <p>Choisissez une faction</p>
          <small>En bêta, chaque faction joue avec ses trois héros.</small>
        </div>
      )}
    </section>
  );
}

function HeroStand({ hero, onOpen }) {
  const url = heroImageUrl(hero);
  const ratio = heroSheetRatio(hero);
  return (
    <button type="button" className={`hero-stand ${isCaptain(hero) ? 'cap' : ''}`} onClick={onOpen}
      title={`Fiche de ${hero.nom} : statistiques et compétences`}>
      <div className="hs-art">
        {url
          ? <img src={url} alt={hero.nom} draggable={false} style={{ height: `${Math.round(ratio * 100)}%` }} />
          : <span className="hs-emoji">{roleIcon(hero.role)}</span>}
        {/* Tout le héros est déjà un bouton : ce « bouton » n'est qu'un repère visuel, affiché au survol. */}
        <span className="hs-profile" aria-hidden="true">Voir le profil</span>
      </div>
      <div className="hs-plate">
        <b>{isCaptain(hero) && <span className="hs-star"><GameIcon name="ui/capitaine" size={14} fallback="★" /></span>}{hero.nom}</b>
        <span className="hs-role">{hero.role}{isCaptain(hero) ? ' · Capitaine' : ''}</span>
      </div>
    </button>
  );
}

function SignatureSkill({ hero: nom, index, text }) {
  const hero = heroByName(nom);
  if (!hero) return null;
  const comp = hero.competences[index];
  return (
    <li className="sig-skill" title={comp?.description?.replace(/\*\*/g, '')}>
      <SkillIcon url={skillIconUrl(hero, index)} category={skillCategory(skillDef(hero, index))} size={38} title="" />
      <div>
        <b>{comp?.nom}</b>
        <span>{text}</span>
      </div>
    </li>
  );
}
