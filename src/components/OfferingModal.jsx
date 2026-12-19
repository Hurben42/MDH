/**
 * Offrande au Soleil (Citadelle du Soleil, Qomirs) : à chaque fin de tour sauf la dernière.
 *   1. OfferingAnnounce : l'annonce, mise en scène comme les autres événements d'arène (l'autel du Soleil, rayons et
 *      halo). Elle passe toute seule au bout de SHOW_MS (un clic, Entrée ou Échap l'abrègent).
 *   2. OfferingTeams : dans la fenêtre de fin de tour, les deux camps côte à côte. Chacun choisit son sacrifice :
 *      le sang (puis le héros qui le verse : -2 PV, et +1D à sa prochaine attaque) ou l'énergie (-1 PE au tour
 *      suivant, sans cible). On voit ce que l'adversaire a choisi. L'offrande est obligatoire : le bouton « Prêt »
 *      d'un camp ne s'active qu'une fois la sienne faite.
 * Image : src/assets/tiles/qomirs/offrande-annonce.webp.
 */
import { useCallback, useEffect, useState } from 'react';
import { getHero, OFFERING_BLOOD } from '../engine/game';
import { factionEmblemUrl, heroImageUrl } from './sprites';
import { roleIcon, TEAM_LABEL } from '../ui/constants';
import StatIcon from './StatIcon';
import './level.css';
import './bison.css';
import './offering.css';

export const OFFERING_ART = Object.values(import.meta.glob('../assets/tiles/qomirs/offrande-annonce.{png,webp}', { eager: true, query: '?url', import: 'default' }))[0];
const SHOW_MS = 3200;
const FADE_MS = 400;

export function OfferingAnnounce({ game, onDone }) {
  const [leaving, setLeaving] = useState(false);
  const leave = useCallback(() => setLeaving(true), []);
  useEffect(() => {
    if (leaving) {
      const t = setTimeout(onDone, FADE_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(leave, SHOW_MS);
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); leave(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey, true); };
  }, [leaving, leave, onDone]);
  return (
    <div className={`lv-modal bison-modal of-modal ${leaving ? 'out' : ''}`} role="status" aria-labelledby="of-title"
      style={{ '--fade': `${FADE_MS}ms` }} onClick={leave}>
      <div className="lv-stage">
        <span className="lv-rays" />
        <span className="lv-halo" />
        {OFFERING_ART && <span className="of-art"><img src={OFFERING_ART} alt="" /></span>}
      </div>
      <div className="lv-text">
        <small>Fin du tour {game.tdj} · {game.map.nom}</small>
        <h2 id="of-title">L'offrande au Soleil</h2>
        <p>Inti réclame son dû. Avant que le soleil ne se relève, chaque camp lui offre le sang d'un héros ou son énergie.</p>
        <div className="sn-effect bonus bs-effect"><b>Le sang</b> −2 PV à un héros, qui lance +1D à sa prochaine attaque</div>
        <div className="sn-effect malus bs-effect"><b>L'énergie</b> −1 PE pour l'équipe au prochain tour</div>
      </div>
    </div>
  );
}

/**
 * Un camp. À lui de jouer : d'abord le sacrifice (deux grands boutons) ; le sang demande ensuite le héros qui le
 * verse, l'énergie part tout de suite (pas de cible). Ensuite, ce qu'il a offert ; chez l'adversaire, l'attente.
 */
