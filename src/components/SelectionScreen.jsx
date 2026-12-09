/**
 * Écran de sélection en face à face, première étape : chaque joueur choisit sa faction. Chaque côté présente la
 * faction sur son décor : emblème, accroche, tous ses héros, forces, faiblesses et compétences signatures.
 * Une fois les deux factions validées, on passe à la sélection des héros (HeroDraft.jsx), puis au combat.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { FACTIONS_LORE } from '../data/factionsLore';
import { roleIcon } from '../ui/constants';
import { skillCategory } from '../ui/heroUi';
import { makeHero, skillDef } from '../engine/game';
import { factionBgUrl, factionEmblemUrl, heroImageUrl, heroSheetRatio, heroStandBoost, skillIconUrl } from './sprites';
import SkillIcon from './SkillIcon';
import { HeroSheet } from './TeamPanel';
import './selection.css';
import GameIcon from './GameIcon';
import HeroDraft from './HeroDraft';
import { useIsMobile } from '../ui/useMobile';
import './mobile.css';

const HEROES = herosData.HerosData;
const FACTIONS = [...new Set(HEROES.map((h) => h.faction))];
const isCaptain = (h) => h.stats.PE === 5;
/** Tous les héros de la faction, capitaine en premier. */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction).sort((a, b) => isCaptain(b) - isCaptain(a));
/** Ordre d'affichage sur la scène : capitaine au centre. */
/** Places échangées dans la rangée, pour l'équilibre visuel (un grand héros sur le bord plutôt qu'au milieu). */
const LINEUP_SWAPS = [['Kraama', 'Vanatü']];
/**
 * Rangées composées à la main (clé : le capitaine) : l'ordre de gauche à droite et les héros en retrait. Les Nécro :
 * Herni, le colosse, au centre derrière ; Alfred et Slam devant lui ; Philipp et Oktav en retrait sur les bords.
 */
const LINEUP_LAYOUTS = {
  Alfred: { order: ['Philipp', 'Alfred', 'Herni', 'Slam', 'Oktav'], back: ['Philipp', 'Herni', 'Oktav'] },
  Sono: { order: ['Shinzu', 'Sono', 'Akito', 'Jindo', 'Wagu'], back: ['Shinzu', 'Akito', 'Wagu'] },
  'Hönur': { order: ['Frigg', 'Virgil', 'Hönur', 'Stig', 'Ulf'], back: ['Frigg', 'Hönur', 'Ulf'] },
};
const layoutOf = (team) => LINEUP_LAYOUTS[team[0]?.nom];
const lineupOf = ([captain, ...others]) => {
  const layout = captain && LINEUP_LAYOUTS[captain.nom];
  if (layout) {
    const all = [captain, ...others];
    return layout.order.map((n) => all.find((h) => h.nom === n)).filter(Boolean);
  }
  if (!captain) return [];
  const half = Math.ceil(others.length / 2);
  const row = [...others.slice(0, half), captain, ...others.slice(half)];
  for (const [a, b] of LINEUP_SWAPS) {
    const i = row.findIndex((h) => h.nom === a), j = row.findIndex((h) => h.nom === b);
    if (i >= 0 && j >= 0) [row[i], row[j]] = [row[j], row[i]];
  }
  return row;
};
const heroByName = (nom) => HEROES.find((h) => h.nom === nom);

/** Emblème de la faction ; sans `size`, sa taille vient de la feuille de style (médaillons du choix de faction). */
function Emblem({ faction, size }) {
  const url = factionEmblemUrl(faction);
  return url
    ? <img className="emblem" src={url} alt="" draggable={false} style={size ? { width: size, height: size } : undefined} />
    : <span className="emblem emoji" style={size ? { fontSize: size * 0.6 } : undefined}>{FACTIONS_INFO[faction]?.icon ?? '◆'}</span>;
}

