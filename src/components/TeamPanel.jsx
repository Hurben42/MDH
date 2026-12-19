/**
 * Panneaux d'équipe (cartes des héros sur les côtés du plateau) et fiche détaillée d'un héros (fenêtre).
 */
import { MobilePage } from './MobilePage';
import { useEffect, useState } from 'react';
import TalentTree, { FaceSwitch } from './TalentTree';
import { isTwoFaced } from '../ui/heroUi';
import { useHeroStage } from './heroStage';
import { roleIcon, roleIconName, TEAM_LABEL } from '../ui/constants';
import { heroStatuses, MOD_STAT, UNTIL_SHORT } from '../ui/heroUi';
import { hpTier } from '../ui/health';
import VitalBars from './VitalBars';
import { baseStat, effStat, skillDef, teamHeroes } from '../engine/game';
import { faceFocus, factionBgUrl, factionEmblemUrl, heroImageUrl, heroKoPose } from './sprites';
import { CortegeSwitch, CortegeRule } from './Cortege';
import { hasCortege, cortegeFigure } from './cortegeHero';
import { SongCounter, CadenceCounter, CrateCounter, BatteryCounter, QuipuCounter, MinionCounter, KosmoCounter, ShadoCounter, BirdCounter, InsectiCounter, TeamGauge, StatusText } from './Hud';
import StatIcon from './StatIcon';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { HEROS_LORE } from '../data/herosLore';
import './teams.css';
import './mobile.css';
import { useIsMobile, useIsPhone } from '../ui/useMobile';
import StateIcon from './StateIcon';
import GameIcon, { CaseIcon, LockIcon } from './GameIcon';
import { awakenOptions, nextTier as nextXpTier, unlockHint, tiersOf, MASTERY_TIER } from '../engine/ranks';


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
/** Invocation de Félix : ces caractéristiques s'affichent même à 0 (0 en défense, 0 en mouvement : ça compte). */
const MINION_STATS = ['ATT', 'DEF', 'MOUV', 'CAC'];

function SheetStage({ hero: owner, kind = null, onKind, children = null }) {
  // Félix : la bascule au-dessus de lui pose une de ses invocations sur le socle.
  const hero = cortegeFigure(owner, kind);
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
      {!hero.alive && <KoBlood />}
      {!hero.alive && <span className="sheet-ko"><GameIcon name="ui/ko" size={44} fallback="☠" /><b>K.O.</b><small>Hors combat</small></span>}
      {owner.alive !== false && hasCortege(owner) && <CortegeSwitch hero={owner} kind={kind} onPick={onKind} />}
      {children}
    </section>
  );
}

/** Taches de sang de la fiche K.O., autour du héros : chacune éclate (corps, éclats en étoile, gouttelettes), puis
 *  une coulure descend. Formes tirées d'un hasard à graine fixe, calculées une fois : le rendu ne change jamais.
 *  [x %, y %, taille px, délai ms, longueur de coulure (0 à 1)]. */
