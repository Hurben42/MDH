/**
 * Écran de sélection en face à face, première étape : chaque joueur choisit sa faction. Chaque côté présente la
 * faction sur son décor : emblème, accroche, tous ses héros, forces, faiblesses et compétences signatures.
 * Une fois les deux factions validées, on passe à la sélection des héros (HeroDraft.jsx), puis au combat.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import herosData from '../data/HerosData.json';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { FACTIONS_LORE } from '../data/factionsLore';
import { roleIcon, TEAM_LABEL } from '../ui/constants';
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
/** Héros de la faction, capitaine en premier ; un héros annoncé (`bientot`) n'y paraît qu'une fois son image prête. */
const teamOf = (faction) => HEROES.filter((h) => h.faction === faction && (!h.bientot || heroImageUrl(h)))
  .sort((a, b) => isCaptain(b) - isCaptain(a));
/** Ordre d'affichage sur la scène : capitaine au centre. */
/** Places échangées dans la rangée, pour l'équilibre visuel (un grand héros sur le bord plutôt qu'au milieu). */
const LINEUP_SWAPS = [['Kraama', 'Vanatü']];
/**
 * Rangées composées à la main (clé : le capitaine) : l'ordre de gauche à droite et les héros en retrait. Les Nécro :
 * Herni, le colosse, au centre derrière ; Ernest, Alfred et Slam devant lui ; Philipp et Oktav en retrait sur les bords.
 */
