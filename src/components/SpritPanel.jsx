/**
 * Pose des Sprits d'Alfred (Sprit errant, Pluie nécrotique) : panneau au-dessus de la barre d'actions.
 * On choisit l'élément du prochain Sprit (feu ou air, touches F / A), puis on clique une case en surbrillance ;
 * les Sprits déjà posés s'affichent dans les emplacements du bas (un clic sur l'un d'eux, ou sur le plateau, le reprend).
 * Le panneau ne bloque pas le plateau : on continue de viser pendant qu'il est ouvert.
 */
import { spritUrl } from './sprites';
import './spritpanel.css';

const KINDS = [
  { id: 'feu', nom: 'Sprit de feu', effet: '−1 PV', cible: 'aux ennemis autour', key: 'F', emoji: '🔥' },
  { id: 'air', nom: 'Sprit d\'air', effet: '+1 PV', cible: 'aux alliés autour', key: 'A', emoji: '💨' },
];

function SpritImage({ kind, size }) {
  const url = spritUrl(kind);
  const k = KINDS.find((x) => x.id === kind);
  return url
    ? <img src={url} alt="" draggable={false} style={{ width: size, height: size }} />
    : <span className="sp-emoji" style={{ fontSize: size * 0.7 }}>{k.emoji}</span>;
}

export default function SpritPanel({ name, cost, iconUrl, total, placed, kind, onKind, onRemove, onCancel }) {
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
        {KINDS.map((k) => (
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
 * Ciblage en cours (compétence, corps à corps, tir, soin) : même cartouche que la pose des Sprits, posé au-dessus de la
 * barre d'actions. L'icône, le nom et le coût de l'action, la consigne, et le bouton « Annuler » (Échap).
 * `extra` : touche de plus à rappeler (ex. « Entrée pour creuser »).
 */
export function TargetPanel({ name, cost, iconUrl, glyph, text, extra = null, onCancel }) {
  // Une pastille fine sur une ligne (icône, nom, coût, consigne, Annuler) : elle cache le moins possible du plateau.
  return (
    <div className="target-panel" role="status" aria-label={`${name} : ciblage`}>
      {iconUrl ? <img className="tp-icon" src={iconUrl} alt="" draggable={false} />
        : glyph && <span className="tp-icon tp-glyph" aria-hidden="true">{glyph}</span>}
      <b className="tp-name">{name}</b>
      {cost && <span className="tp-cost">{cost}</span>}
      <span className="tp-step">{text}{extra && <> <kbd>{extra}</kbd></>}</span>
      <button type="button" className="tp-cancel" onClick={onCancel} title="Annuler (Échap)" aria-label="Annuler (Échap)">✕<kbd>Échap</kbd></button>
    </div>
  );
}