const BLOOD = [[30, 34, 150, 300, .8], [72, 26, 110, 480, .55], [62, 70, 170, 640, 1], [20, 72, 90, 800, .4], [84, 62, 80, 930, .35]];
function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
const SPLATS = BLOOD.map(([x, y, size, delay, drip], i) => {
  const rnd = seeded(97 + i * 131);
  const spikes = Array.from({ length: 5 + Math.floor(rnd() * 3) }, () => {
    const a = rnd() * Math.PI * 2, len = 30 + rnd() * 40, w = 2.2 + rnd() * 3.2;
    return { a: (a * 180) / Math.PI, len, w };
  });
  const drops = Array.from({ length: 14 }, () => {
    const a = rnd() * Math.PI * 2, d = 50 + rnd() * 50;
    return { cx: 100 + Math.cos(a) * d, cy: 90 + Math.sin(a) * d * .8, r: 1 + rnd() * 3.5 };
  });
  return { x, y, size, delay, drip, spikes, drops, lobes: Array.from({ length: 5 }, () => ({ a: rnd() * 360, d: 14 + rnd() * 12, r: 20 + rnd() * 12 })) };
});
function KoBlood() {
  return (
    <div className="ko-blood" aria-hidden="true">
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="kb-rough" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="12" />
          </filter>
          <radialGradient id="kb-fill" cx="45%" cy="38%" r="70%">
            <stop offset="0" stopColor="#8a1d17" /><stop offset=".65" stopColor="#64110d" /><stop offset="1" stopColor="#3a0705" />
          </radialGradient>
        </defs>
      </svg>
      {SPLATS.map((s, i) => (
        <span key={i} className="kb" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, '--d': `${s.delay}ms` }}>
          <svg viewBox="0 0 200 260">
            <g className="kb-body" filter="url(#kb-rough)" fill="url(#kb-fill)">
              <circle cx="100" cy="90" r="40" />
              {s.lobes.map((l, k) => <circle key={k} r={l.r} cx={100 + Math.cos((l.a * Math.PI) / 180) * l.d} cy={90 + Math.sin((l.a * Math.PI) / 180) * l.d} />)}
              {s.spikes.map((p, k) => <ellipse key={k} cx="100" cy={90 - p.len / 2 - 20} rx={p.w} ry={p.len / 2 + 12} transform={`rotate(${p.a} 100 90)`} />)}
              {s.drops.map((d, k) => <circle key={k} cx={d.cx} cy={d.cy} r={d.r} />)}
              {s.drip > 0 && (
                <g className="kb-drip" style={{ '--len': s.drip }}>
                  <path d={`M92 110 Q94 ${110 + 120 * s.drip} 97 ${120 + 120 * s.drip} L103 ${120 + 120 * s.drip} Q106 ${110 + 120 * s.drip} 108 110 Z`} />
                  <circle cx="100" cy={124 + 120 * s.drip} r="7" />
                </g>
              )}
            </g>
            <ellipse className="kb-shine" cx="86" cy="74" rx="14" ry="7" transform="rotate(-30 86 74)" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Au-delà de ce nombre d'états, les cartes d'équipe en montrent un de moins et regroupent le reste dans un médaillon « +N ». */
const RAIL_MAX = 3;

/** Une ligne de l'infobulle des états : l'hexagone, le nom, puis l'effet et la durée. */
function StatusLine({ st }) {
  return (
    <li className={`hs-line hs-${st.tone}`} style={st.ring ? { '--ring': st.ring } : undefined}>
      <StateIcon name={st.iconKey} ring={st.ring} size={24} fallback={st.icon} />
      <span><b>{st.label}</b>{st.detail && <em><StatusText text={st.detail} /></em>}</span>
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
            <i>{s.iconKey ? <StateIcon name={s.iconKey} ring={s.ring} size={20} fallback={s.icon} /> : s.icon}</i><b>{s.label}</b>{s.detail && <em><StatusText text={s.detail} /></em>}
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
          {s.count ? <small className="st-stack">×{s.count}</small> : null}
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
function xpProgress(xp, hero = null) {
  const next = nextXpTier(xp, hero);
  if (!next) return 1;
  const prev = [0, ...tiersOf(hero)].filter((t) => t < next).pop() ?? 0;
  return Math.max(0, Math.min(1, (xp - prev) / (next - prev)));
}
const xpTitle = (h) => {
  const next = nextXpTier(h.xp, h);
  return next ? `Expérience : ${h.xp} XP, prochain palier (point d'éveil) à ${next} XP` : `Expérience : ${h.xp} XP, Maîtrise atteinte`;
};

/** Un éveil jumelé attend-il ce héros (Elyth : rang II de jour et de nuit, éveillés ensemble) ? */
const twinAwaken = (hero) => awakenOptions(hero).some((o) => skillDef(hero, o.index)?.twin);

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
        {!hero.greyCat && <VitalBars hero={hero} />}
        <span className="hc-res">
          {hero.stats.ARM > 0 && !hero.greyCat && <span className="hc-arm" title="Armure"><StatIcon stat="armure" size={16} />{hero.arm}</span>}
          <span className="hc-xp" title={xpTitle(hero)}><StatIcon stat="xp" size={17} />{hero.xp}{nextXpTier(hero.xp, hero) ? <small>/{nextXpTier(hero.xp, hero)}</small> : null}</span>
        </span>
        <span className="hc-bar xp" title={xpTitle(hero)}><i style={{ width: `${xpProgress(hero.xp, hero) * 100}%` }} /></span>
        <StatusChips hero={hero} />
      </span>
      {/* Appel à l'action sur toute la largeur de la carte, sous le portrait et les jauges. */}
      {awakenXp && <span className="hc-cta">{twinAwaken(hero) ? '✦ Éveil jumelé' : '✦ Éveiller une compétence'}</span>}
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
/** Un état dans la bulle ouverte au survol, comme dans la fiche : icône et nom, sans détail (le joueur les connaît). */
function StatePopRow({ st, title }) {
  return (
    <span className={`hm-st-row st-${st.tone}`} style={st.color ? { '--tone': st.color } : undefined}>
      <StateIcon name={st.iconKey} ring={st.ring} size={26} fallback={st.icon} />
      <b>{title}{st.count ? <i className="sr-stack"> ×{st.count}</i> : null}</b>
    </span>
  );
}

/** Nombre d'icônes d'états empilées sur le bord d'une carte ; au-delà, la dernière place va à la pastille « tous ». */
const RAIL_SLOTS = 2;

function StateRail({ hero }) {
  // Les états sur le bord extérieur de la carte (côté plateau), empilés verticalement et centrés en hauteur.
  // Chaque icône ouvre sa description au survol ; s'il y en a trop, la pastille générique les montre tous.
  const list = heroStatuses(hero);
  if (!list.length) return null;
  const bad = (s) => s.tone === 'debuff' || s.tone === 'cond';
  const rank = (s) => (s.tone === 'buff' ? 0 : bad(s) ? 2 : 1);
  const rows = stateRows([...list].sort((a, b) => rank(a) - rank(b)));
  const over = rows.length > RAIL_SLOTS;
  const shown = over ? [] : rows; // trop d'états : seule la pastille « tous » reste, centrée sur la carte
  const tone = list.some(bad) ? (list.some((s) => s.tone === 'buff') ? 'mixed' : 'debuff') : list.some((s) => s.tone === 'buff') ? 'buff' : 'neutral';
  return (
    <ul className="hm-rail" aria-label={`États : ${list.map((s) => s.label).join(', ')}`}>
      {shown.map(({ st, title }) => (
        <li key={st.key} className={`hm-ri sb-${st.tone}`} tabIndex={0} aria-label={st.label}
          style={{ ...(st.color && { '--tone': st.color }), ...(st.ring && { '--ring': st.ring }) }}>
          <StateIcon name={st.iconKey} ring={st.ring} size={24}
            fallback={st.stat && MOD_STAT[st.stat] ? <><StatIcon stat={MOD_STAT[st.stat]} size={14} />{st.icon}</> : st.icon} />
          {st.turns > 1 ? <em className="hm-ri-turns">{st.turns}</em> : null}
          {st.count ? <em className="st-stack">×{st.count}</em> : null}
          <span className="hm-st-pop" role="tooltip"><StatePopRow st={st} title={title} /></span>
        </li>
      ))}
      {over && (
        <li className={`hm-ri hm-ri-all tone-${tone}`} tabIndex={0} aria-label={`Tous les états (${rows.length})`}>
          <svg className="hm-tab-ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2 21 7v10l-9 5-9-5V7z" />
            <path className="spark" d="M12 6.5l1.6 3.9 3.9 1.6-3.9 1.6L12 17.5l-1.6-3.9-3.9-1.6 3.9-1.6z" />
          </svg>
          <b className="hm-tab-n">{rows.length}</b>
          <span className="hm-st-pop all" role="tooltip">
            <span className="hm-tab-title">États de {hero.nom}</span>
            {rows.map(({ st, title }) => <StatePopRow key={st.key} st={st} title={title} />)}
          </span>
        </li>
      )}
    </ul>
  );
}

/**
 * Carte d'équipe en médaillon (variante A) : le portrait rond cerné de l'anneau PV + armure, le nom, les chiffres,
 * l'XP et les états. Un clic sélectionne le héros (comme dans la frise) ; la fiche s'ouvre par le petit bouton
 * qui apparaît au survol, par un clic droit, ou par l'appel « Éveiller ».
 */
export function HeroMedal({ hero, active, hovered, side, onOpen, onPick }) {
  const awakenXp = awakenOptions(hero).length > 0;
  const next = nextXpTier(hero.xp, hero);
  const cls = [
    'hero-medal', `team-${hero.team}`, side, hero.greyCat && 'grey-cat',
    active && 'active', hovered && 'hovered', hero.activated && !active && 'done', !hero.alive && 'dead', awakenXp && 'can-awaken',
  ].filter(Boolean).join(' ');
  return (
    <div className={cls} data-hero={hero.id} style={bgStyle(hero)}>
      <span className="hm-row">
      {/* Clic sur la carte : sélectionne le héros. Clic sur son médaillon : ouvre sa fiche (au survol, le visage
          s'efface en fondu derrière l'icône de la fiche). */}
      <div role="button" tabIndex={0} className="hm-main" onClick={() => (onPick ? onPick(hero) : onOpen(hero.id))}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); (onPick ? onPick(hero) : onOpen(hero.id)); } }}
        onContextMenu={(e) => { e.preventDefault(); onOpen(hero.id); }}
        title={hero.greyCat ? 'Chat gris : un Shado qui ne s\'est pas encore montré' : `${hero.nom} — ${hero.pv}/${hero.stats.PV} PV${hero.stats.ARM > 0 ? `, ${hero.arm}/${hero.stats.ARM} armure` : ''}`}>
        <button type="button" className="hm-medal" aria-label={`Fiche de ${hero.nom}`} title={`Fiche de ${hero.nom}`}
          onClick={(e) => { e.stopPropagation(); onOpen(hero.id); }}>
          {!hero.greyCat && <VitalRing hero={hero} />}
          {/* Le visage cadré exactement comme les portraits de la frise. */}
          <span className="hm-face portrait-face">
            {heroImageUrl(hero) ? <img {...faceFocus(hero, '', true)} src={heroImageUrl(hero)} alt="" draggable={false} /> : <span className="hc-emoji">{roleIcon(hero.role)}</span>}
          </span>
          {/* Shado encore gris pour l'adversaire : un petit œil barré sur le médaillon (son propre camp). */}
          {hero.faction === 'shado' && hero.grey && hero.alive && !hero.greyCat && (
            <span className="hm-veil" title="Encore gris : l'adversaire ne sait pas qui il est">
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" fill="currentColor" /><path d="M4 20 20 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </span>
          )}
          {/* Hors combat : une tête de mort et « K.O. » en blanc, centrés sur le visage. */}
          {!hero.alive && <span className="hm-ko"><GameIcon name="ui/ko" size={22} fallback="☠" /><b>K.O.</b></span>}
          {/* Compétence à éveiller : une pastille violette sur le médaillon (un clic ouvre la fiche pour l'éveiller). */}
          <span className="hm-open" aria-hidden="true"><GameIcon name="ui/stats" size={26} fallback="i" /><small>Fiche</small></span>
        </button>
        <span className="hm-body">
          <span className="hm-name">{hero.nom}</span>
          <span className="hm-nums">
            {/* Chaque valeur avec son icône et son maximum, aux couleurs de l'anneau (vie verte, armure bleue). */}
            {/* Chat gris (Shado adverse) : ni PV ni armure, ils diraient qui il est. */}
            {hero.greyCat ? <b className="pv" title="Points de vie inconnus"><StatIcon stat="pv" size={13} />?</b>
              : <b className="pv" title="Points de vie"><StatIcon stat="pv" size={13} />{Math.max(0, hero.pv)}<small>/{hero.stats.PV}</small></b>}
            {hero.stats.ARM > 0 && !hero.greyCat && <b className="arm" title="Armure"><StatIcon stat="armure" size={13} />{hero.arm}<small>/{hero.stats.ARM}</small></b>}
            <b className="xp" title={xpTitle(hero)}><StatIcon stat="xp" size={13} />{hero.xp}{next ? <small>/{next}</small> : null}</b>
            {/* L'XP permet d'éveiller une compétence : un vrai bouton, à côté de l'XP, qui ouvre la fiche pour choisir. */}
            {awakenXp && (
              <button type="button" className="hm-awaken-btn" onClick={(e) => { e.stopPropagation(); onOpen(hero.id); }}
                title={twinAwaken(hero) ? 'Éveil jumelé : deux compétences pour un point' : 'Éveiller une compétence'}>{twinAwaken(hero) ? '✦ Éveil jumelé' : '✦ Éveiller'}</button>
            )}
          </span>
        </span>
      </div>
      </span>
      <StateRail hero={hero} />
    </div>
  );
}

/**
 * Colonne d'équipe : un seul bloc par faction, centré verticalement — emblème de la faction en haut au milieu,
 * joueur, PE et orbes, puis les cartes des héros. `children` se range en bas de colonne (le journal, côté droit).
 */

export function TeamPanel({ game, team, side, hoveredId, onOpen, onOrbs, onPick, onAura, onCrate, minionId, onMinion, children }) {
  const heroes = teamHeroes(game, team);
  const mobile = useIsPhone();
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
        <SongCounter game={game} team={team} />
        <CadenceCounter game={game} team={team} onAura={onAura} />
        <CrateCounter game={game} team={team} onCrate={onCrate} />
        <BatteryCounter game={game} team={team} />
        <QuipuCounter game={game} team={team} />
        <MinionCounter game={game} team={team} picked={minionId} onMinion={onMinion} />
        <KosmoCounter game={game} team={team} onStar={onCrate} />
        <ShadoCounter game={game} team={team} />
        <BirdCounter game={game} team={team} />
        <InsectiCounter game={game} team={team} />
      </div>
      {children}
    </div>
  );
}


