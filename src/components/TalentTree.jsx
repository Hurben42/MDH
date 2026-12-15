/**
 * Arbre des talents d'un héros : les passifs en haut (ronds), puis une rangée par rang (I, II, III), les compétences
 * en losanges reliées par le tronc. Survoler (ou atteindre au clavier, ou cliquer) un nœud affiche sa fiche dans le
 * cadre fixe en bas. Utilisé à l'écran de sélection et dans la fiche du héros (en partie et hors partie).
 *
 * Options :
 *   - isPassive(c, i) : la compétence est-elle un passif (rangée du haut) ? Par défaut, coût « Passif ».
 *   - isOpen(i) : la compétence est-elle déjà débloquée ? Par défaut, celles débloquées dès le début.
 *   - openTag / lockTag : étiquettes d'une compétence débloquée / verrouillée.
 *   - costLabel(c, i) : coût affiché à la place du nombre de PE (ex. « Gratuit · 1/tour »), ou null.
 *   - extra(node, awaken) : contenu ajouté sous la description dans la fiche (règle…) ; `awaken` : { armed, click }
 *     quand la compétence peut être éveillée (même bouton en deux temps que le nœud).
 *   - onFace(face) : prévenu quand on bascule l'arbre d'un héros à deux faces (Elyth : 'jour' | 'nuit').
 *   - face : face imposée par l'écran, qui affiche alors lui-même la bascule (FaceSwitch) au-dessus du héros ;
 *     il donne à l'arbre une `key` qui change avec la face, pour que la fiche montre sa première compétence.
 *   - canAwaken(i) / onAwaken(i) : compétence verrouillée qu'un point d'éveil peut débloquer maintenant. Comme dans la
 *     barre d'action : anneau violet qui pulse, un clic arme (« Confirmer »), un second clic éveille.
 * Le cadre losange peut être propre à la faction (talentFrames dans sprites.js) ; les passifs gardent le rond doré.
 */
import { useState } from 'react';
import { iconUrl } from './sprites';
import { useHeroStage } from './heroStage';
import { useIsMobile } from '../ui/useMobile';
import { CATEGORY_STYLE, skillCategory } from '../ui/heroUi';
import { initialUnlocked, skillRank, RANK_LABEL, tiersOf } from '../engine/ranks';
import { skillDef } from '../engine/game';
import { innatePassives } from '../engine/skillDefs';
import { innateIconUrl, skillIconUrl, talentFrames } from './sprites';
import SkillIcon from './SkillIcon';
import GameIcon, { LockIcon } from './GameIcon';
import { RichText } from './Hud';
import StatIcon from './StatIcon';
import './talents.css';

const RANK_NAME = ['De base', 'Avancé', 'Ultime'];
/**
 * Bascule Jour / Nuit d'un héros à deux faces (Elyth) : deux boutons, l'icône d'état de chaque face
 * (src/assets/icons/states/jour.png et nuit.png, sinon une pastille dessinée). `hero.face` est sa face en partie.
 */
export function FaceSwitch({ hero, face, onPick, className = '' }) {
  // Au-dessus du héros, la bascule se cale sur la scène de sa face de jour : elle ne bouge pas quand l'illustration
  // change de taille en passant à la nuit.
  const { style: day } = useHeroStage({ ...hero, face: 'jour' });
  const fixed = className.includes('over-hero') ? { '--hh': day['--hh'], '--lift': day['--lift'], '--stw': day['--stw'] } : undefined;
  const sw = (
    <div className={`tt-faces ${className}`} style={fixed} role="radiogroup" aria-label="Face du héros">
      {[['jour', 'Jour'], ['nuit', 'Nuit']].map(([f, label]) => {
        const url = iconUrl(`states/${f}`);
        return (
          <button key={f} type="button" role="radio" aria-checked={face === f} aria-label={label} title={label}
            className={`tt-face ${f} ${face === f ? 'on' : ''} ${url ? 'has-ico' : ''}`} onClick={() => onPick(f)}>
            {url ? <img className="tt-face-ico" src={url} alt="" draggable={false} /> : <span className="tt-face-orb" aria-hidden="true" />}
            <span className="tt-face-name">{label}</span>
            {hero.face === f && <small>en cours</small>}
          </button>
        );
      })}
    </div>
  );
  if (!fixed) return sw;
  // Au-dessus du héros : un faisceau de lumière tombe sur lui, par-dessus lui, doré le jour, vert et bleu la nuit.
  // Calé comme la bascule sur la scène de jour : même source et même hauteur dans les deux faces. `key` : il se
  // rallume à chaque bascule.
  return (
    <>
      <span className={`face-beam ${face}`} key={face} style={fixed} aria-hidden="true"><i /><b /></span>
      {sw}
    </>
  );
}


