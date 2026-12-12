/**
 * Panneaux d'équipe (cartes des héros sur les côtés du plateau) et fiche détaillée d'un héros (fenêtre).
 */
import { useEffect, useState } from 'react';
import TalentTree from './TalentTree';
import { useHeroStage } from './heroStage';
import { roleIcon, roleIconName, TEAM_LABEL } from '../ui/constants';
import { heroStatuses, MOD_STAT, UNTIL_SHORT } from '../ui/heroUi';
import { hpTier } from '../ui/health';
import VitalBars from './VitalBars';
import { baseStat, effStat, skillDef, teamHeroes } from '../engine/game';
import { faceFocus, factionBgUrl, factionEmblemUrl, heroImageUrl, heroKoPose } from './sprites';
import { TeamGauge } from './Hud';
import StatIcon from './StatIcon';
import { FACTIONS_INFO } from '../data/factionsInfo';
import './teams.css';
import './mobile.css';
import { useIsMobile } from '../ui/useMobile';
import StateIcon from './StateIcon';
import GameIcon, { CaseIcon } from './GameIcon';
import { awakenOptions, nextTier as nextXpTier, unlockHint, XP_TIERS, MASTERY_TIER } from '../engine/ranks';


/** Décor de la faction en variable CSS (utilisé par rpg.css). */
const bgStyle = (hero) => {
  const url = factionBgUrl(hero);
  return url ? { '--faction-bg': `url("${url}")` } : undefined;
};

function HeroPortrait({ hero, big = false }) {
  const url = heroImageUrl(hero);
  return url
    ? <img {...(big ? { className: 'sheet-art' } : faceFocus(hero, 'hc-art'))} src={url} alt={hero.nom} draggable={false} />
    : <span className={big ? 'sheet-emoji' : 'hc-emoji'}>{roleIcon(hero.role)}</span>;
}

/** Le héros sur le socle de sa faction, à sa taille (heroStage.js). */
function SheetStage({ hero }) {
  const { socle, style } = useHeroStage(hero);
  const ko = !hero.alive ? heroKoPose(hero) : null;
  const [koK, setKoK] = useState(null);
  return (
    <section className={`sheet-center ${socle ? 'has-socle' : ''}`} style={socle ? style : undefined}>
      <div className="sheet-glow" />
      {/* Hors combat : le héros gît au sol, sans socle (son ombre reste). */}
      {ko ? null : socle ? <img className="sheet-socle" src={socle.url} alt="" draggable={false} /> : <div className="sheet-pedestal" />}
      {ko ? (
        // Hors combat : le héros gît sur son socle (sa pose « ko » du plateau, à la même échelle).
        <img className="sheet-art ko-pose" src={ko.url} alt={`${hero.nom}, hors combat`} draggable={false}
          style={koK ? { '--ko-k': koK } : undefined}
          onLoad={(e) => setKoK(e.currentTarget.naturalHeight / ko.ref)} />
      ) : <HeroPortrait hero={hero} big />}
      {/* Hors combat : la même tête de mort et le même « K.O. » blanc que la colonne d'équipe, en sceau au-dessus du corps. */}
      {!hero.alive && <span className="sheet-ko"><GameIcon name="ui/ko" size={44} fallback="☠" /><b>K.O.</b><small>Hors combat</small></span>}
    </section>
  );
}

/** Au-delà de ce nombre d'états, les cartes d'équipe en montrent un de moins et regroupent le reste dans un médaillon « +N ». */
const RAIL_MAX = 3;

/** Une ligne de l'infobulle des états : l'hexagone, le nom, puis l'effet et la durée. */
function StatusLine({ st }) {
  return (
    <li className={`hs-line hs-${st.tone}`} style={st.ring ? { '--ring': st.ring } : undefined}>
      <StateIcon name={st.iconKey} ring={st.ring} size={24} fallback={st.icon} />
      <span><b>{st.label}</b>{st.detail && <em>{st.detail}</em>}</span>
    </li>
  );
}