/** États d'un héros prêts à l'affichage : l'état, son titre court et sa sous-ligne (effet, durée ou source). */
function stateRows(list) {
  return list.map((st) => {
    const isMod = st.tone === 'buff' || st.tone === 'debuff';
    const title = st.name ?? (isMod ? st.short : st.label);
    const sub = st.tone === 'cond'
      ? [st.short, st.turns ? `${st.turns} tour${st.turns > 1 ? 's' : ''}` : 'jusqu\'à suppression'].join(' · ')
      : st.sub ?? (isMod ? [st.src, UNTIL_SHORT[st.until]].filter(Boolean).join(' · ') : st.short !== title ? st.short : st.detail);
    return { st, title, sub };
  });
}

/** États au-dessus du personnage : icône, effet court dessous, détail au survol (ou au focus clavier). */
function StateBadges({ hero }) {
  const list = heroStatuses(hero);
  if (!list.length) return <p className="sheet-badges-none">Aucun état : ni bonus, ni malus.</p>;
  // Une pastille par état : icône à la couleur du type, nom, durée ; détail au survol.
  const rows = stateRows(list);
  return (
    <ul className="state-rows" aria-label="États actifs">
      {rows.map(({ st, title, sub }) => (
        <li key={st.key} className={`sr sb-${st.tone}`} tabIndex={0}
          style={{ ...(st.color && { '--tone': st.color }), ...(st.ring && { '--ring': st.ring }) }}>
          <span className="sr-ico">
            <StateIcon name={st.iconKey} ring={st.ring} size={28}
              fallback={st.stat && MOD_STAT[st.stat] ? <><StatIcon stat={MOD_STAT[st.stat]} size={16} />{st.icon}</> : st.icon} />
          </span>
          <b className="sr-name">{title}{st.count ? <i className="sr-stack"> ×{st.count}</i> : null}</b>
          {st.turns > 1 ? <em className="sr-turns">{st.turns}</em> : null}
          {/* Détail au survol (ou au focus clavier) : effet, durée, source, règle complète. */}
          <span className="sr-tip" role="tooltip">
            <b>{st.label}</b>
            {sub && <span className="sr-sub"><StatusText text={sub} /></span>}
            {st.detail && st.detail !== sub && <span><StatusText text={st.detail} /></span>}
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

/** Taille d'un héros (`taille` sur sa carte) : nom affiché, infobulle, ligne d'explication. */
const SIZE_INFO = {
  petit: ['Petite', 'Petite taille : aucun effet pour l\'instant', 'sans effet'],
  normal: ['Moyenne', 'Taille moyenne : aucun effet', 'sans effet'],
  imposant: ['Imposante', 'Taille imposante : il bloque les lignes de vue, comme un pilier', 'bloque la vue'],
};

/**
 * Chemin d'expérience, en tête de l'arbre des talents : la jauge violette avance de 0 à 10 XP et passe par les
 * paliers qui donnent un point d'éveil (3 : rang II, 6 : rang III, 10 : Maîtrise), en losanges comme les talents.
 */
function XpPath({ xp, next, tiers }) {
  const pct = (v) => `${Math.min(100, (v / MASTERY_TIER) * 100)}%`;
  const label = ['II', 'III', '★'], hint = ['Rang II', 'Rang III', 'Maîtrise'];
  return (
    <div className="xp-path" title={next ? `Expérience : ${xp} XP, prochain palier (point d'éveil) à ${next} XP` : `Expérience : ${xp} XP, Maîtrise atteinte`}>
      <span className="xp-gem"><StatIcon stat="xp" size={22} /></span>
      <div className="xp-rail">
        <span className="xp-track"><i style={{ width: pct(xp) }} /></span>
        {tiers.map((t, i) => (
          <span key={t} className={`xp-tier ${xp >= t ? 'got' : ''} ${t === next ? 'next' : ''}`} style={{ left: pct(t) }}>
            <i><b>{label[i]}</b></i><small>{t} XP · {hint[i]}</small>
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
export function HeroSheet({ hero, onClose, preview = false, onAwaken = null, nav = null }) {
  const mobile = useIsMobile();
  // Vue mobile : caractéristiques et arbre des talents en blocs repliables, fermés à l'ouverture (la fiche tient sans
  // défiler). L'arbre s'ouvre d'office quand un éveil attend le joueur.
  const canAwaken = !preview && hero?.awaken?.length > 0 && awakenOptions(hero).length > 0;
  const [open, setOpen] = useState({ stats: false, tree: canAwaken });
  // Héros à deux faces (Elyth) : la bascule au-dessus de lui montre l'autre face (illustration et arbre), sans rien
  // changer à la partie. Elle revient à sa face en cours quand on change de héros.
  const heroKey = hero?.id ?? hero?.nom;
  const [faceOf, setFaceOf] = useState(null);
  // Félix : l'invocation choisie par la bascule au-dessus de lui ; ses caractéristiques remplacent les siennes.
  const [kindOf, setKindOf] = useState(null);
  const kind = kindOf?.key === heroKey ? kindOf.kind : null;
  const statHero = cortegeFigure(hero, kind);
  const twoFaced = isTwoFaced(hero);
  const face = twoFaced ? (faceOf?.key === heroKey ? faceOf.face : hero.face ?? 'jour') : null;
  const fold = (key, label) => mobile && (
    <button type="button" className={`m-fold m-fold-${key} ${open[key] ? 'open' : ''}`} aria-expanded={open[key]}
      onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}>
      <span>{label}</span><i aria-hidden="true">›</i>
    </button>
  );
  const shows = (key) => !mobile || open[key];
  // Vue mobile : le bloc ouvert prend toute la page (retour en haut), au lieu de se déplier sous le héros.
  const page = (key, label, node) => (mobile ? <MobilePage title={label} onClose={() => setOpen((o) => ({ ...o, [key]: false }))}>{node}</MobilePage> : node);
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
  const nextTier = nextXpTier(hero.xp, hero);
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
                    {/* À droite du nom, sur la même ligne : le rôle en tête, puis la faction (pas le camp : c'est la présentation du héros). */}
                    <span className="sp-meta">
                      <span className="sp-meta-role">{hero.role}</span>
                      <span className="sheet-sub">
                        {FACTIONS_INFO[hero.faction]?.nom ?? hero.faction}
                      </span>
                    </span>
                  </span>
                </span>
              </div>
            </div>
            {/* Une phrase qui présente le héros, sous son nom : hors partie seulement (en jeu, les états actifs prennent la place). */}
            {preview && HEROS_LORE[hero.nom] && <p className="sheet-lore">{HEROS_LORE[hero.nom]}</p>}
          </header>

          {fold('stats', 'Caractéristiques')}
          {shows('stats') && page('stats', 'Caractéristiques', <section className="sheet-left">
            {!mobile && <h3 className="sheet-col-title">Caractéristiques</h3>}
            <div className="sheet-vitals">
              <VitalBars hero={statHero} className="sheet-vbars" />
            </div>
            <ul className="sheet-stats">
              {/* Une caractéristique à 0 de base n'est pas affichée, sauf si un bonus la relève. Tombée à 0 par un état
                (immobilisation…), elle reste affichée. */}
              {STATS.filter(([k]) => baseStat(statHero, k) > 0 || effStat(statHero, k) > 0 || (statHero.minion && MINION_STATS.includes(k))).map(([k, label, hint, dice, color]) => {
                const v = effStat(statHero, k), base = baseStat(statHero, k);
                const unit = dice ? `dé${v > 1 ? 's' : ''}` : `case${v > 1 ? 's' : ''}`;
                return (
                  <li key={k} className={`sheet-stat ${v > base ? 'bonus' : v < base ? 'malus' : ''} ${statHero.minion && v === 0 ? 'zero' : ''}`} style={{ '--c': color }} title={`${label} : ${hint}`}>
                    <span className="ss-medal"><StatIcon stat={k} size={26} /></span>
                    <span className="ss-label"><b>{label}</b><small>{hint}</small></span>
                    <span className="ss-val" title={`${v} ${unit}`}>
                      {v !== base && <small title="Valeur de base">{base}</small>}{v}
                      {dice ? <GameIcon name="ui/des" size={20} fallback="🎲" /> : <CaseIcon size={20} />}
                    </span>
                  </li>
                );
            })}
              {/* Taille : petite, moyenne ou imposante. Seule l'imposante a un effet pour l'instant (elle bloque la vue). */}
              {!statHero.minion && (
                <li className={`sheet-stat sheet-size size-${statHero.taille ?? 'normal'}`} style={{ '--c': '#b9a98a' }} title={SIZE_INFO[statHero.taille]?.[1] ?? SIZE_INFO.normal[1]}>
                  <span className="ss-medal"><GameIcon name="states/imposant" size={26} fallback="▮" /></span>
                  <span className="ss-label"><b>Taille</b><small>{SIZE_INFO[statHero.taille]?.[2] ?? SIZE_INFO.normal[2]}</small></span>
                  <span className="ss-val ss-text">{SIZE_INFO[statHero.taille]?.[0] ?? SIZE_INFO.normal[0]}</span>
                </li>
              )}
            </ul>
            <p className="ss-legend">
              <span><GameIcon name="ui/des" size={14} fallback="🎲" /> dés lancés</span>
              <span><CaseIcon size={14} /> distance en cases</span>
            </p>
            <CortegeRule kind={kind} />
          </section>)}
        </div>

        <SheetStage hero={twoFaced ? { ...hero, face } : hero} key={`${heroKey}-${face ?? ''}`} kind={kind} onKind={(k) => setKindOf({ key: heroKey, kind: k })}>
          {twoFaced && hero.alive !== false && <FaceSwitch hero={hero} face={face} onPick={(f) => setFaceOf({ key: heroKey, face: f })} className="over-hero" />}
        </SheetStage>

        {fold('tree', 'Arbre des talents')}
        {shows('tree') && page('tree', 'Arbre des talents', <section className="sheet-right">
          {/* Seulement si un point peut vraiment éveiller une compétence verrouillée. */}
          {canAwaken && (
            <div className="awaken-banner">
              <b>Éveil disponible</b>
              <span>{hero.awaken.length} point{hero.awaken.length > 1 ? 's' : ''} : rang {Math.max(...hero.awaken) === 3 ? 'II ou III' : 'II'} — choisissez une compétence verrouillée.</span>
            </div>
          )}
          {!mobile && <h3 className="sheet-tree-title">Arbre des talents</h3>}
          {!preview && <XpPath xp={hero.xp} next={nextTier} tiers={tiersOf(hero)} />}
          <TalentTree hero={hero} key={`${heroKey}-${face ?? ''}`} face={face} className="sheet-tree"
            isPassive={(c, i) => isPassive({ def: skillDef(hero, i) })}
            isOpen={(i) => !hero.unlocked || hero.unlocked.includes(i)}
            openTag={preview ? 'Dès le début' : 'Débloquée'} lockTag={preview ? 'À éveiller' : 'Verrouillée'}
            costLabel={(c, i) => { const d = skillDef(hero, i); return d?.activePassive ? (d.repeat ? 'Gratuit' : 'Gratuit · 1/tour') : null; }}
            canAwaken={(i) => awakenOptions(hero).some((o) => o.index === i)}
            onAwaken={!preview && onAwaken ? onAwaken : null}
            extra={(n, awaken) => {
              const byXp = !n.open && hero.awaken?.some((max) => max >= n.rank);
              return (
                <>
                  {n.passive && <p className="tt-note">{n.def?.manual ? 'Non automatisé : à appliquer à la main.' : 'Se déclenche seul.'}</p>}
                  {!n.open && (
                    <div className="sr-unlock">
                      {awaken && (
                        <button type="button" className={`btn primary awaken-btn ${awaken.armed ? 'armed' : ''}`} onClick={awaken.click}>
                          {awaken.armed ? 'Confirmer l\'éveil' : 'Éveiller (point d\'éveil)'}
                        </button>
                      )}
                      {!byXp || preview || !onAwaken ? (
                        <small className="sr-locked">
                          <LockIcon size={13} />
                          <span><b>Verrouillée</b> jusqu'au {unlockHint(n.rank, hero)}</span>
                        </small>
                      ) : null}
                    </div>
                  )}
                </>
              );
            }} />
        </section>)}
      </div>
    </div>
  );
}