export default function SelectionScreen({ onStartGame, onBack }) {
  const [picks, setPicks] = useState({ A: null, B: null });
  // Étape : choix des factions, puis sélection des héros.
  const [step, setStep] = useState('factions');
  const pick = (team, f) => setPicks((p) => ({ ...p, [team]: f }));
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
  const mobile = useIsMobile();
  // Vue mobile : un joueur à la fois, Joueur 1 puis Joueur 2, chacun sur son écran.
  const [mTeam, setMTeam] = useState('A');

  if (step === 'heroes') {
    return <HeroDraft factions={picks} onBack={() => setStep('factions')} onStart={(a, b) => onStartGame({ faction: picks.A, heroes: a }, { faction: picks.B, heroes: b })} />;
  }

  const sheetEl = sheetHero && (
    <HeroSheet hero={sheetHero} preview nav={{ prev: neighbour(-1), next: neighbour(1) }}
      onClose={() => { setSheet(null); document.activeElement?.blur(); }} />
  );

  if (mobile) {
    const first = mTeam === 'A';
    const back = first ? onBack : () => setMTeam('A');
    const next = () => {
      if (first) { setMTeam('B'); window.scrollTo(0, 0); } else setStep('heroes');
    };
    return (
      <div className={`selection mobile team-${mTeam}`}>
        <header className="m-top">
          {back && <button type="button" className="m-back" onClick={back} aria-label={first ? 'Accueil' : 'Retour au Joueur 1'}>‹</button>}
          <div className="m-title">
            <b>{first ? 'Joueur 1' : 'Joueur 2'}</b>
            <span>Choix de la faction · {first ? '1' : '2'}/2</span>
          </div>
        </header>
        <PlayerSide key={mTeam} team={mTeam} faction={picks[mTeam]} mobile onPick={(f) => pick(mTeam, f)}
          onOpenHero={(raw) => setSheet({ team: mTeam, raw })} />
        <footer className="m-bar">
          <button type="button" className="btn primary m-go" disabled={!picks[mTeam]} onClick={next}>
            {!picks[mTeam] ? 'Choisissez une faction' : first ? 'Valider · au Joueur 2 ›' : 'Valider · choix des héros ›'}
          </button>
        </footer>
        {sheetEl}
      </div>
    );
  }

  return (
    <div className="selection">
      {onBack && <button type="button" className="sel-back" onClick={onBack}>‹ Accueil</button>}

      <div className="sel-versus">
        <PlayerSide team="A" faction={picks.A} onPick={(f) => pick('A', f)} 
          onOpenHero={(raw) => setSheet({ team: 'A', raw })} />
        <div className="sel-vs" aria-hidden="true"><span>VS</span></div>
        <PlayerSide team="B" faction={picks.B} onPick={(f) => pick('B', f)} 
          onOpenHero={(raw) => setSheet({ team: 'B', raw })} />
      </div>

      <footer className="sel-footer">
        <button type="button" className="btn primary sel-start" disabled={!ready} onClick={() => setStep('heroes')}>
          {ready ? 'Valider les factions ›' : 'Choisissez deux factions'}
        </button>
      </footer>

      {sheetEl}
    </div>
  );
}

