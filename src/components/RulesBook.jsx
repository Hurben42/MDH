/**
 * Livre des règles : même mise en page que le journal de la partie (cadre de bois, onglets, parchemin).
 * - En partie : fenêtre (`RulesModal`), ouverte depuis le menu ou la touche L.
 * - Depuis l'accueil : page plein écran (`RulesPage`), même contenu.
 * Recherche par mots-clés (accents et majuscules ignorés) sur les titres, les mots-clés et le texte ; les mots
 * trouvés sont surlignés. Chaque section porte son numéro (2.3) et ses mots-clés, cliquables.
 * Liens soulignés (comme le journal) : héros et compétences (survol : la carte ; clic : la fiche en surimpression),
 * sections (clic : on y va).
 */

import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, RAW_HEROES, SUGGESTED, fold, resolveLink, searchRules, splitLinks } from '../ui/rulesBook';
import { CONDITION_STYLE, POLARITY_COLOR, roleIcon, roleIconName } from '../ui/constants';
import { CATEGORY_STYLE, skillCategory } from '../ui/heroUi';
import { makeHero, skillDef } from '../engine/game';
import { ARENAS } from '../engine/maps';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { FACTIONS_LORE } from '../data/factionsLore';
import { HEROS_LORE } from '../data/herosLore';
import { arenaInfo } from '../ui/arenaInfo';
import { factionEmblemUrl, factionBgUrl, statIconUrl, actionIconUrl, heroImageUrl, skillIconUrl, iconUrl, skillFrameUrls, poseUrl } from './sprites';
import { HeroCard, HeroSheet } from './TeamPanel';
import { LinkTip, SkillCard } from './Journal';
import SkillIcon from './SkillIcon';
import TalentTree from './TalentTree';
import GameIcon from './GameIcon';
import StateIcon from './StateIcon';
import RulesFigure from './RulesFigures';
import './journal.css';
import PageHero from './PageHero';
import './rules.css';
import { useIsMobile } from '../ui/useMobile';
import { MobilePage } from './MobilePage';
import './mobile.css';

// Bannière du Livre des règles (docs/prompts-accueil.md), en fond du bandeau de la page si elle existe.
const RULES_BANNER = Object.values(import.meta.glob('../assets/ui/accueil-regles.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))[0];

/** Actions du livre pour les liens : ouvrir une fiche, aller à une section. */
const BookCtx = createContext({ open: () => {}, go: () => {} });
const heroCache = new Map();
/** Héros jouable (fiche, cartes) à partir de ses données brutes. */
const heroOf = (raw) => { if (!heroCache.has(raw.nom)) heroCache.set(raw.nom, makeHero(raw, 'A')); return heroCache.get(raw.nom); };

const SHOTS = Object.fromEntries(Object.entries(import.meta.glob('../assets/rules/*.webp', { eager: true, query: '?url', import: 'default' }))
  .map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]));

/** Surligne les mots recherchés dans un texte (sans tenir compte des accents). */
function Marked({ text, words }) {
  const t = String(text);
  if (!words.length) return t;
  const f = fold(t);
  const hits = [];
  for (const w of words) {
    for (let i = f.indexOf(w); i >= 0; i = f.indexOf(w, i + w.length)) hits.push([i, i + w.length]);
  }
  if (!hits.length) return t;
  hits.sort((a, b) => a[0] - b[0]);
  const out = []; let at = 0;
  hits.forEach(([a, b], k) => {
    if (a < at) return;
    if (a > at) out.push(t.slice(at, a));
    out.push(<mark key={k}>{t.slice(a, b)}</mark>);
    at = b;
  });
  out.push(t.slice(at));
  return out;
}

