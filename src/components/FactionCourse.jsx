/**
 * Didacticiel, étape « Les factions » : la grille des factions (cours et leçon de chacune) et la lecture d'un cours.
 * Les cours sont les fichiers docs/cours/<slug>.md, rendus par un petit lecteur Markdown (titres, listes, gras,
 * italique) : on les écrit et on les relit comme des documents ordinaires.
 */
import { Fragment, useEffect, useState } from 'react';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { backdropUrl, factionEmblemUrl, heroImageUrl } from './sprites';
import { heroData } from '../tutorial/setup';
import { arenaById, DRAFT_ARENAS } from '../engine/maps';

const COURSE_FILES = import.meta.glob('../../docs/cours/*.md', { eager: true, query: '?raw', import: 'default' });
/** Texte brut du cours d'une faction, ou null s'il n'est pas encore écrit. */
const courseText = (slug) => COURSE_FILES[`../../docs/cours/${slug}.md`] ?? null;

// Plans des combos (scripts/combo-clips.mjs) : src/assets/cours/<faction>-<n>.webp, légendes dans <faction>.json.
const MEDIA = import.meta.glob('../assets/cours/*.webp', { eager: true, query: '?url', import: 'default' });
const LEGENDS = import.meta.glob('../assets/cours/*.json', { eager: true, import: 'default' });
const media = (file) => MEDIA[`../assets/cours/${file}`];
// Salons des factions (docs/prompts-salons.md) : la bannière du cours, sinon le fond de son arène.
const LOUNGES = Object.fromEntries(Object.entries(import.meta.glob('../assets/ui/salons/*.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))
  .map(([path, url]) => [path.replace(/^.*\//, '').replace(/\.\w+$/, ''), url]));

/** Les plans du combo de la leçon (agrandis au clic). */
function ComboPlans({ slug }) {
  const plans = (LEGENDS[`../assets/cours/${slug}.json`] ?? []).filter((p) => media(p.file));
  const [open, setOpen] = useState(null);
  if (!plans.length) return null;
  return (
    <section className="fc-film" aria-label="Le combo en images">
      <h3>Le combo en images</h3>
      <ol className="fc-plans">
        {plans.map((p, i) => (
          <li key={p.file}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Plan ${i + 1} : ${p.label}, agrandir`}>
              <img src={media(p.file)} alt="" loading="lazy" draggable={false} />
              <span className="fc-plan-cap"><small>Plan {i + 1}</small><b>{p.label}</b></span>
            </button>
          </li>
        ))}
      </ol>
      {open != null && (
        <div className="fc-zoom" role="dialog" aria-modal="true" aria-label={`Plan ${open + 1}`} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={media(plans[open].file)} alt="" />
            <figcaption><small>Plan {open + 1} / {plans.length}</small> <b>{plans[open].label}</b></figcaption>
            <div className="fc-zoom-nav">
              <button type="button" className="btn" disabled={open === 0} onClick={() => setOpen(open - 1)}>‹ Précédent</button>
              <button type="button" className="btn" onClick={() => setOpen(null)}>Fermer</button>
              <button type="button" className="btn" disabled={open === plans.length - 1} onClick={() => setOpen(open + 1)}>Suivant ›</button>
            </div>
          </figure>
        </div>
      )}
    </section>
  );
}

/** Le trio de la leçon, en portraits. */
function Trio({ lesson }) {
  const heroes = (lesson?.setup?.a ?? []).map((h) => { try { return heroData(h.nom); } catch { return null; } }).filter(Boolean);
  if (!heroes.length) return null;
  return (
    <ul className="fc-trio" aria-label="Le trio de la leçon">
      {heroes.map((h) => (
        <li key={h.nom}>
          {heroImageUrl(h) && <img src={heroImageUrl(h)} alt="" draggable={false} />}
          <b>{h.nom}</b><small>{h.role ?? h.classe ?? ''}</small>
        </li>
      ))}
    </ul>
  );
}

/** Gras (**…**) et italique (*…*) dans une ligne. */
function Inline({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**') && p.length > 4) return <b key={i}>{p.slice(2, -2)}</b>;
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    return <Fragment key={i}>{p.replace(/`([^`]+)`/g, '$1')}</Fragment>;
  });
}

/** Petit lecteur Markdown : # et ## (le # est le titre de la page, déjà affiché), ###, listes à puces et numérotées, paragraphes. */
function Markdown({ text }) {
  const out = [];
  let list = null; // { ordered, items }
  let para = [];
  const flushPara = () => { if (para.length) { out.push(<p key={out.length}><Inline text={para.join(' ')} /></p>); para = []; } };
  const flushList = () => {
    if (!list) return;
    const Tag = list.ordered ? 'ol' : 'ul';
    out.push(<Tag key={out.length}>{list.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}</Tag>);
    list = null;
  };
  // Les notes « À vérifier : … » sont pour l'équipe : elles restent dans le fichier, pas à l'écran.
  const shown = text.split(/\n\s*\n/).filter((b) => !/^\s*(?:[-*] )?À vérifier/.test(b))
    .map((b) => b.split('\n').filter((l) => !/^\s*(?:[-*] )?À vérifier/.test(l)).join('\n')).join('\n\n');
  for (const raw of shown.split('\n')) {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*] (.*)$/), num = line.match(/^\s*\d+[.)] (.*)$/);
    if (/^# /.test(line)) { flushPara(); flushList(); continue; }
    if (/^#{2,3} /.test(line)) {
      flushPara(); flushList();
      const level = line.startsWith('###') ? 'h4' : 'h3';
      const Tag = level;
      out.push(<Tag key={out.length}><Inline text={line.replace(/^#+ /, '')} /></Tag>);
    } else if (bullet || num) {
      flushPara();
      const ordered = !!num && !bullet;
      if (list && list.ordered !== ordered) flushList();
      if (!list) list = { ordered, items: [] };
      list.items.push((bullet ?? num)[1]);
    } else if (/^\s{2,}\S/.test(line) && list) {
      // Suite d'un élément de liste sur la ligne suivante.
      list.items[list.items.length - 1] += ` ${line.trim()}`;
    } else if (!line.trim()) {
      flushPara(); flushList();
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara(); flushList();
  return <>{out}</>;
}

/** Nom de l'arène d'une faction (tirée au sort ou hors tirage). */
const arenaName = (id) => (id ? (arenaById(id) ?? DRAFT_ARENAS[id])?.nom : null);

/** Grille des factions : emblème, nom, arène, et deux boutons (Cours, Leçon). */
export function FactionGrid({ courses, lessons, done, onCourse, onLesson }) {
  return (
    <ol className="fc-grid">
      {courses.map((c) => {
        const info = FACTIONS_INFO[c.faction] ?? { nom: c.slug, color: '#d8b46a' };
        const lesson = lessons.find((l) => l.faction === c.faction);
        const ok = lesson && done.includes(lesson.id);
        const hasCourse = !!courseText(c.slug);
        return (
          <li key={c.slug} className={`fc-card ${ok ? 'done' : ''}`} style={{ '--fc': info.color }}>
            <span className="fc-emblem">{factionEmblemUrl(c.faction) ? <img src={factionEmblemUrl(c.faction)} alt="" draggable={false} /> : null}</span>
            <span className="fc-text">
              <b>{info.nom}</b>
              <small>{arenaName(c.arena) ? `Chez elle : ${arenaName(c.arena)}` : 'Pas encore d\'arène à elle'}</small>
            </span>
            <span className="fc-actions">
              <button type="button" className="btn" disabled={!hasCourse} onClick={() => onCourse(c)}>{hasCourse ? 'Cours' : 'Cours bientôt'}</button>
              <button type="button" className={`btn ${lesson ? 'primary' : ''}`} disabled={!lesson} onClick={() => onLesson(lesson.id)}>
                {ok ? '✓ Leçon' : lesson ? 'Leçon' : 'Leçon bientôt'}
              </button>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Lecture d'un cours, en pleine page par-dessus le didacticiel. */
export function CourseReader({ course, lesson, onClose, onLesson }) {
  const info = FACTIONS_INFO[course.faction] ?? { nom: course.slug, color: '#d8b46a' };
  const text = courseText(course.slug) ?? '';
  const title = text.match(/^# (.*)$/m)?.[1] ?? info.nom;
  const art = LOUNGES[course.slug] ?? (course.arena ? backdropUrl(course.arena) : null);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  return (
    <div className="acp rbp fc-reader" role="dialog" aria-modal="true" aria-labelledby="fc-title" style={{ '--fc': info.color }}>
      <header className="acp-top">
        <button type="button" className="acp-back" onClick={onClose}><span aria-hidden="true">‹</span> Les factions</button>
        <h1 id="fc-title">Cours · {title}</h1>
        {lesson ? <button type="button" className="btn primary fc-play" onClick={() => onLesson(lesson.id)}>Jouer la leçon</button> : <span aria-hidden="true" />}
      </header>
      <div className="pg-scroll" style={{ '--pg-width': '980px' }}>
        <article className="fc-course">
          <header className="fc-head">
            {art && <img className="fc-head-art" src={art} alt="" draggable={false} />}
            <div className="fc-head-text">
              {factionEmblemUrl(course.faction) && <img src={factionEmblemUrl(course.faction)} alt="" draggable={false} />}
              <div><small>Cours de faction</small><h2>{title}</h2></div>
            </div>
            <Trio lesson={lesson} />
          </header>
          <ComboPlans slug={course.slug} />
          <Markdown text={text} />
        </article>
      </div>
    </div>
  );
}
