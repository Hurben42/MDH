/**
 * Fin de partie :
 *  - l'illustration de la victoire (un héros triomphant, tirée au sort parmi src/assets/ui/victoire-*), le titre sur
 *    son ruban, et l'emblème de la faction gagnante en médaillon par-dessus ;
 *  - le face-à-face des deux camps (vainqueur en avant) ;
 *  - le MVP de la partie et les distinctions (gameAwards du moteur) ;
 *  - les statistiques détaillées par héros, sur demande ;
 *  - contre l'IA, les hauts faits que ce duel vient de débloquer (`feats` : leurs identifiants).
 * Égalité : pas d'illustration ni de médaillon.
 */
import { useState } from 'react';
import { gameAwards, roundSummary, teamHeroes } from '../engine/game';
import { FACTIONS_INFO } from '../data/factionsInfo';
import { TEAM_LABEL } from '../ui/constants';
import { faceFocus, factionBgUrl, factionEmblemUrl, heroImageUrl } from './sprites';
import { featById } from '../ui/feats';
import { BestHero, StatsTable } from './RoundModal';
import GameIcon from './GameIcon';
import StatIcon from './StatIcon';
import ScoreBoard from './ScoreBoard';
import './victory.css';

const ARTS = Object.values(import.meta.glob('../assets/ui/victoire-*.{png,webp,jpg}', { eager: true, query: '?url', import: 'default' }));

const factionName = (f) => FACTIONS_INFO[f]?.nom ?? f;

/** Lignes du face-à-face : icône, libellé, valeur tirée du bilan de l'équipe. */
const TEAM_ROWS = [
  [<StatIcon stat="att" size={16} />, 'Dégâts infligés', (t) => t.totals.dealt],
  [<GameIcon name="ui/ko" size={16} fallback="☠" />, 'Ennemis à terre', (t) => t.totals.kills],
  [<GameIcon name="ui/soin" size={16} fallback="✚" />, 'PV soignés', (t) => t.totals.healed],
  [<StatIcon stat="sort" size={16} />, 'Compétences', (t) => t.totals.skills],
  [<GameIcon name="ui/orbe" size={16} fallback="◆" />, 'Orbes', (t) => t.orbs],
  [<StatIcon stat="xp" size={16} />, 'XP', (t) => t.totals.xp],
];