/** Lien souligné : héros, compétence ou section. */
function Link({ target, text, words }) {
  const { open, go } = useContext(BookCtx);
  const [tip, setTip] = useState(null);
  const to = resolveLink(target);
  if (!to) return <Marked text={text} words={words} />;
  const show = (e) => to.kind !== 'section' && setTip(e.currentTarget.getBoundingClientRect());
  const hero = to.raw && heroOf(to.raw);
  return (
    <>
      <span className={`jl-link rb-link ${to.kind === 'section' ? 'section' : to.kind === 'hero' ? 'hero team-A' : 'skill'}`} tabIndex={0} role="link"
        onMouseEnter={show} onFocus={show} onMouseLeave={() => setTip(null)} onBlur={() => setTip(null)}
        onClick={() => { setTip(null); if (to.kind === 'section') go(to.chapter.id, to.id); else open(to); }}
        onKeyDown={(e) => { if (e.key === 'Enter') { setTip(null); if (to.kind === 'section') go(to.chapter.id, to.id); else open(to); } }}>
        {to.kind === 'section' && <span aria-hidden="true">§ </span>}<Marked text={text} words={words} />
      </span>
      {tip && (
        <LinkTip rect={tip}>
          {to.kind === 'hero' ? <HeroCard hero={hero} side="left" onOpen={() => {}} /> : <SkillCard hero={hero} index={to.index} />}
        </LinkTip>
      )}
    </>
  );
}

/** Texte avec **gras** et [[liens]], surligné. */
function Rich({ text, words }) {
  return String(text).split(/\*\*(.+?)\*\*/g).map((part, i) => {
    const inner = splitLinks(part).map((p, j) => (typeof p === 'string'
      ? <Marked key={j} text={p} words={words} />
      : <Link key={j} target={p.link} text={p.text} words={words} />));
    return i % 2 ? <b key={i}>{inner}</b> : <span key={i}>{inner}</span>;
  });
}

/** Fiche de faction : accroche, style, forces et faiblesses, héros, compétences signatures, arène. */
/** Caractéristiques montrées sur la carte d'un héros : [clé des données, icône]. */
const HERO_STATS = [['PV', 'pv'], ['ARMURE', 'armure'], ['ATT', 'att'], ['TIR', 'tir'], ['DEF', 'def'], ['MOUV', 'mouv'], ['SORT', 'sort']];

function FactionBlock({ id, words }) {
  const { open } = useContext(BookCtx);
  const info = FACTIONS_INFO[id], lore = FACTIONS_LORE[id] ?? {};
  const heroes = RAW_HEROES.filter((h) => h.faction === id).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  const arena = ARENAS.find((a) => a.faction && fold(a.faction) === fold(info.nom));
  return (
    <div className="rb-faction" style={{ '--fc': info.color }}>
      <header>
        {factionEmblemUrl(id) && <img src={factionEmblemUrl(id)} alt="" />}
        <div>
          <p className="rb-tagline"><Rich text={lore.tagline ?? ''} words={words} /></p>
          <p><Rich text={info.orientation} words={words} /></p>
        </div>
      </header>
      {(lore.strengths || lore.weaknesses) && (
        <div className="rb-sw">
          <ul className="plus">{(lore.strengths ?? []).map((s) => <li key={s}><Rich text={s} words={words} /></li>)}</ul>
          <ul className="minus">{(lore.weaknesses ?? []).map((s) => <li key={s}><Rich text={s} words={words} /></li>)}</ul>
        </div>
      )}
      <h5>Les héros <small>cliquez pour la fiche complète</small></h5>
      <div className="rb-heroes">
        {heroes.map((raw) => (
          <button key={raw.nom} type="button" className="rb-hero" onClick={() => open({ kind: 'hero', raw })}
            style={factionBgUrl({ faction: raw.faction }) ? { '--card-bg': `url("${factionBgUrl({ faction: raw.faction })}")` } : undefined}>
            <span className="rb-hero-img">{heroImageUrl(heroOf(raw)) ? <img src={heroImageUrl(heroOf(raw))} alt="" loading="lazy" /> : roleIcon(raw.role)}</span>
            <span className="rb-hero-text">
              <b><Marked text={raw.nom} words={words} /></b>
              <small><GameIcon name={roleIconName(raw.role)} size={16} fallback="" /> {raw.role}</small>
              {/* Les caractéristiques clés, en un coup d'œil (la fiche complète au clic). */}
              <span className="rb-hero-stats">
                {HERO_STATS.filter(([k]) => raw.stats[k]).map(([k, icon]) => (
                  <span key={k} title={k}><img src={defIcon(icon)} alt="" />{raw.stats[k]}</span>
                ))}
              </span>
              <span className="rb-hero-lore"><Marked text={HEROS_LORE[raw.nom] ?? ''} words={words} /></span>
              <span className="rb-hero-more">Voir la fiche ›</span>
            </span>
          </button>
        ))}
      </div>
      {lore.skills?.length > 0 && (
        <>
          <h5>Compétences signatures</h5>
          <ul className="rb-sig">
            {lore.skills.map((s) => {
              const raw = heroes.find((h) => h.nom === s.hero);
              if (!raw?.competences[s.index]) return null;
              const hero = heroOf(raw), def = skillDef(hero, s.index);
              return (
                <li key={`${s.hero}-${s.index}`}>
                  <SkillIcon url={skillIconUrl(hero, s.index)} category={skillCategory(def)} size={34} title="" />
                  <span>
                    <Link target={`${raw.nom}:${raw.competences[s.index].nom}`} text={raw.competences[s.index].nom} words={words} />
                    {' '}<small>({raw.nom})</small> : <Marked text={s.text} words={words} />
                  </span>
                </li>
              );
            })}
          </ul>
        </>
      )}
      {arena && <p className="rb-faction-arena">Son arène : <Link target={`#arene-${arena.id}`} text={arena.nom} words={words} /></p>}
    </div>
  );
}

