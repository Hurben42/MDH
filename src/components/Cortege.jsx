/**
 * Cortège de Félix sur sa fiche : une bascule au-dessus de lui (comme le jour et la nuit d'Elyth), lui puis ses trois
 * invocations. Un clic pose la figure choisie sur le socle, et ses caractéristiques, avec sa règle dessous, s'affichent à gauche de la fiche.
 */
import { MINIONS } from '../engine/core';
import { iconUrl } from './sprites';
import { useHeroStage } from './heroStage';
import './cortege.css';

const RULES = {
  revenant: 'Jusqu\'à trois, avec Levée des morts. Il suit Félix à 2 cases ou moins. Quand il tombe, il éclate : sur 5+, Félix perd 1 PV.',
  goule: 'Une seule, avec Goule. Elle suit Félix à 2 cases ou moins et frappe avec lui.',
  charnier: 'Avec Charnier : les autres invocations éclatent. Il marche de 4 cases où il veut. À 1 case de Félix, il prend à sa place les dégâts des ennemis.',
};

/** La bascule, calée sur la scène de Félix : elle ne bouge pas quand la figure du socle change de taille. */
export function CortegeSwitch({ hero, kind, onPick }) {
  const { style } = useHeroStage(hero);
  const fixed = { '--hh': style['--hh'], '--lift': style['--lift'], '--stw': style['--stw'] };
  // Icônes : la tête de chaque figure, recadrée dans son image (icons/necro/tete-<nom>.png).
  const entries = [[null, hero.nom, 'felix'], ...Object.entries(MINIONS).map(([k, d]) => [k, d.nom, k])];
  return (
    <>
      <div className="tt-faces over-hero ctg-switch" style={fixed} role="radiogroup" aria-label={`${hero.nom} et ses invocations`}>
        {entries.map(([k, label, who]) => (
          <button key={label} type="button" role="radio" aria-checked={kind === k} aria-label={label} title={label}
            className={`tt-face has-ico ${kind === k ? 'on' : ''}`} onClick={() => onPick(k)}>
            <img className="tt-face-ico ctg-ico" src={iconUrl(`necro/tete-${who}`)} alt="" draggable={false} />
            <span className="tt-face-name">{label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

/** La règle de l'invocation choisie, sous les caractéristiques de la fiche. Rien sans invocation choisie. */
export function CortegeRule({ kind }) {
  const m = kind ? MINIONS[kind] : null;
  if (!m) return null;
  return (
    <div className="ctg-plate" role="note">
      <b>{m.nom}</b>
      <small>{RULES[kind]}</small>
    </div>
  );
}