function OfferingTeam({ game, team, mine, waitText, dispatch }) {
  const [blood, setBlood] = useState(false);
  const done = game.offering?.[team];
  const heroes = game.heroes.filter((h) => h.team === team && h.alive && !h.decoy && !h.minion);
  const faction = game.heroes.find((h) => h.team === team)?.faction;
  const doneHero = done?.heroId ? getHero(game, done.heroId) : null;
  const canBleed = heroes.some((h) => h.pv > OFFERING_BLOOD);
  let body;
  if (done) {
    body = (
      <div className={`of-done ${done.kind}`}>
        {doneHero ? (heroImageUrl(doneHero) ? <img src={heroImageUrl(doneHero)} alt="" draggable={false} /> : <span>{roleIcon(doneHero.role)}</span>)
          : <span className="of-done-ico"><StatIcon stat="pe" size={34} /></span>}
        <p>
          {doneHero ? <><b>Le sang de {doneHero.nom}</b><span><em>−{OFFERING_BLOOD} PV</em> · béni par Inti : <em>+1D</em> à sa prochaine attaque</span></>
            : <><b>L'énergie</b><span><em>−1 PE</em> pour l'équipe au prochain tour</span></>}
        </p>
      </div>
    );
  } else if (!mine) {
    body = <p className="of-wait">{waitText}</p>;
  } else if (!blood) {
    body = (
      <div className="of-kinds">
        <button type="button" className="of-kind sang" disabled={!canBleed} onClick={() => setBlood(true)}
          title={canBleed ? undefined : 'Aucun héros n\'a assez de PV.'}>
          <b>Le sang</b>
          <span>Un héros perd <em>{OFFERING_BLOOD} PV</em></span>
          <small>Il lance <em>+1D</em> à sa prochaine attaque</small>
        </button>
        <button type="button" className="of-kind pe" onClick={() => dispatch({ type: 'OFFER', team, kind: 'pe' })}>
          <b>L'énergie</b>
          <span>L'équipe perd <em>1 PE</em></span>
          <small>au prochain tour</small>
        </button>
      </div>
    );
  } else {
    body = (
      <>
        <p className="of-ask">Qui verse son sang ? <small>(−{OFFERING_BLOOD} PV, +1D à sa prochaine attaque)</small></p>
        <div className="of-heroes">
          {heroes.map((h) => (
            <button key={h.id} type="button" className="of-hero" disabled={h.pv <= OFFERING_BLOOD}
              title={h.pv <= OFFERING_BLOOD ? `${h.nom} n'a pas assez de PV.` : undefined}
              onClick={() => dispatch({ type: 'OFFER', team, heroId: h.id, kind: 'sang' })}>
              {heroImageUrl(h) ? <img src={heroImageUrl(h)} alt="" draggable={false} /> : <span>{roleIcon(h.role)}</span>}
              <b>{h.nom}</b>
              <small><StatIcon stat="pv" size={12} />{h.pv} → {h.pv - OFFERING_BLOOD}</small>
            </button>
          ))}
        </div>
        <button type="button" className="of-back" onClick={() => setBlood(false)}>‹ Changer de sacrifice</button>
      </>
    );
  }
  return (
    <section className={`of-team team-${team} ${done ? 'done' : ''}`}>
      <header>
        {factionEmblemUrl(faction) && <img className="cu-emblem" src={factionEmblemUrl(faction)} alt="" />}
        <b>{TEAM_LABEL[team]}</b>
        {done && <span className="of-check" aria-label="Offrande faite">✓</span>}
      </header>
      {body}
    </section>
  );
}

/** Les deux camps côte à côte, en tête de la fenêtre de fin de tour. */
export function OfferingTeams({ game, aiTeam, online, dispatch }) {
  return (
    <div className="of-block">
      <div className="of-head">
        {OFFERING_ART && <img src={OFFERING_ART} alt="" draggable={false} />}
        <div>
          <h3>L'offrande au Soleil</h3>
          <p>Chaque camp choisit son sacrifice. <b>Obligatoire</b> avant d'être prêt.</p>
        </div>
      </div>
      <div className="of-teams">
        {['A', 'B'].map((team) => (
          <OfferingTeam key={team} game={game} team={team} dispatch={dispatch}
            mine={team !== aiTeam && aiTeam !== 'both'} waitText={online ? 'Votre adversaire choisit son sacrifice…' : 'L\'IA choisit son sacrifice…'} />
        ))}
      </div>
    </div>
  );
}