const ARENA_SHOTS = (id) => SHOTS[`arene-${id}`];

/** Fiche d'arène : visuel, présentation, règles propres. */
function ArenaBlock({ id, words, onZoom }) {
  const a = ARENAS.find((x) => x.id === id);
  const info = arenaInfo(a);
  const factionId = Object.keys(FACTIONS_INFO).find((k) => fold(FACTIONS_INFO[k].nom) === fold(a.faction ?? ''));
  const url = ARENA_SHOTS(id);
  const LINKS = { portals: '#portails', bases: '#banniere', orbs: '#orbes', low: '#vue-degagee' };
  return (
    <div className="rb-arena">
      {url && (
        <figure className="rb-shot">
          <button type="button" onClick={() => onZoom({ url, caption: a.nom })} title="Agrandir"><img src={url} alt={a.nom} loading="lazy" /></button>
          <figcaption>{a.nom}{a.faction ? ` · arène des ${a.faction}` : ''} · zones de départ en bleu et en rouge</figcaption>
        </figure>
      )}
      <p className="rb-tagline">
        {factionId && factionEmblemUrl(factionId) && <img className="rb-emblem" src={factionEmblemUrl(factionId)} alt="" />}
        <Rich text={info.place} words={words} />
      </p>
      <p className="rb-arena-meta">
        {factionId && <>Faction : <Link target={`#faction-${factionId}`} text={a.faction} words={words} /> · </>}
        Plateau de {info.size} cases
      </p>
      {info.rules.length > 0 ? (
        <dl className="rb-defs rb-arena-rules">
          {info.rules.map((r) => (
            <div key={r.key ?? r.title} className={`ar-${r.kind}`}>
              <dt>
                {r.iconKey && iconUrl(r.iconKey) ? <img className="rb-ar-ico" src={iconUrl(r.iconKey)} alt="" /> : <span className="rb-ar-glyph" aria-hidden="true">{r.glyph}</span>}
                {LINKS[r.key] ? <Link target={LINKS[r.key]} text={r.title} words={words} /> : <Rich text={r.title} words={words} />}
                {r.kind !== 'regle' && <small className="rb-ar-kind">{r.kind === 'bonus' ? 'Bonus' : 'Danger'}</small>}
              </dt>
              <dd>
                <Rich text={r.text} words={words} />
                {r.points && <ul>{r.points.map((pt) => <li key={pt}><Rich text={pt} words={words} /></li>)}</ul>}
              </dd>
            </div>
          ))}
        </dl>
      ) : <p><i>Pas de règle particulière : un plateau de combat classique.</i></p>}
      {info.seasons && (
        <>
        <h5>Les saisons <small>une par tour, dans cet ordre</small></h5>
        <dl className="rb-defs rb-arena-rules">
          {info.seasons.map((s) => <div key={s.id} className="ar-saison"><dt>{s.nom}</dt><dd>{s.effet}</dd></div>)}
        </dl>
        </>
      )}
    </div>
  );
}

