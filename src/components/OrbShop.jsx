/**
 * Échange d'orbes : l'équipe dont c'est le tour convertit ses orbes (ORB_SHOP du moteur).
 *
 * Deux temps : l'étal (une échoppe par échange, prix affiché) puis, quand on en choisit une, l'étal se ferme et une
 * fenêtre de confirmation s'ouvre (choix du héros pour +1 XP, de la caractéristique pour le bonus d'équipe).
 * La confirmation ne se ferme que par ses boutons : « Annuler » (rien n'est acheté) ou « Payer ».
 */
import { useState } from 'react';
import { ORB_SHOP, orbOffers, teamHeroes } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import { nextTier, pointUsable, tierMaxRank } from '../engine/ranks';
import { roleIcon } from '../ui/constants';
import { factionBgUrl, heroImageUrl } from './sprites';
import GameIcon from './GameIcon';
import StatIcon from './StatIcon';
import './orbshop.css';

/** Illustration d'en-tête (docs/prompts-echange-orbes.md) ; sans elle, un décor dessiné en CSS la remplace. */
const ART = Object.values(import.meta.glob('../assets/ui/orb-shop.{png,webp,jpg}', { eager: true, query: '?url', import: 'default' }))[0];

/** Icône de chaque échange, et libellé de chaque choix du bonus d'équipe. */
const OFFER_ICON = { xp: 'xp', pe: 'pe', bonus: 'att', elite: 'sort' };
const CHOICE_LABEL = { ATT: 'Attaque', DIST: 'Portée', TIR: 'Tir', MOUV: 'Mouvement' };

const Orb = ({ size = 18 }) => <GameIcon name="ui/orbe" size={size} fallback="◆" />;
const orbWord = (n) => `orbe${n > 1 ? 's' : ''}`;

