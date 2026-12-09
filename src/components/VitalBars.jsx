import { hpVars } from '../ui/health';

/**
 * Barres de vie et d'armure d'un héros, le même dessin partout (cartes d'équipe, barre d'action) : deux barres de même
 * hauteur, la vie colorée selon la part restante (ui/health.js), l'armure en bleu acier.
 * Sans armure, la seconde ligne reste à sa place mais vide : une rainure gravée « Sans armure », pour que tous les héros
 * aient la même silhouette.
 */
export default function VitalBars({ hero, className = '' }) {
  const { PV, ARM } = hero.stats;
  const pct = (v, m) => `${m > 0 ? Math.max(0, Math.min(100, (v / m) * 100)) : 0}%`;
  return (
    <span className={`vbars ${className}`}>
      <span className="vbar pv" style={hpVars(hero.pv, PV)} role="meter" aria-label="Points de vie"
        aria-valuenow={hero.pv} aria-valuemin={0} aria-valuemax={PV} title={`Points de vie : ${hero.pv} / ${PV}`}>
        <i style={{ width: pct(hero.pv, PV) }} />
        <b>{hero.pv}<small>/{PV}</small> <em>PV</em></b>
      </span>
      {ARM > 0 ? (
        <span className="vbar arm" role="meter" aria-label="Armure" aria-valuenow={hero.arm} aria-valuemin={0} aria-valuemax={ARM}
          title={`Armure : ${hero.arm} / ${ARM} (absorbe les dégâts avant les PV)`}>
          <i style={{ width: pct(hero.arm, ARM) }} />
          <b>{hero.arm}<small>/{ARM}</small> <em>Armure</em></b>
        </span>
      ) : (
        <span className="vbar none" title="Ce héros n'a pas d'armure : les dégâts vont directement sur ses PV."><b><em>Sans armure</em></b></span>
      )}
    </span>
  );
}