/** Couleurs des catégories de compétences. */
function CategoryList() {
  return (
    <ul className="rb-cats">
      {Object.entries(CATEGORY_STYLE).map(([k, c]) => (
        <li key={k} style={{ '--cat': c.bg }}><span>{c.glyph}</span>{c.label}</li>
      ))}
    </ul>
  );
}

const STAT_ICON = { tir: () => actionIconUrl('ranged'), armure: () => statIconUrl('armure') };
/** Icône d'un terme du lexique : une statistique (« pv »), ou un chemin d'icône (« states/att-bonus »). */
const defIcon = (k) => (!k ? null : k.includes('/') ? iconUrl(k) : (STAT_ICON[k]?.() ?? statIconUrl(k)));

function Block({ b, words, onZoom }) {
  if (b.faction) return <FactionBlock id={b.faction} words={words} />;
  if (b.arena) return <ArenaBlock id={b.arena} words={words} onZoom={onZoom} />;
  if (b.cats) return <CategoryList />;
  if (b.h) {
    const emblem = b.faction && factionEmblemUrl(b.faction);
    return <h5 className="rb-sub">{emblem && <img src={emblem} alt="" />}<Rich text={b.h} words={words} /></h5>;
  }
  if (b.p) return <p><Rich text={b.p} words={words} /></p>;
  // Cartes de compétences, présentées comme dans le jeu : `action` (action de base : icône de la barre, coût, touche)
  // ou « Héros|Compétence » (la vraie carte du héros). Deux par ligne.
  if (b.cards) {
    return (
      <div className="rb-cards">
        {b.cards.map((c, i) => {
          if (typeof c === 'string') {
            const [nom, comp] = c.split('|');
            const raw = RAW_HEROES.find((h) => h.nom === nom), index = raw?.competences.findIndex((k) => k.nom === comp) ?? -1;
            return index < 0 ? null : <SkillCard key={c} hero={heroOf(raw)} index={index} />;
          }
          const style = CATEGORY_STYLE[c.cat];
          return (
            <div key={i} className="jl-card-skill" style={{ '--cat': style?.bg }}>
              <div className="jl-cs-head">
                <SkillIcon url={actionIconUrl(c.action)} category={c.cat} size={44} title="" />
                <div>
                  <b>{c.name}</b>
                  <small>
                    <span className="jl-cs-cat">{style?.label}</span>
                    <span className="jl-cs-cost">{c.cost}</span>
                    <span className="jl-cs-who rb-base">Action de base</span>
                  </small>
                </div>
              </div>
              <p><Rich text={c.text} words={words} /></p>
            </div>
          );
        })}
      </div>
    );
  }
  // L'arbre des talents d'un héros, le même composant qu'en jeu.
  if (b.tree) {
    const raw = RAW_HEROES.find((h) => h.nom === b.tree);
    return !raw ? null : (
      <figure className="rb-tree">
        <div><TalentTree hero={heroOf(raw)} /></div>
        {b.caption && <figcaption><Rich text={b.caption} words={words} /></figcaption>}
      </figure>
    );
  }
  // Poses d'un héros sur le plateau, légendées : { hero: « devian/virgil », poses: [['idle', 'Debout'], ['ko', 'K.O.']] }.
  if (b.poses) {
    const shown = b.poses.poses.map(([k, label]) => [poseUrl(`${b.poses.hero}-${k}`), label, k]).filter(([u]) => u);
    return !shown.length ? null : (
      <figure className="rb-frames rb-poses">
        <div style={{ gridTemplateColumns: `repeat(${shown.length}, minmax(0, 1fr))` }}>
          {shown.map(([u, label, k]) => <span key={k} className={`pose-${k}`}><img src={u} alt="" draggable={false} /><b>{label}</b></span>)}
        </div>
        {b.caption && <figcaption><Rich text={b.caption} words={words} /></figcaption>}
      </figure>
    );
  }
  // Les cinq images d'une animation de compétence, telles qu'elles se jouent sur le plateau.
  if (b.frames) {
    const urls = skillFrameUrls(b.frames);
    return !urls.length ? null : (
      <figure className="rb-frames">
        <div>{urls.map((u, i) => <span key={u}><img src={u} alt="" draggable={false} /><i>{i + 1}</i></span>)}</div>
        {b.caption && <figcaption><Rich text={b.caption} words={words} /></figcaption>}
      </figure>
    );
  }
  if (b.note) return <p className={`rb-note ${b.tone ?? 'tip'}`}><Rich text={b.note} words={words} /></p>;
  if (b.list) return <ul className="rb-list">{b.list.map((t, i) => <li key={i}><Rich text={t} words={words} /></li>)}</ul>;
  if (b.steps) return <ol className="rb-steps">{b.steps.map((t, i) => <li key={i}><Rich text={t} words={words} /></li>)}</ol>;
  if (b.defs) {
    return (
      <dl className="rb-defs">
        {b.defs.map(([term, def, icon]) => {
          // « Attaque|ATT » : le nom en toutes lettres, puis son abréviation en pastille. Avec une icône, la carte la
          // montre en grand à gauche, dans un médaillon, et le texte à droite.
          // (le dernier « | » hors d'un lien [[…|…]])
          const cut = /^(.*)\|([^\]|]*)$/.exec(term), name = cut ? cut[1] : term, tag = cut?.[2];
          const art = defIcon(icon);
          return (
            <div key={term} className={art ? 'has-ico' : ''}>
              {art && <span className="rb-def-ico" aria-hidden="true"><img src={art} alt="" /></span>}
              <dt><Rich text={name} words={words} />{tag && <span className="rb-def-tag">{tag}</span>}</dt>
              <dd><Rich text={def} words={words} /></dd>
            </div>
          );
        })}
      </dl>
    );
  }
  if (b.table) {
    return (
      <div className="rb-table-wrap">
        <table className="rb-table">
          <thead><tr>{b.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {b.table.rows.map((row, i) => (
              <tr key={i}>
                {row.map((c, j) => (
                  <td key={j}>
                    {j === 0 && b.table.emblems && (() => {
                      const id = String(c).match(/#faction-([^|]+)\|/)?.[1];
                      return id && factionEmblemUrl(id) ? <img className="rb-emblem small" src={factionEmblemUrl(id)} alt="" /> : null;
                    })()}
                    {j === 0 && b.table.states && CONDITION_STYLE[String(c).replace('É', 'E')] && (
                      <StateIcon name={CONDITION_STYLE[String(c).replace('É', 'E')].iconKey} ring={POLARITY_COLOR.malus} size={22} />
                    )}
                    <Rich text={c} words={words} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (b.img) {
    const url = SHOTS[b.img];
    if (!url) return null;
    return (
      <figure className="rb-shot">
        <button type="button" onClick={() => onZoom({ url, caption: b.caption })} title="Agrandir">
          <img src={url} alt={b.caption ?? ''} loading="lazy" />
          {b.marks?.map((m) => <span key={m.n} className="rb-mark" style={{ left: `${m.x}%`, top: `${m.y}%` }}>{m.n}</span>)}
        </button>
        {b.caption && <figcaption><Rich text={b.caption} words={words} /></figcaption>}
      </figure>
    );
  }
  if (b.fig) {
    return (
      <figure className="rb-fig">
        <RulesFigure name={b.fig} />
        {b.caption && <figcaption><Rich text={b.caption} words={words} /></figcaption>}
      </figure>
    );
  }
  return null;
}

function Section({ chapter, section, index, words, onKeyword, onZoom }) {
  const emblem = section.faction && factionEmblemUrl(section.faction);
  return (
    <article className="rb-section" id={`regle-${chapter.id}-${section.id}`}>
      <h4>
        <span className="rb-ref">{chapter.num}.{index + 1}</span>
        {emblem && <img className="rb-emblem" src={emblem} alt="" />}
        <Rich text={section.title} words={words} />
      </h4>
      {section.blocks.map((b, i) => <Block key={i} b={b} words={words} onZoom={onZoom} />)}
      {section.keywords?.length > 0 && (
        <p className="rb-keys">
          {section.keywords.slice(0, 10).map((k) => <button key={k} type="button" onClick={() => onKeyword(k)}>#{k}</button>)}
        </p>
      )}
    </article>
  );
}

/** Le livre : en-tête (titre, recherche, chapitres) et parchemin. `page` : version plein écran de l'accueil. */
/** Chapitre qui contient la section `sectionId` (lien direct, depuis le didacticiel). */
const chapterOf = (sectionId) => CHAPTERS.find((c) => c.sections.some((s) => s.id === sectionId));

function RulesBook({ onClose, page = false, section = null }) {
  const [query, setQuery] = useState('');
  const [chapterId, setChapterId] = useState(chapterOf(section)?.id ?? CHAPTERS[0].id);
  const [zoom, setZoom] = useState(null);
  // Vue mobile de la page : la liste des chapitres d'abord, le chapitre choisi s'ouvre en pleine page.
  const mobile = useIsMobile() && page;
  const [reading, setReading] = useState(!!section);
  const [overlay, setOverlay] = useState(null); // { kind: 'hero' | 'skill', raw, index? }
  const body = useRef(null);
  const grid = useRef(null); // page plein écran : le contenu, sous le bandeau illustré
  const input = useRef(null);
  const results = useMemo(() => searchRules(query), [query]);
  const words = useMemo(() => fold(query).split(/[\s,;.']+/).filter((w) => w.length > 1), [query]);
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  const searching = words.length > 0;
  // Nouvelle recherche : on repart du haut.
  useEffect(() => { body.current?.scrollTo(0, 0); }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if (overlay) {
        if (e.key === 'Escape' && overlay.kind === 'skill') { e.stopPropagation(); setOverlay(null); }
        return; // la fiche de héros gère sa propre touche Échap
      }
      if (e.key === 'Escape') {
        e.stopPropagation();
        if (zoom) setZoom(null);
        else if (mobile && reading) setReading(false);
        else if (query) setQuery('');
        else onClose?.();
      }
      // « / » ou Ctrl+F : la recherche.
      if ((e.key === '/' && document.activeElement !== input.current) || ((e.ctrlKey || e.metaKey) && e.key === 'f')) {
        e.preventDefault(); input.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, query, zoom, overlay, mobile, reading]);

  const openChapter = (id, sectionId) => {
    setQuery(''); setChapterId(id); setReading(true);
    requestAnimationFrame(() => {
      const el = sectionId && document.getElementById(`regle-${id}-${sectionId}`);
      // Sans section : en haut du chapitre (sous le bandeau, dans la page plein écran).
      if (el) el.scrollIntoView({ block: 'start' });
      else if (mobile) document.querySelector('.rbp .m-page-body')?.scrollTo(0, 0);
      else body.current?.scrollTo(0, grid.current?.offsetTop ?? 0);
    });
  };

  // Ouvert sur une section (didacticiel) : on la fait venir en haut.
  useEffect(() => {
    const c = chapterOf(section);
    if (c) requestAnimationFrame(() => document.getElementById(`regle-${c.id}-${section}`)?.scrollIntoView({ block: 'start' }));
  }, [section]);

  const ctx = { open: setOverlay, go: openChapter };

  const content = (
    <>
        {searching ? (
        <section className="jl-round searching">
          <h3>{results.length ? `${results.length} résultat${results.length > 1 ? 's' : ''} pour « ${query.trim()} »` : `Aucun résultat pour « ${query.trim()} »`}</h3>
          {!results.length && (
            <p className="rb-suggest">Essayez : {SUGGESTED.map((k) => <button key={k} type="button" onClick={() => setQuery(k)}>{k}</button>)}</p>
          )}
          {results.length > 0 && (
            <ol className="rb-hits">
              {results.map((r) => (
                <li key={r.ref}>
                  <button type="button" onClick={() => openChapter(r.chapter.id, r.section.id)}>
                    <span className="rb-ref">{r.ref}</span> {r.chapter.title} › <b><Marked text={r.section.title} words={words} /></b>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {results.map((r) => (
            <Section key={r.ref} chapter={r.chapter} section={r.section} index={r.chapter.sections.indexOf(r.section)}
              words={words} onKeyword={setQuery} onZoom={setZoom} />
          ))}
        </section>
      ) : (
        <section className="jl-round">
          <h3>Chapitre {chapter.num} · {chapter.title}</h3>
          {chapter.sections.length > 2 && (
            <ol className="rb-toc">
              {chapter.sections.map((s, i) => (
                <li key={s.id}><button type="button" onClick={() => openChapter(chapter.id, s.id)}>
                  <span className="rb-ref">{chapter.num}.{i + 1}</span> {s.title}</button></li>
              ))}
            </ol>
          )}
          {chapter.sections.map((s, i) => (
            <Section key={s.id} chapter={chapter} section={s} index={i} words={[]} onKeyword={setQuery} onZoom={setZoom} />
          ))}
          <footer className="rb-nav">
            {chapter.num > 1 && <button type="button" onClick={() => openChapter(CHAPTERS[chapter.num - 2].id)}>‹ {CHAPTERS[chapter.num - 2].title}</button>}
            {chapter.num < CHAPTERS.length && <button type="button" className="next" onClick={() => openChapter(CHAPTERS[chapter.num].id)}>{CHAPTERS[chapter.num].title} ›</button>}
          </footer>
        </section>
      )}
    </>
  );


  const popups = (
    <>
      {zoom && (
        <div className="rb-zoom" onClick={() => setZoom(null)} role="presentation">
          <figure><img src={zoom.url} alt="" />{zoom.caption && <figcaption>{zoom.caption}</figcaption>}</figure>
        </div>
      )}
      {overlay?.kind === 'skill' && (
        <div className="rb-zoom rb-skill-pop" onClick={() => setOverlay(null)} role="presentation">
          <div onClick={(e) => e.stopPropagation()} role="dialog" aria-label={overlay.raw.competences[overlay.index].nom}>
            <SkillCard hero={heroOf(overlay.raw)} index={overlay.index} />
            <p className="rb-pop-actions">
              <button type="button" className="btn" onClick={() => setOverlay({ kind: 'hero', raw: overlay.raw })}>Fiche de {overlay.raw.nom}</button>
              <button type="button" className="btn" onClick={() => setOverlay(null)}>Fermer</button>
            </p>
          </div>
        </div>
      )}
    </>
  );
  const sheet = overlay?.kind === 'hero' && <HeroSheet hero={heroOf(overlay.raw)} preview onClose={() => setOverlay(null)} />;

  // Depuis l'accueil : page plein écran, sur le modèle de la page Compte ; les chapitres en colonne de menus illustrés.
  if (page) {
    return (
      <BookCtx.Provider value={ctx}>
        <div className={`acp rbp ${mobile ? 'mobile' : ''}`} role="dialog" aria-modal="true" aria-labelledby="rb-title">
          <header className="acp-top">
            <button type="button" className="acp-back" onClick={onClose}><span aria-hidden="true">‹</span> Accueil</button>
            <h1 id="rb-title">Livre des règles</h1>
            <span aria-hidden="true" />
          </header>
          <div className="pg-scroll" ref={body}>
          <PageHero art={RULES_BANNER} pos="50% 38%" kicker={`${CHAPTERS.length} chapitres`} title="Livre des règles"
            sub="Tout ce qu'il faut savoir pour jouer, de l'écran de jeu aux arènes." />
          <div className="acp-body rbp-body rb-body" ref={grid}>
            <nav className="rbp-menu" aria-label="Chapitres">
              <label className="rb-search rbp-search">
                <GameIcon name="ui/zoom" size={18} fallback="🔍" />
                <input ref={input} type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher une règle…" aria-label="Rechercher dans les règles" />
                {query && <button type="button" onClick={() => setQuery('')} aria-label="Effacer">✕</button>}
              </label>
              {!(mobile && searching) && CHAPTERS.map((c) => (
                <button key={c.id} type="button" aria-current={!searching && c.id === chapterId ? 'page' : undefined}
                  className={!searching && c.id === chapterId ? 'on' : ''} onClick={() => openChapter(c.id)}>
                  <ChapterIcon icon={c.icon} />
                  <span className="rbp-menu-text"><small>Chapitre {c.num}</small><b>{c.title}</b><em>{c.tagline}</em></span>
                </button>
              ))}
            </nav>
            {!mobile && (
              <div className="rbp-main" key={searching ? 'search' : chapterId}>
                {!searching && (
                  <header className="rbp-chapter">
                    <ChapterIcon icon={chapter.icon} size={64} />
                    <div><small>Chapitre {chapter.num}</small><h2>{chapter.title}</h2><p>{chapter.tagline}</p></div>
                  </header>
                )}
                {content}
              </div>
            )}
            {mobile && searching && <div className="rbp-main" key="search">{content}</div>}
          </div>
          </div>
          {mobile && reading && !searching && (
            <MobilePage title={`${chapter.num}. ${chapter.title}`} onClose={() => setReading(false)}>
              <div className="rbp-main rb-body" key={chapterId}>{content}</div>
            </MobilePage>
          )}
          {popups}
          {/* Dans la page (au-dessus du reste de l'écran) : sinon la fiche s'ouvrirait derrière elle. */}
          {sheet}
        </div>
      </BookCtx.Provider>
    );
  }

  return (
    <BookCtx.Provider value={ctx}>
    <div className={`journal-modal rules-book ${page ? 'page' : ''}`} role="dialog" aria-modal="true" aria-labelledby="rb-title"
      onClick={(e) => e.stopPropagation()}>
      {onClose && <button type="button" className="sheet-close" onClick={onClose} aria-label="Fermer">✕</button>}
      <header className="jl-head rb-head">
        <h2 id="rb-title"><GameIcon name="ui/regle" size={26} fallback="📖" /> Livre des règles</h2>
        <label className="rb-search">
          <span aria-hidden="true">🔍</span>
          <input ref={input} type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher : bannière, critique, engagé…" aria-label="Rechercher dans les règles" autoFocus={!page} />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Effacer">✕</button>}
        </label>
      </header>
      <nav className="jl-filters rb-chapters" role="tablist" aria-label="Chapitres">
        {CHAPTERS.map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={!searching && c.id === chapterId}
            className={!searching && c.id === chapterId ? 'on' : ''} onClick={() => openChapter(c.id)}>
            <b>{c.num}</b> {c.title}
          </button>
        ))}
      </nav>

      <div className="jl-body rb-body" ref={body}>
        {content}
      </div>

      {popups}
    </div>
    {sheet}
    </BookCtx.Provider>
  );
}

/** Icône peinte d'un chapitre (menu de la page des règles) : une icône du jeu, ou l'emblème d'une faction. */
function ChapterIcon({ icon, size = 44 }) {
  const faction = icon?.startsWith('faction:') && icon.slice(8);
  return (
    <span className="rbp-ico" style={{ '--s': `${size}px` }}>
      {faction ? <img src={factionEmblemUrl(faction)} alt="" draggable={false} /> : <GameIcon name={icon} size={size} fallback="📖" />}
    </span>
  );
}

/** En partie : fenêtre au-dessus du plateau. */
export function RulesModal({ onClose, section = null }) {
  return <div className="jl-back" onClick={onClose}><RulesBook onClose={onClose} section={section} /></div>;
}

/** Depuis l'accueil : page plein écran. */
export function RulesPage({ onBack }) {
  return <div className="rules-page"><RulesBook onClose={onBack} page /></div>;
}