function StatusChips({ hero, detailed = false }) {
  const list = heroStatuses(hero);
  if (!list.length) return detailed ? <div className="muted small">Aucun état actif.</div> : null;
  if (detailed) {
    return (
      <div className="sheet-states">
        {list.map((s) => (
          <span key={s.key} className={`st st-${s.tone}`} style={s.ring ? { '--ring': s.ring } : undefined} title={`${s.label}${s.detail ? ` — ${s.detail}` : ''}`}>
            <i>{s.iconKey ? <StateIcon name={s.iconKey} ring={s.ring} size={20} fallback={s.icon} /> : s.icon}</i><b>{s.label}</b>{s.detail && <em>{s.detail}</em>}
          </span>
        ))}
      </div>
    );
  }
  // Carte d'équipe : les états en colonne, à cheval sur le bord de la carte côté plateau. Trop nombreux, les derniers
  // passent dans un médaillon « +N » dont l'infobulle (qui défile) les liste tous.
  const over = list.length > RAIL_MAX;
  const shown = over ? list.slice(0, RAIL_MAX - 1) : list;
  return (
    <span className="hc-states" aria-label={`États : ${list.map((s) => s.label).join(', ')}`}>
      {shown.map((s) => (
        <span key={s.key} className={`st st-${s.tone}`} title={`${s.label}${s.detail ? ` — ${s.detail}` : ''}`}>
          <StateIcon name={s.iconKey} ring={s.ring} size={26} fallback={s.icon} />
          {s.turns > 1 ? <small className="st-turns">{s.turns}</small> : null}
        </span>
      ))}
      {over && (
        <span className="hs-more" onClick={(e) => e.stopPropagation()}>
          <span className="hs-more-medal"><b>+{list.length - shown.length}</b></span>
          <span className="hs-pop" role="tooltip">
            <span className="hs-pop-title">États actifs · {list.length}</span>
            <ul>{list.map((st) => <StatusLine key={st.key} st={st} />)}</ul>
          </span>
        </span>
      )}
    </span>
  );
}

/** Progression vers le prochain palier d'XP (0 → 1), à partir du palier précédent. */
function xpProgress(xp) {
  const next = nextXpTier(xp);
  if (!next) return 1;
  const prev = [0, 3, 6, 10].filter((t) => t < next).pop() ?? 0;
  return Math.max(0, Math.min(1, (xp - prev) / (next - prev)));
}
const xpTitle = (h) => {
  const next = nextXpTier(h.xp);
  return next ? `Expérience : ${h.xp} XP, prochain palier (point d'éveil) à ${next} XP` : `Expérience : ${h.xp} XP, Maîtrise atteinte`;
};

export function HeroCard({ hero, active, hovered, side, onOpen }) {
  // Éveil possible tout de suite, avec un point d'éveil du héros.
  const awakenXp = awakenOptions(hero).length > 0;
  const cls = [
    'hero-card', `team-${hero.team}`, side,
    active && 'active', hovered && 'hovered', hero.activated && !active && 'done', !hero.alive && 'dead',
    factionBgUrl(hero) && 'has-bg', awakenXp && 'can-awaken',
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} data-hero={hero.id} onClick={() => onOpen(hero.id)}
      title={awakenXp ? `${hero.nom} peut éveiller une compétence : ouvrir sa fiche` : `Fiche de ${hero.nom}`}
      style={bgStyle(hero)}>
      <span className="hc-portrait">
        <HeroPortrait hero={hero} />
        {!hero.alive && <span className="hc-ko">K.O.</span>}
      </span>
      <span className="hc-body">
        <span className="hc-name">{hero.nom}</span>
        <VitalBars hero={hero} />
        <span className="hc-res">
          {hero.stats.ARM > 0 && <span className="hc-arm" title="Armure"><StatIcon stat="armure" size={16} />{hero.arm}</span>}
          <span className="hc-xp" title={xpTitle(hero)}><StatIcon stat="xp" size={17} />{hero.xp}{nextXpTier(hero.xp) ? <small>/{nextXpTier(hero.xp)}</small> : null}</span>
        </span>
        <span className="hc-bar xp" title={xpTitle(hero)}><i style={{ width: `${xpProgress(hero.xp) * 100}%` }} /></span>
        <StatusChips hero={hero} />
      </span>
      {/* Appel à l'action sur toute la largeur de la carte, sous le portrait et les jauges. */}
      {awakenXp && <span className="hc-cta">✦ Éveiller une compétence</span>}
    </button>
  );
}