const LINEUP_LAYOUTS = {
  Alfred: { order: ['Philipp', 'Ernest', 'Alfred', 'Herni', 'Slam', 'Oktav'], back: ['Philipp', 'Herni', 'Oktav'] },
  Sono: { order: ['Shinzu', 'Hotaru', 'Sono', 'Akito', 'Jindo', 'Wagu'], back: ['Shinzu', 'Akito', 'Wagu'] },
  'Hönur': { order: ['Ymir', 'Frigg', 'Virgil', 'Hönur', 'Stig', 'Ulf'], back: ['Ymir', 'Frigg', 'Hönur', 'Ulf'] },
};
const lineupOf = ([captain, ...others]) => {
  const layout = captain && LINEUP_LAYOUTS[captain.nom];
  if (layout) {
    const all = [captain, ...others];
    // Un héros absent de la rangée composée (nouveau venu) s'ajoute au bout, pour ne jamais disparaître.
    return [...layout.order.map((n) => all.find((h) => h.nom === n)).filter(Boolean), ...all.filter((h) => !layout.order.includes(h.nom))];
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

/** `aiTeam` (partie contre l'IA) : ce camp est joué par l'IA. Sa faction est tirée au sort (on peut la changer), elle
 * choisit ses héros elle-même. */
export default function SelectionScreen({ onStartGame, onBack, aiTeam = null }) {
  const [picks, setPicks] = useState(() => {
    const all = [...new Set(herosData.HerosData.map((h) => h.faction))];
    return { A: null, B: null, ...(aiTeam ? { [aiTeam]: all[Math.floor(Math.random() * all.length)] } : {}) };
  });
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
    return <HeroDraft factions={picks} aiTeam={aiTeam} onBack={() => setStep('factions')} onStart={(a, b) => onStartGame({ faction: picks.A, heroes: a }, { faction: picks.B, heroes: b })} />;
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
            <b>{TEAM_LABEL[mTeam]}</b>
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
  const lineup = lineupOf(members);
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
          <span className="side-player">{TEAM_LABEL[team]}</span>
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
            <HeroRing key={faction} lineup={lineup} onOpenHero={onOpenHero} />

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

/** Durée d'un quart de tour… d'un cran de l'anneau, en millisecondes. */
const RING_MS = 560;
/**
 * Zoom des grands héros (STAND_BOOST) adouci dans l'anneau : au centre, seul et en pleine lumière, un colosse zoomé
 * ×2 (Wyrn, Kalha, Herni…) écrasait la scène. On n'en garde qu'un cinquième.
 */
const ringBoost = (b) => (b > 1 ? 1 + (b - 1) * 0.2 : b);
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Les héros de la faction sur un anneau vu en perspective. Le héros au centre, devant, est en pleine lumière ; les
 * autres tournent derrière lui, plus petits et dans l'ombre (on les devine, masqués). Les deux flèches font tourner
 * l'anneau d'un cran, dans un sens ou dans l'autre ; un clic sur un héros de côté l'amène au centre, un clic sur le
 * héros du centre ouvre sa fiche. Au départ, le capitaine est au centre.
 */
function HeroRing({ lineup, onOpenHero }) {
  const n = lineup.length;
  const start = Math.max(0, lineup.findIndex(isCaptain));
  // `target` : le cran visé (entier, sans modulo, pour tourner toujours dans le bon sens) ; `rot` : l'angle affiché.
  const [target, setTarget] = useState(start);
  const [rot, setRot] = useState(start);
  const rotRef = useRef(start);
  const swipe = useRef(null);
  useEffect(() => {
    const from = rotRef.current, to = target;
    if (from === to) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now(), ms = reduce ? 1 : RING_MS * Math.min(2, Math.abs(to - from));
    let raf;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      rotRef.current = from + (to - from) * easeInOut(k);
      setRot(rotRef.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  if (!n) return null;
  const active = ((target % n) + n) % n;
  const turn = (d) => setTarget((t) => t + d);
  /** Amène le héros `i` au centre par le plus court chemin. */
  const bring = (i) => setTarget((t) => {
    let d = (i - t) % n; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
    return t + d;
  });
  const hero = lineup[active];

  return (
    <div className="lineup ring" tabIndex={-1}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); }}
      onPointerDown={(e) => { swipe.current = e.clientX; }}
      onPointerUp={(e) => {
        const dx = swipe.current == null ? 0 : e.clientX - swipe.current;
        swipe.current = null;
        if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
      }}>
      {lineup.map((h, i) => {
        const a = ((i - rot) / n) * 2 * Math.PI;
        const depth = Math.cos(a); // 1 devant au centre, -1 tout au fond
        const near = (depth + 1) / 2;
        const light = near ** 4; // pleine lumière au centre seulement
        const url = heroImageUrl(h), ratio = heroSheetRatio(h), boost = ringBoost(heroStandBoost(h));
        const center = i === active && Math.abs(rot - target) < 0.02;
        return (
          <button key={h.nom} type="button" className={`hero-stand ring-stand ${center ? 'center' : ''}`}
            onClick={() => (i === active ? onOpenHero(h) : bring(i))}
            aria-label={i === active ? `Fiche de ${h.nom}` : `Amener ${h.nom} au centre`}
            title={i === active ? `Fiche de ${h.nom} : statistiques et compétences` : h.nom}
            style={{
              left: `${50 + Math.sin(a) * 34}%`,
              zIndex: Math.round(near * 100),
              '--ring-scale': 0.5 + 0.5 * near,
              '--ring-lift': `${(1 - near) * 15}%`,
              '--ring-light': 0.16 + 0.84 * light,
              '--ring-sat': 0.25 + 0.75 * light,
            }}>
            <span className="hs-art">
              {url
                ? <img src={url} alt={h.nom} draggable={false} style={{ height: `${Math.round(ratio * 100)}%`, scale: boost === 1 ? undefined : `${boost}` }} />
                : <span className="hs-emoji">{roleIcon(h.role)}</span>}
              {center && <span className="hs-profile" aria-hidden="true">Voir le profil</span>}
            </span>
          </button>
        );
      })}
      <button type="button" className="ring-arrow prev" onClick={() => turn(-1)} aria-label="Héros précédent">‹</button>
      <button type="button" className="ring-arrow next" onClick={() => turn(1)} aria-label="Héros suivant">›</button>
      <button type="button" className={`hs-plate ring-plate ${isCaptain(hero) ? 'cap' : ''}`} onClick={() => onOpenHero(hero)}
        title={`Fiche de ${hero.nom} : statistiques et compétences`}>
        <b>{hero.nom}</b>
        <span className="hs-role">{hero.role}{isCaptain(hero) ? ' · capitaine' : ''}{hero.bientot ? ' · bientôt' : ''}</span>
      </button>
    </div>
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