export default function OrbShop({ game, team, dispatch, onClose }) {
  const [deal, setDeal] = useState(null); // échange choisi sur l'étal : la confirmation remplace l'étal
  const offers = orbOffers(game, team);
  const orbs = game.orbs[team] ?? 0;

  if (deal) {
    return (
      <ConfirmDeal game={game} team={team} offerKey={deal} orbs={orbs}
        onCancel={onClose}
        onConfirm={(choice) => { dispatch({ type: 'SPEND_ORBS', offer: deal, ...choice }); onClose(); }} />
    );
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <div className={`orb-shop team-${team}`} role="dialog" aria-modal="true" aria-labelledby="orb-title" onClick={(e) => e.stopPropagation()}>
        <header className={`os-art ${ART ? 'has-art' : ''}`} style={ART ? { '--orb-art': `url("${ART}")` } : undefined}>
          {!ART && <span className="os-art-orb" aria-hidden />}
          <div className="os-banner"><h2 id="orb-title">Échange d'orbes</h2></div>
          <button type="button" className="orb-close" onClick={onClose} aria-label="Fermer">×</button>
        </header>
        <p className="orb-purse">
          {TEAM_LABEL[team]} · <Orb size={22} /> <b>{orbs}</b> {orbWord(orbs)}
        </p>
        <ul className="os-stalls">
          {Object.entries(ORB_SHOP).map(([key, o]) => {
            const missing = o.cost - orbs;
            return (
              <li key={key}>
                <button type="button" className={`os-stall ${offers[key] ? '' : 'off'}`} disabled={!offers[key]} onClick={() => setDeal(key)}>
                  <span className="os-awning" aria-hidden />
                  <span className="os-icon"><StatIcon stat={OFFER_ICON[key]} size={52} /></span>
                  <b className="os-label">{o.label}</b>
                  <small className="os-detail">{o.detail}</small>
                  <span className="os-price"><Orb /> {o.cost}</span>
                  <span className="os-missing">{missing > 0 ? `Il manque ${missing} ${orbWord(missing)}` : 'Choisir'}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="orb-note">Les bonus valent pour toute l'équipe jusqu'à la fin du tour de jeu. Un TIR en plus ne sert qu'aux héros qui tirent.</p>
      </div>
    </div>
  );
}

/** Fenêtre de confirmation d'un échange, avec le choix du héros ou de la caractéristique quand il y en a un. */
function ConfirmDeal({ game, team, offerKey, orbs, onCancel, onConfirm }) {
  const o = ORB_SHOP[offerKey];
  const [heroId, setHeroId] = useState(null);
  const [stat, setStat] = useState(null);
  const heroes = teamHeroes(game, team).filter((h) => h.alive);
  const ready = offerKey === 'xp' ? !!heroId : offerKey === 'bonus' ? !!stat : true;
  const left = orbs - o.cost;
  const confirm = () => ready && onConfirm(offerKey === 'xp' ? { heroId } : offerKey === 'bonus' ? { stat } : {});

  return (
    <div className="modal-back">
      <div className={`os-confirm team-${team}`} role="dialog" aria-modal="true" aria-labelledby="os-confirm-title" onClick={(e) => e.stopPropagation()}>
        <span className="os-rays" aria-hidden />
        <small className="os-kicker">Confirmer l'échange</small>
        <h2 id="os-confirm-title">{o.label}</h2>
        <div className="os-relic"><StatIcon stat={OFFER_ICON[offerKey]} size={84} /></div>
        <p className="os-confirm-detail">{o.detail}</p>

        {offerKey === 'xp' && (
          <div className="os-choices" role="radiogroup" aria-label="Héros qui reçoit l'XP">
            {heroes.map((h) => <XpHeroCard key={h.id} hero={h} on={heroId === h.id} onPick={() => setHeroId(h.id)} />)}
          </div>
        )}
        {offerKey === 'bonus' && (
          <div className="os-choices" role="radiogroup" aria-label="Bonus d'équipe">
            {Object.entries(o.choices).map(([k, v]) => (
              <button key={k} type="button" role="radio" aria-checked={stat === k}
                className={`orb-stat ${stat === k ? 'on' : ''}`} onClick={() => setStat(k)}>
                <StatIcon stat={k} size={28} /><span>+{v} {k}</span><small>{CHOICE_LABEL[k]}</small>
              </button>
            ))}
          </div>
        )}

        <p className="os-bill">
          <Orb size={20} /> <b>{o.cost}</b> {orbWord(o.cost)} · il vous en restera <b>{left}</b>
        </p>
        <div className="os-actions">
          <button type="button" className="os-back" onClick={onCancel}>Annuler</button>
          <button type="button" className="os-pay" disabled={!ready} onClick={confirm}>
            {ready ? <>Payer <Orb /> {o.cost}</> : offerKey === 'xp' ? 'Choisissez un héros' : 'Choisissez un bonus'}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Carte d'un héros pour recevoir +1 XP : buste sur le décor de sa faction, nom, rôle, et son XP actuelle
 * avec ce que le point ajouté donnera (palier d'éveil atteint ou non).
 */
function XpHeroCard({ hero, on, onPick }) {
  const art = heroImageUrl(hero), bg = factionBgUrl(hero);
  const next = nextTier(hero.xp, hero);
  // Le palier ne donne un point que si une compétence verrouillée est à sa portée (pas de rang II : rien à 3 XP).
  const tier = next != null && hero.xp + 1 >= next && pointUsable(hero, tierMaxRank(next));
  return (
    <button type="button" role="radio" aria-checked={on} onClick={onPick}
      className={`os-hero team-${hero.team} ${on ? 'on' : ''} ${bg ? 'has-bg' : ''} ${next == null ? 'maxed' : ''}`}
      title={next == null ? `${hero.nom} a déjà tout éveillé : ce point d'XP ne lui apportera rien.` : undefined}
      style={bg ? { '--faction-bg': `url("${bg}")` } : undefined}>
      <span className="os-hero-art">
        {art ? <img src={art} alt="" draggable={false} /> : <span className="os-hero-glyph">{roleIcon(hero.role)}</span>}
      </span>
      <b className="os-hero-name">{hero.nom}</b>
      {hero.role && <small className="os-hero-role">{hero.role}</small>}
      <span className="os-hero-xp">
        <StatIcon stat="xp" size={15} /> {hero.xp} → <b>{hero.xp + 1}</b> XP
      </span>
      <span className={`os-hero-next ${tier ? 'tier' : ''}`}>
        {next == null ? 'Tout est éveillé' : tier ? '✦ Point d\'éveil !' : `Palier à ${next} XP`}
      </span>
      {/* Maîtrise atteinte : la carte est grisée et barrée d'un bandeau, ce point ne servirait à rien. */}
      {next == null && <span className="os-hero-stamp" aria-hidden="true">Maîtrise atteinte</span>}
    </button>
  );
}