/**
 * Anneau de vie autour du médaillon : un seul arc ouvert en bas, la vie (vert) puis l'armure (bleu) à sa suite,
 * chacune à la longueur de son maximum ; la part perdue reste sombre.
 */
function VitalRing({ hero, size = 62 }) {
  const r = size / 2 - 3.5, C = 2 * Math.PI * r, SPAN = 0.8, GAP = hero.stats.ARM > 0 ? 0.025 : 0;
  const pvMax = hero.stats.PV, armMax = Math.max(0, hero.stats.ARM), total = pvMax + armMax;
  const pvLen = C * (SPAN - GAP) * (pvMax / total), armLen = C * (SPAN - GAP) * (armMax / total);
  const pvOn = pvLen * Math.max(0, hero.pv) / pvMax, armOn = armMax ? armLen * Math.max(0, hero.arm) / armMax : 0;
  const arc = (len, from, cls) => (len > 0.5 ? (
    <circle className={cls} cx={size / 2} cy={size / 2} r={r} fill="none" strokeDasharray={`${len} ${C}`} strokeDashoffset={-from} />
  ) : null);
  const armFrom = pvLen + C * GAP;
  // La vie prend la couleur de son état, comme l'anneau des portraits de la frise (vert, jaune, orange, rouge).
  const pvColor = hpTier(hero.pv, pvMax).mid;
  return (
    <svg className="vr" style={{ '--pv-color': pvColor, transform: `rotate(${90 + (1 - SPAN) * 180}deg)` }} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {arc(pvLen, 0, 'vr-track')}{arc(pvOn, 0, 'vr-pv')}
      {armMax > 0 && <>{arc(armLen, armFrom, 'vr-track')}{arc(armOn, armFrom, 'vr-arm')}</>}
    </svg>
  );
}

/**
 * États d'un héros de la colonne d'équipe : tous visibles, en petites icônes alignées (sur deux lignes au besoin),
 * chacune avec son nom et son effet au survol. Bonus d'abord, puis malus.
 */
function StateRow({ hero }) {
  const list = heroStatuses(hero);
  if (!list.length) return null;
  const rank = (s) => (s.tone === 'buff' ? 0 : s.tone === 'debuff' ? 2 : 1);
  return (
    <span className="hm-states" aria-label={`États : ${list.map((s) => s.label).join(', ')}`}>
      {[...list].sort((a, b) => rank(a) - rank(b)).map((s) => (
        <span key={s.key} className={`hm-st st-${s.tone}`} title={`${s.label}${s.detail ? ` — ${s.detail}` : ''}`}>
          <StateIcon name={s.iconKey} ring={s.ring} size={20} fallback={s.icon} />
          {s.turns > 1 ? <small className="st-turns">{s.turns}</small> : null}
        </span>
      ))}
    </span>
  );
}

/**
 * Carte d'équipe en médaillon (variante A) : le portrait rond cerné de l'anneau PV + armure, le nom, les chiffres,
 * l'XP et les états. Un clic sélectionne le héros (comme dans la frise) ; la fiche s'ouvre par le petit bouton
 * qui apparaît au survol, par un clic droit, ou par l'appel « Éveiller ».
 */