/**
 * Liens entre les passifs rangés sur deux lignes : chaque rond du haut rejoint le rond du bas le plus proche (droit
 * ou en biais) ; à mi-chemin de deux ronds du bas, il descend droit sur la ligne qui les relie.
 * Repère : une demi-colonne par unité en largeur, 0 (ligne du haut) à 1 (ligne du bas) en hauteur.
 */
function PassiveLinks({ n }) {
  const per = Math.max(3, Math.ceil(n / 2)), m = n - per;
  const top = Array.from({ length: per }, (_, c) => 2 * c + 1), low = Array.from({ length: m }, (_, j) => per - m + 2 * j + 1);
  const lines = top.map((x) => {
    const d = Math.min(...low.map((b) => Math.abs(b - x))), near = low.filter((b) => Math.abs(b - x) === d);
    return [x, 0, near.length > 1 ? x : near[0], 1];
  });
  if (m > 1) lines.push([low[0], 1, low[m - 1], 1]);
  return (
    <svg className="tt-links" viewBox={`0 0 ${2 * per} 1`} preserveAspectRatio="none" aria-hidden="true">
      {lines.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />)}
    </svg>
  );
}

export default function TalentTree({
  hero, isPassive = (c) => c.pe === 'Passif', isOpen = null,
  openTag = 'Dès le début', lockTag = 'À éveiller', costLabel = () => null, extra = null, className = '',
  canAwaken = () => false, onAwaken = null, onFace = null, face: faceProp = null,
}) {
  // XP du héros qui donne le point d'éveil d'un rang : 3 XP pour le rang II, 6 XP pour le rang III (4 et 7 pour Elyth).
  const XP_FOR_RANK = { 2: tiersOf(hero)[0], 3: tiersOf(hero)[1] };
  // Héros à deux faces (Elyth) : l'arbre montre une face à la fois, celle du héros en partie par défaut.
  const twoFaced = hero.competences.some((c) => c.face);
  const [faceState, setFaceState] = useState(hero.face ?? 'jour');
  const face = faceProp ?? faceState;
  // En basculant, la fiche montre la première compétence de base de la nouvelle face.
  const pickFace = (f) => {
    setFaceState(f); onFace?.(f);
    const first = hero.competences.findIndex((c) => c.face === f);
    if (first >= 0) setFocus(`s${first}`);
  };
  const start = initialUnlocked(hero.competences);
  const opened = isOpen ?? ((i) => start.includes(i));
  const skill = (c, i) => {
    const def = skillDef(hero, i);
    const category = skillCategory(def);
    const style = CATEGORY_STYLE[category] ?? CATEGORY_STYLE.buff;
    // Passif de rang II ou III (Âme de l'ours de Malfuri) : à éveiller comme une compétence, il se range à son rang.
    const late = isPassive(c, i) && c.rang > 1;
    const passive = isPassive(c, i) && !late;
    const open = passive || opened(i);
    // Coût non chiffré (Pillage de Korso : celui de la compétence volée) : affiché en toutes lettres.
    const label = passive ? null : late ? 'Passif' : costLabel(c, i) ?? (Number.isNaN(parseInt(c.pe, 10)) ? 'Coût du butin' : null);
    return {
      key: `s${i}`, i, def, c, nom: c.nom, text: c.description, url: skillIconUrl(hero, i), category, color: style.bg, passive, round: late, // passif à éveiller : rangé à son rang, mais rond comme un passif
      rank: passive ? 0 : skillRank(c), cost: passive || label ? null : parseInt(c.pe, 10) || null, costLabel: label, open,
      // Passif sans autre catégorie (Sang-froid) : un seul badge « Passif », pas deux.
      tags: passive ? [{ label: 'Passif', cls: 'rank' }, ...(style.label === 'Passif' ? [] : [{ label: style.label, color: style.bg }])] : [
        { label: `Rang ${RANK_LABEL[skillRank(c) - 1]}`, cls: 'rank' }, { label: style.label, color: style.bg },
        open ? { label: openTag, cls: 'open' } : { label: lockTag, cls: 'lock' },
      ],
    };
  };
  const allNodes = [
    ...innatePassives(hero).map((p) => ({
      key: p.id, nom: p.nom, text: p.description, url: innateIconUrl(hero, p), glyph: p.glyph, category: 'passive', passive: true,
      rank: 0, cost: null, open: true, innate: p, tags: [{ label: p.role ? `Rôle · ${hero.role}` : 'Inné', cls: 'rank' }],
    })),
    ...hero.competences.map((c, i) => skill(c, i)),
  ];
  const nodes = twoFaced ? allNodes.filter((n) => !n.c?.face || n.c.face === face) : allNodes;
  // Sur mobile, pas de survol : la fiche d'une compétence s'ouvre d'un toucher (et se referme d'un second), rien
  // n'est ouvert d'office.
  const mobile = useIsMobile();
  const [focus, setFocus] = useState(mobile ? null : nodes.find((n) => n.rank === 1)?.key ?? nodes[0]?.key);
  const cur = mobile ? nodes.find((n) => n.key === focus) : nodes.find((n) => n.key === focus) ?? nodes[0];
  const handlers = (key) => (mobile
    ? { onClick: () => setFocus((f) => (f === key ? null : key)) }
    : { onMouseEnter: () => setFocus(key), onFocus: () => setFocus(key), onClick: () => setFocus(key) });
  // Éveil en deux clics : le premier arme la compétence (et montre sa fiche), le second l'éveille.
  const [armed, setArmed] = useState(null);
  const awakenable = (n) => !!onAwaken && !n.open && !n.passive && n.i != null && canAwaken(n.i);
  const awaken = (n) => {
    if (armed === n.key) { setArmed(null); onAwaken(n.i); } else { setArmed(n.key); setFocus(n.key); }
  };
  const rows = [0, 1, 2, 3].map((rank) => ({ rank, list: nodes.filter((n) => n.rank === rank) })).filter((r) => r.list.length);
  const frames = talentFrames(hero);
  const frameVars = {
    ...(frames.losange && { '--frame-losange': `url("${frames.losange}")` }),
  };
  return (
    <div className={`tt ${frames.losange ? 'faction-frames' : ''} ${twoFaced ? `two-faced face-${face}` : ''} ${className}`} style={frameVars}>
      {twoFaced && !faceProp && <FaceSwitch hero={hero} face={face} onPick={pickFace} />}
      <div className="tt-rows">
        {rows.map(({ rank, list }) => (
          // Plus de trois passifs : sur deux lignes, le mot « Passifs » centré entre les deux.
          <div key={rank} className={`tt-row ${rank ? '' : 'passives'} ${!rank && list.length > 3 ? 'wrap' : ''}`} style={!rank && list.length > 3 ? { '--per': Math.max(3, Math.ceil(list.length / 2)) } : undefined}>
            <span className="tt-rank">
              <b>{rank ? RANK_LABEL[rank - 1] : '✦'}</b><small>{rank ? RANK_NAME[rank - 1] : 'Passifs'}</small>
            </span>
            <div className="tt-nodes">
              {!rank && list.length > 3 && <PassiveLinks n={list.length} />}
              {list.map((n, at) => {
                const aw = awakenable(n), isArmed = aw && armed === n.key;
                // Passifs sur deux lignes, trois au moins en haut : la ligne du bas, plus courte, est centrée sous l'autre.
                const per = Math.max(3, Math.ceil(list.length / 2));
                const shift = !rank && list.length > 3 && at === per ? { gridColumnStart: 1 + 2 * per - list.length } : null;
                return (
                <button key={n.key} type="button"
                  className={`tt-node ${n.passive || n.round ? 'passive' : ''} ${n.open ? 'open' : 'locked'} ${cur?.key === n.key ? 'on' : ''} ${aw ? 'awakenable' : ''} ${isArmed ? 'armed' : ''}`}
                  style={{ '--tag': n.color, ...shift }} aria-label={aw ? `${isArmed ? 'Confirmer l\'éveil de' : 'Éveiller'} ${n.nom}` : n.nom}
                  aria-pressed={cur?.key === n.key}
                  {...handlers(n.key)} {...(aw && { onClick: () => awaken(n) })}>
                  <span className="tt-gem"><SkillIcon url={n.url} category={n.category} glyph={n.glyph} size={34} title="" /></span>
                  {aw && <span className="tt-awaken-star" aria-hidden="true">✦</span>}
                  {aw && <span className="tt-awaken-cta" aria-hidden="true">{isArmed ? 'Confirmer' : 'Éveiller'}</span>}
                  {!aw && !n.open && XP_FOR_RANK[n.rank] && (
                    <em className="tt-xp" title={`S'éveille au palier de ${XP_FOR_RANK[n.rank]} XP du héros`}>
                      <StatIcon stat="xp" size={14} />{XP_FOR_RANK[n.rank]}
                    </em>
                  )}
                  {!aw && !n.open && <span className="tt-lock"><LockIcon size={12} /></span>}
                </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {cur && (
        <div className="tt-detail with-art" key={cur.key} aria-live="polite" style={{ '--cat': cur.color ?? '#946a0c' }}>
          <div className="tt-body">
          <div className="tt-head">
            <SkillIcon url={cur.url} category={cur.category} glyph={cur.glyph} size={46} title="" />
            <div>
              <b>
                {cur.nom}
                {cur.costLabel && <em className="tt-price label">{cur.costLabel}</em>}
              </b>
              <span className="tt-tags">
                {cur.tags.map((t) => (
                  <i key={t.label} className={t.cls ?? ''} style={t.color ? { '--tag': t.color } : undefined}>
                    {t.cls === 'lock' && <LockIcon size={11} />}{t.cls === 'lock' ? ` ${t.label}` : t.label}
                  </i>
                ))}
                {/* Coût : un badge comme les autres, à la couleur des PE (or), avec l'éclair. */}
                {cur.cost != null && (
                  <i className="pe" title={`Coûte ${cur.cost} point${cur.cost > 1 ? 's' : ''} d'énergie (PE) à chaque utilisation`}>
                    <svg viewBox="0 0 12 16" width="8" height="11" aria-hidden="true"><path d="M7.500 0 0 9h4.500L3.500 16 12 6.500H7z" fill="currentColor" /></svg>
                    {cur.cost} PE
                  </i>
                )}
                {!cur.open && XP_FOR_RANK[cur.rank] && (
                  <i className="xp" title="Palier d'XP du héros qui donne le point d'éveil">
                    <StatIcon stat="xp" size={12} />{XP_FOR_RANK[cur.rank]} XP
                  </i>
                )}
                {/* Précision de règle : un badge discret après les autres ; l'encadré s'ouvre au survol ou au focus. */}
                {cur.def?.note && (
                  <i className="rule" tabIndex={0} aria-label={`Règle : ${cur.def.note}`}>
                    <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500z" />
                      <path d="M12 6.500V19.500M6.500 9h2.500M6.500 12.500h2.500M15 9h2.500M15 12.500h2.500" />
                    </svg>
                    Règle
                    <span className="tt-rule-pop" role="tooltip">
                      <b>Règle</b>
                      {cur.def.note}
                    </span>
                  </i>
                )}
              </span>
            </div>
          </div>
          <p><RichText text={cur.text} /></p>
          {extra?.(cur, awakenable(cur) ? { armed: armed === cur.key, click: () => awaken(cur) } : null)}
          </div>
        </div>
      )}
    </div>
  );
}
