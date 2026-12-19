/**
 * Didacticiel : la liste des leçons, puis la leçon jouée dans l'arène, avec son bandeau de consigne.
 * Les leçons et leur moteur sont dans src/tutorial (voir docs/plan-didacticiel.md).
 */
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import Arena from './Arena';
import { RulesModal } from './RulesBook';
import { LESSONS as BASE_LESSONS } from '../tutorial/lessons';
import { FACTION_COURSES, FACTION_LESSONS } from '../tutorial/factionLessons';
import { CourseReader, FactionGrid } from './FactionCourse';
import { lessonGame } from '../tutorial/setup';
import { advance, autoAction, doneLessons, guard, markDone, next, rngFor, stepOf } from '../tutorial/runner';
import bannerArt from '../assets/ui/victoire-2.webp';
// Bannière de la liste des leçons (docs/prompts-didacticiel.md), affichée si elle existe.
const TUTO_BANNER = Object.values(import.meta.glob('../assets/ui/didacticiel-banniere.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' }))[0];
import './draft.css';
import PageHero from './PageHero';
import './account.css';
import './rules.css';
import './teams.css';
import './tutorial.css';

/** Toutes les leçons : les bases, puis une par faction (jouée dans son arène). */
const LESSONS = [...BASE_LESSONS, ...FACTION_LESSONS];

/** Texte de consigne : **gras** permis. */
function Rich({ text }) {
  return text.split('**').map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>));
}

/**
 * Les étapes du didacticiel, dans le menu de gauche (docs/plan-didacticiel.md). `lessons` : les leçons jouables ;
 * `soon` : celles qui restent à écrire, montrées grisées.
 */
const STAGES = [
  { id: 'bases', title: 'Les bases', tagline: 'Se déplacer, frapper, jouer son tour', lessons: BASE_LESSONS.map((l) => l.id), soon: [] },
  // Une faction à la fois : son cours (combos, synergies, capacités hors normes) et sa leçon, chez elle.
  { id: 'factions', title: 'Les factions', tagline: 'Chaque faction chez elle : règles, combos, synergies', lessons: FACTION_LESSONS.map((l) => l.id), soon: [], grid: true },
  {
    id: 'avance', title: 'Aller plus loin', tagline: 'États, orbes, combinaisons', lessons: [],
    soon: [
      { title: 'États et soin', summary: 'Empoisonner, aveugler, purifier, soigner.' },
      { title: 'Orbes et éveil', summary: 'Ramasser un orbe, gagner de l\'XP, éveiller une compétence.' },
      { title: 'Poser et combiner', summary: 'Poser des éléments au sol et enchaîner deux compétences.' },
    ],
  },
  {
    id: 'arenes', title: 'Les arènes', tagline: 'Chaque arène a sa règle', lessons: [],
    soon: [{ title: 'Un tour complet', summary: 'Jouer un tour entier et voir l\'effet de l\'arène frapper au début du suivant.' }],
  },
  {
    id: 'combat', title: 'Le grand combat', tagline: 'Une vraie partie, de bout en bout', lessons: [],
    soon: [
      { title: 'Préparer une partie', summary: 'Choisir sa faction et ses héros, se placer.' },
      { title: 'Combat final', summary: 'Un 3 contre 3 complet, avec des conseils en cours de route.' },
    ],
  },
];

