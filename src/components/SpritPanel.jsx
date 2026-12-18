/**
 * Pose des Sprits d'Alfred (Sprit errant, Pluie nécrotique) : panneau au-dessus de la barre d'actions.
 * On choisit l'élément du prochain Sprit (feu ou air, touches F / A), puis on clique une case en surbrillance ;
 * les Sprits déjà posés s'affichent dans les emplacements du bas (un clic sur l'un d'eux, ou sur le plateau, le reprend).
 * Le panneau ne bloque pas le plateau : on continue de viser pendant qu'il est ouvert.
 */
import { faceFocus, heroImageUrl, spritUrl } from './sprites';
import './spritpanel.css';

const KINDS = [
  { id: 'feu', nom: 'Sprit de feu', effet: '−1 PV', cible: 'aux ennemis autour', key: 'F', emoji: '🔥' },
  { id: 'air', nom: 'Sprit d\'air', effet: '+1 PV', cible: 'aux alliés autour', key: 'A', emoji: '💨' },
  // Sprit gardien des Nécro (src/assets/fx/sprits/sprit-pierre, sprit-boue).
  { id: 'pierre', nom: 'Sprit de pierre', effet: '+1 / −1 ARMURE', cible: 'alliés / ennemis autour', key: 'P', letter: 'P' },
  { id: 'boue', nom: 'Sprit de boue', effet: '+1 / −1 MOUV', cible: 'alliés / ennemis autour', key: 'B', letter: 'B' },
];

function SpritImage({ kind, size }) {
  const url = spritUrl(kind);
  const k = KINDS.find((x) => x.id === kind);
  return url
    ? <img src={url} alt="" draggable={false} style={{ width: size, height: size }} />
    : <span className={`sp-emoji ${k.letter ? 'sp-letter' : ''}`} style={{ fontSize: size * 0.7 }}>{k.letter ?? k.emoji}</span>;
}

export default function SpritPanel({ name, cost, iconUrl, total, kinds = ['feu', 'air'], placed, kind, onKind, onRemove, onCancel }) {
  const next = placed.length + 1;
  const many = total > 1;
  return (
    <div className="sprit-panel" role="dialog" aria-label={`${name} : pose des Sprits`}>
      <header className="sp-head">
        {iconUrl && <img className="sp-icon" src={iconUrl} alt="" draggable={false} />}
        <div className="sp-title">
          <b>{name}</b>
          <span>{cost}</span>
        </div>
        <button type="button" className="sp-cancel" onClick={onCancel} title="Annuler (Échap)">✕ <span>Annuler</span><kbd>Échap</kbd></button>
      </header>

      <p className="sp-step">
        {many ? <>Sprit <b>{next}</b> sur {total} : choisissez</> : 'Choisissez'} son élément, puis{' '}
        <b>cliquez une case en surbrillance</b>.
      </p>

      <div className="sp-kinds" role="radiogroup" aria-label="Élément du Sprit">
        {KINDS.filter((k) => kinds.includes(k.id)).map((k) => (
          <button key={k.id} type="button" role="radio" aria-checked={kind === k.id}
            className={`sp-kind kind-${k.id} ${kind === k.id ? 'on' : ''}`} onClick={() => onKind(k.id)}>
            <SpritImage kind={k.id} size={46} />
            <span className="sp-kind-text">
              <b>{k.nom}</b>
              <span><em>{k.effet}</em> {k.cible}</span>
            </span>
            <kbd>{k.key}</kbd>
          </button>
        ))}
      </div>

      {many && (
        <footer className="sp-slots">
          {Array.from({ length: total }, (_, i) => {
            const sp = placed[i];
            return sp
              ? (
                <button key={i} type="button" className={`sp-slot full kind-${sp.kind}`} onClick={() => onRemove(sp)} title="Reprendre ce Sprit">
                  <SpritImage kind={sp.kind} size={26} /><i>✕</i>
                </button>
              )
              : <span key={i} className={`sp-slot ${i === placed.length ? 'next' : ''}`}>{i + 1}</span>;
          })}
          <span className="sp-note">Ils explosent ensemble une fois les {total} posés, sur 3 × 3 cases chacun.</span>
        </footer>
      )}
      {!many && <footer className="sp-note solo">Il explose aussitôt posé, sur 3 × 3 cases autour de lui.</footer>}
    </div>
  );
}

/**
 * Ciblage en cours (compétence, corps à corps, tir, soin) : une pastille calée à droite, juste au-dessus de la barre
 * d'actions. Seulement l'icône, le nom et le coût de l'action, et le bouton « Annuler » (Échap) : aucune consigne.
 * `count` : compteur de cases déjà choisies (ex. « 1/3 ») ; `extra` : touche qui valide (ex. « Entrée ») ;
 * `onConfirm` : bouton « Lancer » (compétence à plusieurs cibles, dès la première choisie) ; `targets` : ses cibles
 * { max, heroes: [{ hero, side }], onRemove } — un médaillon par cible (visage et numéro), vide tant qu'elle manque.
 */
export function TargetPanel({ name, cost, iconUrl, glyph, prompt = null, none = false, count = null, extra = null, targets = null, onConfirm = null, confirmLabel = 'Lancer', onCancel }) {
  return (
    <div className="target-panel" role="status" aria-label={`${name} : ciblage`}>
      {iconUrl ? <img className="tp-icon" src={iconUrl} alt="" draggable={false} />
        : glyph && <span className="tp-icon tp-glyph" aria-hidden="true">{glyph}</span>}
      <b className="tp-name">{name}</b>
      {cost && <span className="tp-cost">{cost}</span>}
      {count && <span className="tp-count">{count}</span>}
      {/* Ce qu'il faut cliquer sur le plateau ; `none` : rien n'est à portée (en rouge). */}
      {prompt && <span className={`tp-prompt ${none ? 'none' : ''}`}>{prompt}</span>}
      {targets && (
        <span className="tp-picks" aria-label={`${targets.heroes.length} cible(s) sur ${targets.max}`}>
          {Array.from({ length: targets.max }, (_, i) => {
            const t = targets.heroes[i];
            if (!t) return <span key={i} className="tp-pick empty" title="Cible à choisir sur le plateau"><b>{i + 1}</b></span>;
            return (
              <button key={t.hero.id} type="button" className={`tp-pick ${t.side}`} onClick={() => targets.onRemove(t.hero.id)}
                title={`${t.hero.nom} : cliquer pour retirer cette cible`} aria-label={`Retirer ${t.hero.nom}`}>
                <span className="tp-face">{heroImageUrl(t.hero) && <img {...faceFocus(t.hero)} src={heroImageUrl(t.hero)} alt="" draggable={false} />}</span>
                <b>{i + 1}</b>
              </button>
            );
          })}
        </span>
      )}
      {extra && <kbd title="Valider">{extra}</kbd>}
      {onConfirm && <button type="button" className="tp-confirm" onClick={onConfirm} title={`${confirmLabel} (Entrée)`}>{confirmLabel}<kbd>Entrée</kbd></button>}
      <button type="button" className="tp-cancel" onClick={onCancel} title="Annuler (Échap)" aria-label="Annuler (Échap)">✕<kbd>Échap</kbd></button>
    </div>
  );
}