export function HeroMedal({ hero, active, hovered, side, onOpen, onPick }) {
  const awakenXp = awakenOptions(hero).length > 0;
  const next = nextXpTier(hero.xp);
  const cls = [
    'hero-medal', `team-${hero.team}`, side,
    active && 'active', hovered && 'hovered', hero.activated && !active && 'done', !hero.alive && 'dead', awakenXp && 'can-awaken',
  ].filter(Boolean).join(' ');
  return (
    <div className={cls} data-hero={hero.id}>
      <button type="button" className="hm-main" onClick={() => (onPick ? onPick(hero) : onOpen(hero.id))}
        onContextMenu={(e) => { e.preventDefault(); onOpen(hero.id); }}
        title={`${hero.nom} — ${hero.pv}/${hero.stats.PV} PV${hero.stats.ARM > 0 ? `, ${hero.arm}/${hero.stats.ARM} armure` : ''} · clic droit : fiche`}>
        <span className="hm-medal">
          <VitalRing hero={hero} />
          {/* Le visage cadré exactement comme les portraits de la frise. */}
          <span className="hm-face portrait-face">
            {heroImageUrl(hero) ? <img {...faceFocus(hero, '', true)} src={heroImageUrl(hero)} alt="" draggable={false} /> : <span className="hc-emoji">{roleIcon(hero.role)}</span>}
          </span>
          {/* Hors combat : une tête de mort et « K.O. » en blanc, centrés sur le visage. */}
          {!hero.alive && <span className="hm-ko"><GameIcon name="ui/ko" size={22} fallback="☠" /><b>K.O.</b></span>}
        </span>
        <span className="hm-body">
          <span className="hm-name">{hero.nom}</span>
          <span className="hm-nums">
            {/* Chaque valeur avec son icône et son maximum, aux couleurs de l'anneau (vie verte, armure bleue). */}
            <b className="pv" title="Points de vie"><StatIcon stat="pv" size={13} />{Math.max(0, hero.pv)}<small>/{hero.stats.PV}</small></b>
            {hero.stats.ARM > 0 && <b className="arm" title="Armure"><StatIcon stat="armure" size={13} />{hero.arm}<small>/{hero.stats.ARM}</small></b>}
            <b className="xp" title={xpTitle(hero)}><StatIcon stat="xp" size={13} />{hero.xp}{next ? <small>/{next}</small> : null}</b>
          </span>
          <StateRow hero={hero} />
        </span>
      </button>
      <button type="button" className="hm-sheet" onClick={() => onOpen(hero.id)} aria-label={`Fiche de ${hero.nom}`} title={`Fiche de ${hero.nom}`}>
        <GameIcon name="ui/stats" size={16} fallback="i" />
      </button>
      {awakenXp && <button type="button" className="hc-cta hm-cta" onClick={() => onOpen(hero.id)}>✦ Éveiller une compétence</button>}
    </div>
  );
}

/**
 * Colonne d'équipe : un seul bloc par faction, centré verticalement — emblème de la faction en haut au milieu,
 * joueur, PE et orbes, puis les cartes des héros. `children` se range en bas de colonne (le journal, côté droit).
 */
/** Précision de règle d'une compétence (note du moteur) : écrite sous la description, avec une étiquette « Règle ». */
function SkillRule({ note }) {
  if (!note) return null;
  return (
    <p className="sk-rule">
      <span className="sk-rule-tag"><GameIcon name="ui/regle" size={12} fallback="⚙" /> Règle</span> {note}
    </p>
  );
}

export function TeamPanel({ game, team, side, hoveredId, onOpen, onOrbs, onPick, children }) {
  const heroes = teamHeroes(game, team);
  const mobile = useIsMobile();
  const emblem = factionEmblemUrl(heroes[0]?.faction);
  return (
    <div className={`team-panel ${side} team-${team} ${game.currentPlayer === team ? 'current' : ''} ${mobile ? '' : 'medals'}`}>
      <div className="tp-center">
        <section className={`team-block ${emblem ? 'has-emblem' : ''}`} aria-label={TEAM_LABEL[team]}>
          <span className="tb-beam" aria-hidden />
          {emblem && (
            <span className="tb-crest" aria-hidden>
              <span className="tb-crest-ring" />
              <img className="tb-emblem" src={emblem} alt="" draggable={false} />
            </span>
          )}
          <TeamGauge game={game} team={team} onOrbs={onOrbs} />
          {heroes.map((h) => (mobile
            ? <HeroCard key={h.id} hero={h} side={side} active={h.id === game.activeHeroId} hovered={h.id === hoveredId} onOpen={onOpen} />
            : <HeroMedal key={h.id} hero={h} side={side} active={h.id === game.activeHeroId} hovered={h.id === hoveredId} onOpen={onOpen} onPick={onPick} />))}
        </section>
      </div>
      {children}
    </div>
  );
}