/** Un camp : emblème, faction, héros debout (portraits, grisés s'ils sont tombés) et ses chiffres. */
function TeamSide({ side, winner }) {
  const bg = factionBgUrl({ faction: side.faction });
  const emblem = factionEmblemUrl(side.faction);
  const state = !winner ? '' : side.team === winner ? 'won' : 'lost';
  return (
    <section className={`vic-side team-${side.team} ${state} ${bg ? 'has-bg' : ''}`}
      style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      {state === 'won' && <span className="vic-side-ribbon">Vainqueur</span>}
      <header>
        {emblem && <img className="vic-side-emblem" src={emblem} alt="" />}
        <div className="vic-side-name">
          <b>{TEAM_LABEL[side.team]}</b>
          <small>{factionName(side.faction)}</small>
        </div>
        <div className="vic-faces" title={`${side.standing} héros debout sur ${side.heroes.length}`}>
          {side.heroes.map((h) => (
            <span key={h.id} className={`vic-face ${h.alive ? '' : 'ko'}`} title={`${h.nom}${h.alive ? '' : ' (K.O.)'}`}>
              {heroImageUrl(h) ? <img {...faceFocus(h)} src={heroImageUrl(h)} alt={h.nom} /> : h.nom[0]}
            </span>
          ))}
          <em>{side.standing}/{side.heroes.length}</em>
        </div>
      </header>
      <dl>
        {TEAM_ROWS.map(([icon, label, value]) => (
          <div key={label}><dt>{icon}{label}</dt><dd>{value(side)}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export default function VictoryModal({ game, onExit, feats = [] }) {
  // Tirée une fois à l'ouverture : l'image ne change pas tant que la fenêtre reste affichée.
  const [art] = useState(() => (game.winner && ARTS.length ? ARTS[Math.floor(Math.random() * ARTS.length)] : null));
  // Onglets du bilan : les points (ouvert d'abord), les héros (MVP, distinctions, camps), les statistiques détaillées.
  const [tab, setTab] = useState('points');
  const TABS = [
    { id: 'points', label: game.endReason === 'points' ? 'Décompte des points' : 'Points' },
    { id: 'heroes', label: 'Héros et camps' },
    { id: 'stats', label: 'Statistiques détaillées' },
  ];
  const summary = roundSummary(game);
  const { mvp, awards } = gameAwards(game);
  // Les titres du MVP s'affichent sur sa carte ; la liste ne garde que ceux des autres héros.
  const mvpTitles = awards.filter((a) => a.hero.id === mvp?.hero.id);
  const otherAwards = awards.filter((a) => a.hero.id !== mvp?.hero.id);
  const sides = ['A', 'B'].map((team) => {
    const heroes = teamHeroes(game, team);
    return {
      team, heroes, faction: heroes[0]?.faction, totals: summary.teams[team],
      standing: heroes.filter((h) => h.alive).length, orbs: game.orbs[team] ?? 0,
    };
  });
  const champion = sides.find((sd) => sd.team === game.winner);
  const emblem = champion && factionEmblemUrl(champion.faction);
  const label = TEAM_LABEL[game.winner] ?? '';
  // « Victoire du Joueur 1 », « Victoire de l'IA », « Victoire de <pseudo> ».
  const of = label.startsWith('IA') ? 'de l\'' : /^Joueur\b/.test(label) ? 'du ' : /^[AEIOUYÉÈÊH]/i.test(label) ? 'd\'' : 'de ';
  const title = game.winner ? `Victoire ${of}${label} !` : 'Égalité';

  return (
    <div className="modal-back">
      <div className={`victory-box ${game.winner ? `team-${game.winner}` : ''} ${tab === 'stats' ? 'with-details' : ''}`}
        role="dialog" aria-modal="true" aria-labelledby="victory-title">
        <header className={`vic-art ${art ? 'has-art' : ''}`} style={art ? { '--vic-art': `url("${art}")` } : undefined}>
          {/* Gloire du vainqueur : une ellipse dorée qui pulse autour du héros. */}
          <span className="vic-glory" aria-hidden="true"><i className="vg-ellipse" /></span>
          <div className="vic-banner"><h2 id="victory-title">{title}</h2></div>
          {/* Faction gagnante : médaillon et nom, posés dans le bas de l'illustration. */}
          {champion && (
            <div className="vic-crest">
              <span className="vic-crest-medal">{emblem ? <img src={emblem} alt="" /> : FACTIONS_INFO[champion.faction]?.icon}</span>
              <div>
                <b className="vic-crest-name">{factionName(champion.faction)}</b>
                <small>{game.endReason === 'points' ? `l'emporte aux points au tour ${game.tdj}` : `triomphe au tour ${game.tdj}`}</small>
              </div>
            </div>
          )}
          {!champion && <p className="vic-turn">Partie terminée au tour {game.tdj}{game.endReason === 'points' ? ' : égalité parfaite aux points' : ''}.</p>}
        </header>

        <nav className="vic-tabs" role="tablist" aria-label="Bilan de la partie">
          {TABS.map((x) => (
            <button key={x.id} type="button" role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'on' : ''}
              onClick={() => setTab(x.id)}>
              {x.label}
            </button>
          ))}
        </nav>

        {/* Un onglet à la fois, sans défilement. */}
        <div className="vic-panel" role="tabpanel">
          {tab === 'points' && <ScoreBoard game={game} versus big title={game.endReason === 'points' ? 'Décompte des points' : 'Points'} />}
          {tab === 'stats' && (
            <div className="vic-details">
              <StatsTable game={game} summary={summary} />
            </div>
          )}
          {tab === 'heroes' && (
            <div className="vic-body">
              <div className="vic-heroes">
                {mvp && (
                  <BestHero hero={mvp.hero} stats={mvp.stats} ribbon="★ MVP de la partie ★">
                    {mvpTitles.length > 0 && (
                      <p className="vic-mvp-titles">{mvpTitles.map((a) => <span key={a.key}>{a.label}</span>)}</p>
                    )}
                  </BestHero>
                )}
                {otherAwards.length > 0 && (
                  <ul className="vic-awards">
                    {otherAwards.map((a) => (
                      <li key={a.key} className={`team-${a.hero.team}`}>
                        <span className="vic-award-title">{a.label}</span>
                        <b className="vic-award-hero">{a.hero.nom}</b>
                        <span className="vic-award-value"><em>{a.value}</em> {a.detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="vic-sides">
                {sides.map((side) => <TeamSide key={side.team} side={side} winner={game.winner} />)}
              </div>
            </div>
          )}
        </div>

        <footer className="vic-foot">
          <NewFeats ids={feats} />
          <button type="button" className="btn primary vic-again" onClick={onExit}>Terminé</button>
        </footer>
      </div>
    </div>
  );
}

/** Hauts faits débloqués par ce duel : un bandeau par haut fait (icône peinte, nom, XP), qui apparaissent l'un après l'autre. */
function NewFeats({ ids }) {
  const list = ids.map(featById).filter(Boolean);
  if (!list.length) return null;
  return (
    <ul className="vic-feats" aria-label="Hauts faits débloqués">
      {list.map((f, i) => {
        const emblem = f.faction && factionEmblemUrl(f.faction);
        return (
          <li key={f.id} style={{ '--i': i }}>
            <span className="vf-ico">
              <GameIcon name={`hauts-faits/${f.id}`} size={44} fallback={emblem ? <img src={emblem} alt="" draggable={false} /> : '★'} />
            </span>
            <span className="vf-text"><small>Haut fait débloqué</small><b>{f.name}</b><em>{f.desc}</em></span>
            {f.xp > 0 && <span className="vf-xp">+{f.xp} XP</span>}
          </li>
        );
      })}
    </ul>
  );
}