function PlayerSide({ team, faction: picked, onPick, onOpenHero, mobile = false }) {
  // Survol d'un emblème : tant qu'aucune faction n'est choisie, elle s'affiche en aperçu.
  // Une fois une faction choisie, le survol ne change plus l'affichage.
  const [hovered, setHovered] = useState(null);
  const faction = picked ?? hovered;
  const previewing = !picked && !!hovered;
  const info = faction ? FACTIONS_INFO[faction] : null;
  const lore = faction ? FACTIONS_LORE[faction] : null;
  const members = faction ? teamOf(faction) : [];
  const lineup = lineupOf(members), layout = layoutOf(members);
  const center = (lineup.length - 1) / 2;
  const bg = faction ? factionBgUrl({ faction }) : null;

  return (
    <section className={`sel-side side-${team} team-${team} ${faction ? 'chosen' : ''} ${previewing ? 'previewing' : ''}`}
      style={{ '--fc': info?.color ?? '#a77a3e', '--side-bg': bg ? `url("${bg}")` : 'none' }}>
      {/* Les factions en colonne sur le bord extérieur du camp ; le nom apparaît au survol. Sur mobile, en bande
          avec des flèches de part et d'autre. */}
      <RailFrame mobile={mobile}>
      <div className="faction-rail" role="radiogroup" aria-label="Faction" style={{ '--n': FACTIONS.length }}>
        {FACTIONS.map((f) => (
          <button key={f} type="button" role="radio" aria-checked={f === picked} aria-label={FACTIONS_INFO[f]?.nom ?? f}
            className={`faction-btn ${f === picked ? 'on' : ''}`} style={{ '--fc': FACTIONS_INFO[f]?.color }}
            onClick={() => onPick(f)}
            {...(mobile ? {} : {
              onMouseEnter: () => setHovered(f), onMouseLeave: () => setHovered(null),
              onFocus: () => setHovered(f), onBlur: () => setHovered(null),
            })}>
            <span className="fb-medal"><Emblem faction={f} /></span>
            <span className="fb-name" aria-hidden="true">{FACTIONS_INFO[f]?.nom ?? f}</span>
          </button>
        ))}
      </div>
      </RailFrame>

      <div className="side-main">
        <header className="side-head">
          <span className="side-player">{team === 'A' ? 'Joueur 1' : 'Joueur 2'}</span>
          {faction && (
            <div className="faction-title">
              <Emblem faction={faction} size={58} />
              <div>
                <h3>{info?.nom ?? faction}{previewing && <span className="preview-tag">Aperçu</span>}</h3>
                <p>{lore?.tagline ?? info?.orientation}</p>
              </div>
            </div>
          )}
        </header>

        {faction ? (
          <>
            <div className="lineup" style={{ '--n': lineup.length }}>
              {lineup.map((h, i) => (
                <HeroStand key={h.nom} hero={h} slot={i} back={layout ? layout.back.includes(h.nom) : i % 2 !== center % 2} onOpen={() => onOpenHero(h)} />
              ))}
            </div>

            {lore && (
              <div className="faction-details">
                <div className="fd-col">
                  <h4>Forces</h4>
                  <ul className="fd-list">{lore.strengths.map((s) => <li key={s} className="plus">{s}</li>)}</ul>
                </div>
                <div className="fd-col">
                  <h4>Faiblesses</h4>
                  <ul className="fd-list">{lore.weaknesses.map((s) => <li key={s} className="minus">{s}</li>)}</ul>
                </div>
                <div className="fd-col fd-sigs">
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
            <p>{mobile ? '' : team === 'A' ? '‹ ' : ''}Choisissez une faction{!mobile && team === 'B' ? ' ›' : ''}</p>
            <small>Trois héros par équipe, à choisir à l'étape suivante.</small>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Bande des factions en vue mobile : la bande ne se fait pas glisser à la main, deux flèches la font défiler d'une
 * page, et s'éteignent au bout. À l'ouverture, la faction choisie est amenée dans la bande. Sur grand écran, rien.
 */
function RailFrame({ mobile, children }) {
  const box = useRef(null);
  const [ends, setEnds] = useState({ prev: false, next: false });
  const rail = () => box.current?.querySelector('.faction-rail');
  useEffect(() => {
    const r = box.current?.querySelector('.faction-rail');
    if (!mobile || !r) return undefined;
    const update = () => setEnds({ prev: r.scrollLeft > 2, next: r.scrollLeft + r.clientWidth < r.scrollWidth - 2 });
    r.querySelector('.faction-btn.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    const raf = requestAnimationFrame(update);
    r.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(raf); r.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [mobile]);
  if (!mobile) return children;
  const page = (d) => { const r = rail(); r?.scrollBy({ left: d * r.clientWidth * 0.8, behavior: 'smooth' }); };
  return (
    <div className="m-rail" ref={box}>
      <button type="button" className="m-rail-arrow" disabled={!ends.prev} onClick={() => page(-1)} aria-label="Factions précédentes">‹</button>
      {children}
      <button type="button" className="m-rail-arrow" disabled={!ends.next} onClick={() => page(1)} aria-label="Factions suivantes">›</button>
    </div>
  );
}

/**
 * Un héros de la formation, à sa place (`slot`) dans la rangée. Deux rangs : le capitaine et les ailiers devant,
 * les autres en retrait (`back`), plus haut et un peu plus petits, entre eux. Les plaques restent toutes sur la
 * même ligne, sous chaque héros.
 */
function HeroStand({ hero, slot, back, onOpen }) {
  const url = heroImageUrl(hero);
  const ratio = heroSheetRatio(hero), boost = heroStandBoost(hero);
  return (
    <button type="button" className={`hero-stand ${back ? 'back' : 'front'}`} onClick={onOpen}
      style={{ '--slot': slot }} title={`Fiche de ${hero.nom} : statistiques et compétences`}>
      <span className="hs-art">
        {url
          ? <img src={url} alt={hero.nom} draggable={false} style={{ height: `${Math.round(ratio * 100)}%`, scale: boost === 1 ? undefined : `${boost}` }} />
          : <span className="hs-emoji">{roleIcon(hero.role)}</span>}
        {/* Tout le héros est déjà un bouton : ce « bouton » n'est qu'un repère visuel, affiché au survol. */}
        <span className="hs-profile" aria-hidden="true">Voir le profil</span>
      </span>
      <span className="hs-plate">
        <b>{hero.nom}</b>
        <span className="hs-role">{hero.role}</span>
      </span>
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