/** États au-dessus du personnage : icône, effet court dessous, détail au survol (ou au focus clavier). */
function StateBadges({ hero }) {
  const list = heroStatuses(hero);
  if (!list.length) return <p className="sheet-badges-none">Aucun état : ni bonus, ni malus.</p>;
  // Une ligne par état : icône dans un médaillon à la couleur du type, nom, puis effet et durée.
  const rows = list.map((st) => {
    const isMod = st.tone === 'buff' || st.tone === 'debuff';
    const title = st.name ?? (isMod ? st.short : st.label);
    const sub = st.tone === 'cond'
      ? [st.short, st.turns ? `${st.turns} tour${st.turns > 1 ? 's' : ''}` : 'jusqu\'à suppression'].join(' · ')
      : st.sub ?? (isMod ? [st.src, UNTIL_SHORT[st.until]].filter(Boolean).join(' · ') : st.short !== title ? st.short : st.detail);
    return { st, title, sub };
  });
  return (
    <ul className="state-rows" aria-label="États actifs">
      {rows.map(({ st, title, sub }) => (
        <li key={st.key} className={`sr sb-${st.tone}`} tabIndex={0}
          style={{ ...(st.color && { '--tone': st.color }), ...(st.ring && { '--ring': st.ring }) }}>
          <span className="sr-ico">
            <StateIcon name={st.iconKey} ring={st.ring} size={28}
              fallback={st.stat && MOD_STAT[st.stat] ? <><StatIcon stat={MOD_STAT[st.stat]} size={16} />{st.icon}</> : st.icon} />
          </span>
          <b className="sr-name">{title}</b>
          {st.turns > 1 ? <em className="sr-turns">{st.turns}</em> : null}
          {/* Détail au survol (ou au focus clavier) : effet, durée, source, règle complète. */}
          <span className="sr-tip" role="tooltip">
            <b>{st.label}</b>
            {sub && <span className="sr-sub">{sub}</span>}
            {st.detail && st.detail !== sub && <span>{st.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Caractéristiques de la fiche : clé, nom, précision, et si la valeur est un nombre de dés (affichée « N 🎲 »,
 * comme dans les infobulles des actions). Les caractéristiques en dés viennent d'abord, à la suite. TIR n'apparaît que pour les héros qui tirent, SORT que pour ceux qui en ont.
 */
// Caractéristiques de la fiche : clé, libellé, précision, en dés (sinon en cases), couleur du médaillon (celle de la
// roue de l'écran de sélection).
const STATS = [
  ['ATT', 'Attaque', 'au corps à corps', true, '#e08a2e'],
  ['TIR', 'Tir', 'à distance', true, '#b9824a'],
  ['SORT', 'Sort', 'attaque magique', true, '#35c6d6'],
  ['DEF', 'Défense', 'contre les attaques', true, '#3f8fe0'],
  ['MOUV', 'Mouvement', 'nombre de cases', false, '#4fbf6a'],
  ['CAC', 'Allonge', 'nombre de cases', false, '#d6b043'],
  ['DIST', 'Portée', 'des tirs et sorts', false, '#a36ee0'],
];

/**
 * Chemin d'expérience, en tête de l'arbre des talents : la jauge violette avance de 0 à 10 XP et passe par les
 * paliers qui donnent un point d'éveil (3 : rang II, 6 : rang III, 10 : Maîtrise), en losanges comme les talents.
 */
function XpPath({ xp, next }) {
  const pct = (v) => `${Math.min(100, (v / MASTERY_TIER) * 100)}%`;
  const label = { 3: 'II', 6: 'III', 10: '★' };
  const hint = { 3: 'Rang II', 6: 'Rang III', 10: 'Maîtrise' };
  return (
    <div className="xp-path" title={next ? `Expérience : ${xp} XP, prochain palier (point d'éveil) à ${next} XP` : `Expérience : ${xp} XP, Maîtrise atteinte`}>
      <span className="xp-gem"><StatIcon stat="xp" size={22} /></span>
      <div className="xp-rail">
        <span className="xp-track"><i style={{ width: pct(xp) }} /></span>
        {XP_TIERS.map((t) => (
          <span key={t} className={`xp-tier ${xp >= t ? 'got' : ''} ${t === next ? 'next' : ''}`} style={{ left: pct(t) }}>
            <i><b>{label[t]}</b></i><small>{t} XP · {hint[t]}</small>
          </span>
        ))}
      </div>
      <span className="xp-count"><b>{xp}</b>{next ? <small>/{next} XP</small> : <small>XP</small>}</span>
    </div>
  );
}

/** Fiche en grand : personnage au centre, caractéristiques à gauche, compétences à droite. */
/**
 * `nav` (facultatif) : { prev, next } avec { nom, go } pour passer au héros voisin (flèches à côté du nom,
 * et touches ← → du clavier).
 */
/** `showTeam` : le camp sous le nom (pas dans la galerie de l'accueil, hors partie). */
export function HeroSheet({ hero, onClose, preview = false, onAwaken = null, nav = null, showTeam = true }) {
  const mobile = useIsMobile();
  // Vue mobile : caractéristiques et arbre des talents en blocs repliables, fermés à l'ouverture (la fiche tient sans
  // défiler). L'arbre s'ouvre d'office quand un éveil attend le joueur.
  const canAwaken = !preview && hero?.awaken?.length > 0 && awakenOptions(hero).length > 0;
  const [open, setOpen] = useState({ stats: false, tree: canAwaken });
  const fold = (key, label) => mobile && (
    <button type="button" className={`m-fold m-fold-${key} ${open[key] ? 'open' : ''}`} aria-expanded={open[key]}
      onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}>
      <span>{label}</span><i aria-hidden="true">›</i>
    </button>
  );
  const shows = (key) => !mobile || open[key];
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      else if (e.key === 'ArrowLeft' && nav?.prev) { e.preventDefault(); nav.prev.go(); }
      else if (e.key === 'ArrowRight' && nav?.next) { e.preventDefault(); nav.next.go(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, nav]);
  if (!hero) return null;
  const nextTier = nextXpTier(hero.xp);
  const isPassive = ({ def }) => !def || def.manual || (def.passive && !def.activePassive);
  return (
    <div className={`sheet-back ${mobile ? 'mobile' : ''}`} onClick={onClose}>
      {/* Flèches posées à cheval sur les bords gauche et droit de la fiche, à mi-hauteur (hors de la fiche,
          qui rogne son contenu). */}
      {nav && ['prev', 'next'].map((dir) => {
        const to = nav[dir];
        const label = dir === 'prev' ? 'Héros précédent' : 'Héros suivant';
        return (
          <button key={dir} type="button" className={`sheet-nav ${dir}`} disabled={!to}
            onClick={(e) => { e.stopPropagation(); to?.go(); }}
            aria-label={to ? `${label} : ${to.nom}` : label} title={to ? `${to.nom} (${dir === 'prev' ? '←' : '→'})` : undefined}>
            {dir === 'prev' ? '‹' : '›'}
          </button>
        );
      })}
      {/* La croix, hors de la fiche, à son angle haut droit. */}
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>
      <div className={`hero-sheet team-${hero.team} ${factionBgUrl(hero) ? 'has-bg' : ''}`} style={bgStyle(hero)}
        onClick={(e) => e.stopPropagation()}>
        {/* Colonne gauche : le nom, puis les états et les caractéristiques (le centre et l'arbre gagnent la hauteur). */}
        <div className="sheet-side">
          <header className="sheet-head">
            {!preview && (
              <div className="sheet-head-states">
                <h4>États actifs</h4>
                <StateBadges hero={hero} />
              </div>
            )}
            <div className="sheet-head-main">
              {/* Plaque du héros, comme sur l'écran des factions : lame penchée, rôle en médaillon, nom, puis rôle,
                  faction et camp. */}
              <div className="sheet-plate" style={{ '--fc': FACTIONS_INFO[hero.faction]?.color ?? '#a77a3e', ...(factionBgUrl(hero) ? { '--fbg': `url("${factionBgUrl(hero)}")` } : {}) }}>
                <span className="sp-in">
                  <span className="sp-role"><GameIcon name={roleIconName(hero.role)} size={28} fallback={roleIcon(hero.role)} /></span>
                  <span className="sp-id">
                    <h2>{hero.nom}</h2>
                    <span className="sheet-sub">
                      {hero.role} · {FACTIONS_INFO[hero.faction]?.nom ?? hero.faction}
                      {showTeam && <> · <span className="sheet-team">{TEAM_LABEL[hero.team]}</span></>}
                    </span>
                  </span>
                </span>
              </div>
            </div>
          </header>

          {fold('stats', 'Caractéristiques')}
          {shows('stats') && <section className="sheet-left">
            {!mobile && <h3 className="sheet-col-title">Caractéristiques</h3>}
            <div className="sheet-vitals">
              <VitalBars hero={hero} className="sheet-vbars" />
            </div>
            <ul className="sheet-stats">
              {/* Une caractéristique à 0 de base n'est pas affichée, sauf si un bonus la relève. Tombée à 0 par un état
                (immobilisation…), elle reste affichée. */}
              {STATS.filter(([k]) => baseStat(hero, k) > 0 || effStat(hero, k) > 0).map(([k, label, hint, dice, color]) => {
                const v = effStat(hero, k), base = baseStat(hero, k);
                const unit = dice ? `dé${v > 1 ? 's' : ''}` : `case${v > 1 ? 's' : ''}`;
                return (
                  <li key={k} className={`sheet-stat ${v > base ? 'bonus' : v < base ? 'malus' : ''}`} style={{ '--c': color }} title={`${label} : ${hint}`}>
                    <span className="ss-medal"><StatIcon stat={k} size={26} /></span>
                    <span className="ss-label"><b>{label}</b><small>{hint}</small></span>
                    <span className="ss-val" title={`${v} ${unit}`}>
                      {v !== base && <small title="Valeur de base">{base}</small>}{v}
                      {dice ? <GameIcon name="ui/des" size={20} fallback="🎲" /> : <CaseIcon size={20} />}
                    </span>
                  </li>
                );
            })}
            </ul>
            <p className="ss-legend">
              <span><GameIcon name="ui/des" size={14} fallback="🎲" /> dés lancés</span>
              <span><CaseIcon size={14} /> distance en cases</span>
            </p>
          </section>}
        </div>

        <SheetStage hero={hero} />

        {fold('tree', 'Arbre des talents')}
        {shows('tree') && <section className="sheet-right">
          {/* Seulement si un point peut vraiment éveiller une compétence verrouillée. */}
          {canAwaken && (
            <div className="awaken-banner">
              <b>Éveil disponible</b>
              <span>{hero.awaken.length} point{hero.awaken.length > 1 ? 's' : ''} : rang {Math.max(...hero.awaken) === 3 ? 'II ou III' : 'II'} — choisissez une compétence verrouillée.</span>
            </div>
          )}
          {!mobile && <h3 className="sheet-tree-title">Arbre des talents</h3>}
          {!preview && <XpPath xp={hero.xp} next={nextTier} />}
          <TalentTree hero={hero} key={hero.id ?? hero.nom} className="sheet-tree"
            isPassive={(c, i) => isPassive({ def: skillDef(hero, i) })}
            isOpen={(i) => !hero.unlocked || hero.unlocked.includes(i)}
            openTag={preview ? 'Dès le début' : 'Débloquée'} lockTag={preview ? 'À éveiller' : 'Verrouillée'}
            costLabel={(c, i) => (skillDef(hero, i)?.activePassive ? 'Gratuit · 1/tour' : null)}
            canAwaken={(i) => awakenOptions(hero).some((o) => o.index === i)}
            onAwaken={!preview && onAwaken ? onAwaken : null}
            extra={(n, awaken) => {
              const byXp = !n.open && hero.awaken?.some((max) => max >= n.rank);
              return (
                <>
                  {n.passive && <p className="tt-note">{n.def?.manual ? 'Non automatisé : à appliquer à la main.' : 'Se déclenche seul.'}</p>}
                  <SkillRule note={n.def?.note} />
                  {!n.open && (
                    <div className="sr-unlock">
                      {awaken && (
                        <button type="button" className={`btn primary awaken-btn ${awaken.armed ? 'armed' : ''}`} onClick={awaken.click}>
                          {awaken.armed ? 'Confirmer l\'éveil' : 'Éveiller (point d\'éveil)'}
                        </button>
                      )}
                      {!byXp || preview || !onAwaken ? <small>Verrouillée : {unlockHint(n.rank)}.</small> : null}
                    </div>
                  )}
                </>
              );
            }} />
        </section>}
      </div>
    </div>
  );
}
