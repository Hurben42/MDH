/**
 * Livre des règles : même mise en page que le journal de la partie (cadre de bois, onglets, parchemin).
 * - En partie : fenêtre (`RulesModal`), ouverte depuis le menu ou la touche L.
 * - Depuis l'accueil : page plein écran (`RulesPage`), même contenu.
 * Recherche par mots-clés (accents et majuscules ignorés) sur les titres, les mots-clés et le texte ; les mots
 * trouvés sont surlignés. Chaque section porte son numéro (2.3) et ses mots-clés, cliquables.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, SUGGESTED, fold, searchRules } from '../ui/rulesBook';
import { CONDITION_STYLE, POLARITY_COLOR } from '../ui/constants';
import { factionEmblemUrl, statIconUrl, actionIconUrl } from './sprites';
import GameIcon from './GameIcon';
import StateIcon from './StateIcon';
import RulesFigure from './RulesFigures';
import './journal.css';
import './rules.css';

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

/** Texte avec **gras**, surligné. */
function Rich({ text, words }) {
  return String(text).split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2
    ? <b key={i}><Marked text={part} words={words} /></b>
    : <Marked key={i} text={part} words={words} />));
}

const STAT_ICON = { tir: () => actionIconUrl('ranged'), armure: () => statIconUrl('armure') };
const defIcon = (k) => (k ? (STAT_ICON[k]?.() ?? statIconUrl(k)) : null);

function Block({ b, words, onZoom }) {
  if (b.h) {
    const emblem = b.faction && factionEmblemUrl(b.faction);
    return <h5 className="rb-sub">{emblem && <img src={emblem} alt="" />}<Rich text={b.h} words={words} /></h5>;
  }
  if (b.p) return <p><Rich text={b.p} words={words} /></p>;
  if (b.note) return <p className={`rb-note ${b.tone ?? 'tip'}`}><Rich text={b.note} words={words} /></p>;
  if (b.list) return <ul className="rb-list">{b.list.map((t, i) => <li key={i}><Rich text={t} words={words} /></li>)}</ul>;
  if (b.steps) return <ol className="rb-steps">{b.steps.map((t, i) => <li key={i}><Rich text={t} words={words} /></li>)}</ol>;
  if (b.defs) {
    return (
      <dl className="rb-defs">
        {b.defs.map(([term, def, icon]) => (
          <div key={term}>
            <dt>{defIcon(icon) && <img src={defIcon(icon)} alt="" />}<Rich text={term} words={words} /></dt>
            <dd><Rich text={def} words={words} /></dd>
          </div>
        ))}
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
        <button type="button" onClick={() => onZoom({ url, caption: b.caption })} title="Agrandir"><img src={url} alt={b.caption ?? ''} loading="lazy" /></button>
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
function RulesBook({ onClose, page = false }) {
  const [query, setQuery] = useState('');
  const [chapterId, setChapterId] = useState(CHAPTERS[0].id);
  const [zoom, setZoom] = useState(null);
  const body = useRef(null);
  const input = useRef(null);
  const results = useMemo(() => searchRules(query), [query]);
  const words = useMemo(() => fold(query).split(/[\s,;.']+/).filter((w) => w.length > 1), [query]);
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  const searching = words.length > 0;
  // Nouvelle recherche : on repart du haut.
  useEffect(() => { body.current?.scrollTo(0, 0); }, [query]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        if (zoom) setZoom(null);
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
  }, [onClose, query, zoom]);

  const openChapter = (id, sectionId) => {
    setQuery(''); setChapterId(id);
    requestAnimationFrame(() => {
      const el = sectionId && document.getElementById(`regle-${id}-${sectionId}`);
      if (el) el.scrollIntoView({ block: 'start' }); else body.current?.scrollTo(0, 0);
    });
  };

  return (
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
        {searching ? (
          <section className="jl-round">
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
      </div>

      {zoom && (
        <div className="rb-zoom" onClick={() => setZoom(null)} role="presentation">
          <figure><img src={zoom.url} alt="" />{zoom.caption && <figcaption>{zoom.caption}</figcaption>}</figure>
        </div>
      )}
    </div>
  );
}

/** En partie : fenêtre au-dessus du plateau. */
export function RulesModal({ onClose }) {
  return <div className="jl-back" onClick={onClose}><RulesBook onClose={onClose} /></div>;
}

/** Depuis l'accueil : page plein écran. */
export function RulesPage({ onBack }) {
  return <div className="rules-page"><RulesBook onClose={onBack} page /></div>;
}