/** La page du didacticiel, sur le modèle des pages Les héros et Livre des règles : étapes à gauche, leçons à droite. */
function LessonList({ done, onPick, onBack, stageId, setStageId }) {
  const [course, setCourse] = useState(null);
  const stage = STAGES.find((x) => x.id === stageId);
  const stageNum = STAGES.indexOf(stage) + 1;
  const lessonsOf = (st) => LESSONS.filter((l) => st.lessons.includes(l.id));
  // Progression de l'étape ouverte.
  const shown = lessonsOf(stage);
  const first = shown.find((l) => !done.includes(l.id)) ?? shown[0];
  const finished = shown.filter((l) => done.includes(l.id));
  const xp = finished.reduce((n, l) => n + (l.reward?.xp ?? 0), 0);
  const totalXp = shown.reduce((n, l) => n + (l.reward?.xp ?? 0), 0);

  useEffect(() => {
    if (course) return undefined; // le cours ouvert garde Échap pour lui
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onBack(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onBack, course]);

  return (
    <div className="acp rbp tutop" role="dialog" aria-modal="true" aria-labelledby="tutop-title">
      <header className="acp-top">
        <button type="button" className="acp-back" onClick={onBack}><span aria-hidden="true">‹</span> Accueil</button>
        <h1 id="tutop-title">Didacticiel</h1>
        <span aria-hidden="true" />
      </header>
      <div className="pg-scroll" style={{ '--pg-width': '1320px' }}>
        <PageHero art={TUTO_BANNER} pos="50% 30%" kicker={`${LESSONS.length} leçons · ${STAGES.length} étapes`} title="Apprendre en jouant"
          sub="Des leçons courtes : les règles, les héros de chaque faction et les arènes." />
        <div className="acp-body rbp-body">
          <nav className="rbp-menu" aria-label="Étapes">
            {STAGES.map((st, i) => {
              const all = lessonsOf(st), ok = all.filter((l) => done.includes(l.id)).length;
              const state = st.grid ? `${FACTION_COURSES.length} factions` : !all.length ? 'Bientôt' : ok === all.length ? 'Terminée' : `${ok} / ${all.length} leçons`;
              return (
                <button key={st.id} type="button" className={`${st.id === stageId ? 'on' : ''} ${all.length ? '' : 'soon'}`}
                  aria-current={st.id === stageId ? 'page' : undefined} onClick={() => setStageId(st.id)}>
                  <span className={`tutop-num ${all.length && ok === all.length ? 'done' : ''}`}>{all.length && ok === all.length ? '✓' : i + 1}</span>
                  <span className="rbp-menu-text"><small>Étape {i + 1} · {state}</small><b>{st.title}</b><em>{st.tagline}</em></span>
                </button>
              );
            })}
          </nav>

          <div className="rbp-main" key={stageId}>
            <header className="rbp-chapter">
              <span className="tutop-num big">{stageNum}</span>
              <div><small>Étape {stageNum}</small><h2>{stage.title}</h2><p>{stage.tagline}</p></div>
            </header>
            {shown.length > 0 && (
              <section className="tuto-progress" aria-label="Progression">
                <div className="tp-line">
                  <b>{finished.length} / {shown.length} leçons</b>
                  <span>{xp} / {totalXp} XP · {finished.length} haut{finished.length > 1 ? 's' : ''} fait{finished.length > 1 ? 's' : ''}</span>
                </div>
                <div className="tp-bar"><i style={{ width: `${(finished.length / shown.length) * 100}%` }} /></div>
              </section>
            )}
            {stage.grid && <FactionGrid courses={FACTION_COURSES} lessons={FACTION_LESSONS} done={done} onCourse={setCourse} onLesson={onPick} />}
            {shown.length === 0 && !stage.grid && <p className="sr-info" role="note"><b>Bientôt</b> · ces leçons arrivent dans une prochaine version.</p>}
            {!stage.grid && <ol className="tuto-lessons">
              {shown.map((l) => {
                const ok = done.includes(l.id);
                return (
                  <li key={l.id}>
                    <button type="button" className={`tuto-card ${ok ? 'done' : ''} ${l === first ? 'next' : ''}`} onClick={() => onPick(l.id)}>
                      <span className="tc-num">{ok ? '✓' : l.num}</span>
                      <span className="tc-text"><b>{l.title}</b><small>{l.summary}</small></span>
                      <span className="tc-side">
                        <span className="tc-state">{ok ? 'Validée' : l === first ? 'À suivre' : ''}</span>
                        {l.reward && <span className="tc-reward" title={`Haut fait : ${l.reward.feat}`}>{l.reward.xp} XP</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
              {stage.soon.map((l) => (
                <li key={l.title}>
                  <div className="tuto-card soon">
                    <span className="tc-num">…</span>
                    <span className="tc-text"><b>{l.title}</b><small>{l.summary}</small></span>
                    <span className="tc-side"><span className="tc-state">Bientôt</span></span>
                  </div>
                </li>
              ))}
            </ol>}
          </div>
        </div>
      </div>
      {course && <CourseReader course={course} lesson={FACTION_LESSONS.find((l) => l.faction === course.faction)}
        onClose={() => setCourse(null)} onLesson={onPick} />}
    </div>
  );
}

/** « Êtes-vous sûr de vouloir quitter le didacticiel ? » : même fenêtre que la sortie d'une partie (LeaveGuard). */
function QuitConfirm({ onQuit, onStay }) {
  const stayRef = useRef(null);
  useEffect(() => {
    stayRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onStay(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onStay]);
  return (
    <div className="jl-back leave-back" onClick={onStay}>
      <div className="game-menu leave-guard" role="alertdialog" aria-modal="true" aria-labelledby="tq-title" aria-describedby="tq-text"
        onClick={(e) => e.stopPropagation()}>
        <h2 id="tq-title">Quitter le didacticiel ?</h2>
        <p id="tq-text">Êtes-vous sûr de vouloir quitter le didacticiel ? La leçon en cours ne sera pas validée.</p>
        <footer>
          <button type="button" className="gm-btn gm-quit" onClick={onQuit}>Quitter</button>
          <button type="button" className="gm-btn leave-stay" ref={stayRef} onClick={onStay}>Continuer la leçon</button>
        </footer>
      </div>
    </div>
  );
}

/**
 * Éléments de l'interface à faire briller pour l'étape : ce qu'elle permet de faire (`allow`). Le portrait du héros à
 * activer dans la frise (tant qu'il n'est pas actif), la case de la barre d'action (« Fin d'activation » : voir hintEnd).
 */
function hintSelectors(step) {
  const allow = step?.allow ?? {}, out = [];
  if (typeof allow.ACTIVATE === 'string') out.push(`.tl-item[data-hero="${allow.ACTIVATE}"]:not(.active)`);
  if (allow.START_RUN) out.push('[data-slot="run"]');
  if (allow.MELEE) out.push('[data-slot="melee"]');
  if (allow.RANGED) out.push('[data-slot="ranged"]');
  if (typeof allow.USE_SKILL === 'number') out.push(`[data-slot="skill-${allow.USE_SKILL}"]`);
  return out;
}

function LessonPlay({ lesson, onExit, onNext, onRestart }) {
  const initial = useMemo(() => lessonGame(lesson.setup), [lesson]);
  const [step, setStep] = useState(() => advance(lesson, 0, initial));
  const [rulesOpen, setRulesOpen] = useState(false);
  // Le moteur de l'arène lit l'étape au moment de l'action : une référence, pas l'état d'un rendu passé.
  const stepRef = useRef(step);
  useEffect(() => { stepRef.current = step; }, [step]);
  const gameRef = useRef(initial);
  const current = stepOf(lesson, step);
  const finished = !current;
  // Récompense : la première fois seulement (rejouer une leçon ne la redonne pas).
  const [firstWin] = useState(() => !doneLessons().includes(lesson.id));
  const [recap, setRecap] = useState(false);
  const [quitting, setQuitting] = useState(false);
  const hints = useMemo(() => (finished || recap ? [] : hintSelectors(current)), [finished, recap, current]);
  const hintEnd = !finished && !recap && !!current?.allow?.END_ACTIVATION;
  const spots = recap ? [] : current?.spot ?? [];

  // Geste dans l'interface (`watch`) : la valeur lue à l'écran au début de l'étape, puis surveillée ; l'étape passe
  // quand elle change (et remplit `until`, s'il y en a un).
  useEffect(() => {
    if (!current?.watch || recap) return undefined;
    const start = current.watch();
    const id = setInterval(() => {
      const v = current.watch();
      if (v !== start && (!current.until || current.until(v))) setStep((i) => next(lesson, i, gameRef.current));
    }, 250);
    return () => clearInterval(id);
  }, [current, recap, lesson]);
  useEffect(() => {
    if (!finished) return undefined;
    markDone(lesson.id);
    // Le temps de voir le dernier geste sur le plateau, puis le bilan.
    const id = setTimeout(() => setRecap(true), 900);
    return () => clearTimeout(id);
  }, [finished, lesson.id]);

  const guide = useMemo(() => ({
    initialGame: initial,
    guard: (g, a, o) => guard(lesson, stepRef.current, g, a, o),
    rng: (a) => rngFor(lesson, stepRef.current, a),
    onChange: (g) => { gameRef.current = g; setStep((i) => advance(lesson, i, g)); },
    auto: (g) => autoAction(lesson, g),
    goals: current?.goal ?? [],
    // Héros à activer (« Clique sur Bawal ») : une flèche le montre tant qu'il n'est pas actif.
    point: typeof current?.allow?.ACTIVATE === 'string' ? [current.allow.ACTIVATE] : [],
    mapExtra: recap ? null : <button type="button" className="btn tuto-quit" onClick={() => setQuitting(true)}>✕ Quitter la leçon</button>,
  }), [lesson, initial, current, recap]);

  return (
    <>
      <Arena teamA={{ heroes: [] }} teamB={{ heroes: [] }} guide={guide} onExit={onExit} />
      {/* Coin bas droit, au-dessus de la barre d'action : la consigne, et « Quitter la leçon » à sa gauche (confirmé dans le jeu). */}
      <div className="tuto-dock">
        <aside className={`tuto-banner ${finished ? 'won' : ''}`} aria-live="polite">
          <div className="tb-head">
            <span className="tb-title">{lesson.faction ? 'Leçon de faction' : `Leçon ${lesson.num}`} · {lesson.title}</span>
            <span className="tb-dots" aria-hidden="true">
              {lesson.steps.map((_, i) => <i key={i} className={i < step ? 'done' : i === step ? 'on' : ''} />)}
            </span>
          </div>
          <p className="tb-text">
            {finished ? <><b>Leçon réussie !</b> {onNext ? 'Passe à la suivante quand tu veux.' : 'Tu as fini les leçons disponibles.'}</> : <Rich text={current.text} />}
          </p>
          <div className="tb-actions">
            {lesson.rules?.length > 0 && <button type="button" className="btn" onClick={() => setRulesOpen(true)}>📖 En savoir plus</button>}
            <span className="tb-gap" />
            {finished ? (
              <button type="button" className="btn primary tb-next" onClick={() => setRecap(true)}>Voir le bilan</button>
            ) : current.next ? (
              <button type="button" className="btn primary tb-next" onClick={() => setStep((i) => next(lesson, i, gameRef.current))}>Suivant →</button>
            ) : null}
          </div>
        </aside>
      </div>
      {/* « Fin d'activation » : un ruban découpé (clip-path) qui couperait le halo ; il s'illumine en or, et c'est son
          cadre qui porte la lueur. */}
      {hintEnd && <style>{'.ab-end:has(> .end-btn:not(.peek-btn)) { animation: tuto-hint-glow 1.1s ease-in-out infinite; } .end-btn:not(.peek-btn) { animation: tuto-hint-ribbon 1.1s ease-in-out infinite; }'}</style>}
      {/* Tour de l'écran : éléments présentés à cette étape, sans toucher à leur position. */}
      {spots.length > 0 && <style>{`${spots.join(', ')} { animation: tuto-hint 1.1s ease-in-out infinite; }`}</style>}
      {hints.length > 0 && <style>{`${hints.join(', ')} { animation: tuto-hint 1.1s ease-in-out infinite; position: relative; z-index: 5; }`}</style>}
      {quitting && <QuitConfirm onQuit={onExit} onStay={() => setQuitting(false)} />}
      {rulesOpen && <RulesModal section={lesson.rules[0]} onClose={() => setRulesOpen(false)} />}
      {recap && (
        <div className="tuto-recap-back" role="dialog" aria-modal="true" aria-label={`${lesson.title} : leçon réussie`}>
          <div className="tuto-recap">
            <div className="tr-banner" aria-hidden="true"><img src={bannerArt} alt="" /></div>
            <div className="tr-seal-wrap" aria-hidden="true">
              {/* Faisceau de lumière verte, de la couleur du sceau, qui tombe du haut de l'écran sur lui. */}
              <span className="tr-beam" />
              <span className="tr-rays" />
              <span className="tr-ring" />
              <div className="tr-seal">✓</div>
            </div>
            <div className="tr-body">
            <p className="tr-kicker">{lesson.faction ? 'Leçon de faction réussie' : `Leçon ${lesson.num} réussie`}</p>
            <h2>{lesson.title}</h2>
            {lesson.learned?.length > 0 && (
              <>
                <h3>Ce que tu as appris</h3>
                <ul className="tr-learned">{lesson.learned.map((x) => <li key={x}>{x}</li>)}</ul>
              </>
            )}
            {lesson.reward && (
              <div className={`tr-reward ${firstWin ? '' : 'old'}`}>
                <span className="trr-feat">🏆 Haut fait <b>« {lesson.reward.feat} »</b></span>
                <span className="trr-xp">✦ +{lesson.reward.xp} XP</span>
                <small>{firstWin ? 'Gardés ici, puis crédités sur ton compte dès que les comptes existeront.' : 'Déjà obtenus : une leçon ne rapporte qu\'une fois.'}</small>
              </div>
            )}
            <div className="tr-actions">
              <div className="tr-secondary">
                <button type="button" className="btn" onClick={onRestart}>↺ Rejouer</button>
                <button type="button" className="btn" onClick={onExit}>Toutes les leçons</button>
              </div>
              <span className="drr-glow tr-next">
                <button type="button" className="drr-start" onClick={onNext ?? onExit} autoFocus>
                  {onNext ? 'Leçon suivante' : 'Terminer'} <span aria-hidden="true">➜</span>
                </button>
              </span>
            </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function Tutorial({ onBack, startLesson = null }) {
  const [lessonId, setLessonId] = useState(startLesson);
  const [run, setRun] = useState(0); // « Rejouer » : nouvelle partie de la même leçon
  const [done, setDone] = useState(doneLessons);
  // Étape ouverte dans le menu de gauche : gardée ici pour y revenir après une leçon.
  const [stageId, setStageId] = useState(STAGES[0].id);
  const lesson = LESSONS.find((l) => l.id === lessonId);
  const back = () => { setDone(doneLessons()); setLessonId(null); };
  if (!lesson) return <LessonList done={done} onPick={setLessonId} onBack={onBack} stageId={stageId} setStageId={setStageId} />;
  // Leçon suivante : dans la même étape seulement (les leçons de faction ne s'enchaînent pas).
  const group = lesson.faction ? [] : BASE_LESSONS;
  const after = group[group.indexOf(lesson) + 1];
  return (
    <LessonPlay key={`${lesson.id}-${run}`} lesson={lesson} onExit={back}
      onRestart={() => setRun((n) => n + 1)} onNext={after ? () => { setDone(doneLessons()); setLessonId(after.id); } : null} />
  );
}
