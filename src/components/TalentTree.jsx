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
 *   - canAwaken(i) / onAwaken(i) : compétence verrouillée qu'un point d'éveil peut débloquer maintenant. Comme dans la
 *     barre d'action : anneau violet qui pulse, un clic arme (« Confirmer »), un second clic éveille.
 * Le cadre losange peut être propre à la faction (talentFrames dans sprites.js) ; les passifs gardent le rond doré.
 */
import { useState } from 'react';
import { useIsMobile } from '../ui/useMobile';
import { CATEGORY_STYLE, skillCategory } from '../ui/heroUi';
import { initialUnlocked, skillRank, RANK_LABEL, XP_TIERS } from '../engine/ranks';
import { skillDef } from '../engine/game';
import { innatePassives } from '../engine/skillDefs';
import { innateIconUrl, skillIconUrl, talentFrames } from './sprites';
import SkillIcon from './SkillIcon';
import GameIcon, { LockIcon } from './GameIcon';
import { RichText } from './Hud';
import StatIcon from './StatIcon';
import './talents.css';

const RANK_NAME = ['De base', 'Avancé', 'Ultime'];
/** XP du héros qui donne le point d'éveil d'un rang : 3 XP pour le rang II, 6 XP pour le rang III (ranks.js). */
const XP_FOR_RANK = { 2: XP_TIERS[0], 3: XP_TIERS[1] };

export default function TalentTree({
  hero, isPassive = (c) => c.pe === 'Passif', isOpen = null,
  openTag = 'Dès le début', lockTag = 'À éveiller', costLabel = () => null, extra = null, className = '',
  canAwaken = () => false, onAwaken = null,
}) {
  const start = initialUnlocked(hero.competences);
  const opened = isOpen ?? ((i) => start.includes(i));
  const skill = (c, i) => {
    const def = skillDef(hero, i);
    const category = skillCategory(def);
    const style = CATEGORY_STYLE[category] ?? CATEGORY_STYLE.buff;
    const passive = isPassive(c, i);
    const open = passive || opened(i);
    const label = passive ? null : costLabel(c, i);
    return {
      key: `s${i}`, i, def, c, nom: c.nom, text: c.description, url: skillIconUrl(hero, i), category, color: style.bg, passive,
      rank: passive ? 0 : skillRank(c), cost: passive || label ? null : parseInt(c.pe, 10) || null, costLabel: label, open,
      tags: passive ? [{ label: 'Passif', cls: 'rank' }, { label: style.label, color: style.bg }] : [
        { label: `Rang ${RANK_LABEL[skillRank(c) - 1]}`, cls: 'rank' }, { label: style.label, color: style.bg },
        open ? { label: openTag, cls: 'open' } : { label: lockTag, cls: 'lock' },
      ],
    };
  };
  const nodes = [
    ...innatePassives(hero).map((p) => ({
      key: p.id, nom: p.nom, text: p.description, url: innateIconUrl(hero, p), glyph: p.glyph, category: 'passive', passive: true,
      rank: 0, cost: null, open: true, innate: p, tags: [{ label: p.role ? `Rôle · ${hero.role}` : 'Inné', cls: 'rank' }],
    })),
    ...hero.competences.map((c, i) => skill(c, i)),
  ];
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
    <div className={`tt ${frames.losange ? 'faction-frames' : ''} ${className}`} style={frameVars}>
      <div className="tt-rows">
        {rows.map(({ rank, list }) => (
          <div key={rank} className={`tt-row ${rank ? '' : 'passives'}`}>
            <span className="tt-rank">
              <b>{rank ? RANK_LABEL[rank - 1] : '✦'}</b><small>{rank ? RANK_NAME[rank - 1] : 'Passifs'}</small>
            </span>
            <div className="tt-nodes">
              {list.map((n) => {
                const aw = awakenable(n), isArmed = aw && armed === n.key;
                return (
                <button key={n.key} type="button"
                  className={`tt-node ${n.passive ? 'passive' : ''} ${n.open ? 'open' : 'locked'} ${cur?.key === n.key ? 'on' : ''} ${aw ? 'awakenable' : ''} ${isArmed ? 'armed' : ''}`}
                  style={{ '--tag': n.color }} aria-label={aw ? `${isArmed ? 'Confirmer l\'éveil de' : 'Éveiller'} ${n.nom}` : n.nom}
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
                {cur.cost != null && (
                  <em className="tt-pe" title={`Coûte ${cur.cost} point${cur.cost > 1 ? 's' : ''} d'énergie (PE) à chaque utilisation`}>
                    <GameIcon name="stats/pe" size={16} fallback="⚡" /><span className="tt-pe-n">{cur.cost}</span> PE
                  </em>
                )}
                {cur.costLabel && <em className="tt-price label">{cur.costLabel}</em>}
              </b>
              <span className="tt-tags">
                {cur.tags.map((t) => (
                  <i key={t.label} className={t.cls ?? ''} style={t.color ? { '--tag': t.color } : undefined}>
                    {t.cls === 'lock' && <LockIcon size={11} />}{t.cls === 'lock' ? ` ${t.label}` : t.label}
                  </i>
                ))}
                {!cur.open && XP_FOR_RANK[cur.rank] && (
                  <i className="xp" title="Palier d'XP du héros qui donne le point d'éveil">
                    <StatIcon stat="xp" size={12} />{XP_FOR_RANK[cur.rank]} XP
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
