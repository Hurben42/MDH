/**
 * Schémas du Livre des règles (vus de dessus, à plat : plus lisibles que le plateau isométrique).
 * Chaque schéma est un SVG aux couleurs du parchemin ; les icônes sont celles du jeu.
 */
import { XP_TIERS } from '../engine/ranks.js';
import { BANNER_MAX_MOVE, LAST_TDJ, PLANT_COST, TEAM_PE } from '../engine/game.js';
import { iconUrl, statIconUrl, actionIconUrl } from './sprites';

const INK = '#3a2816', LINE = 'rgba(90, 60, 30, .45)', BLUE = '#3b82f6', RED = '#dc2626', GOLD = '#c98a12', GREEN = '#3f8f4f';

/** Petite grille vue de dessus : `cell(x, y)` → { fill, mark, label, color } ou null. */
function Grid({ n = 7, size = 30, cell, children, w }) {
  const W = w ?? n * size;
  return (
    <svg viewBox={`-2 -2 ${W + 4} ${n * size + 4}`} width={W + 4} className="rf-grid" role="img">
      {Array.from({ length: n * n }, (_, i) => {
        const x = i % n, y = Math.floor(i / n), c = cell(x, y) ?? {};
        return (
          <g key={i} transform={`translate(${x * size} ${y * size})`}>
            <rect width={size} height={size} fill={c.fill ?? 'rgba(255, 250, 235, .55)'} stroke={LINE} />
            {c.rock && <path d={`M${size * 0.15} ${size * 0.85} L${size * 0.3} ${size * 0.3} L${size * 0.6} ${size * 0.15} L${size * 0.85} ${size * 0.5} L${size * 0.8} ${size * 0.85} Z`} fill="#7c6a55" stroke="#3a2c1d" />}
            {c.bush && <><circle cx={size * 0.35} cy={size * 0.6} r={size * 0.2} fill={GREEN} /><circle cx={size * 0.62} cy={size * 0.55} r={size * 0.22} fill="#4fa35f" /></>}
            {c.hero && <circle cx={size / 2} cy={size / 2} r={size * 0.36} fill={c.hero === 'B' ? RED : BLUE} stroke="#fff" strokeWidth="2" />}
            {c.label && <text x={size / 2} y={size / 2 + 4} textAnchor="middle" fontSize={size * 0.38} fontWeight="700" fill={c.hero ? '#fff' : (c.color ?? INK)}>{c.label}</text>}
          </g>
        );
      })}
      {children}
    </svg>
  );
}

const Legend = ({ items }) => (
  <ul className="rf-legend">
    {items.map(([color, text]) => <li key={text}><i style={{ background: color }} />{text}</li>)}
  </ul>
);

/** Déplacement : MOUV 3, sans diagonale, un rocher à contourner. */
function MoveFig() {
  const hero = { x: 3, y: 3 }, rock = new Set(['4,3', '4,2']);
  // Distances par parcours en largeur (sans diagonale, le rocher bloque).
  const dist = new Map([['3,3', 0]]), queue = [[3, 3]];
  while (queue.length) {
    const [x, y] = queue.shift(), d = dist.get(`${x},${y}`);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = `${x + dx},${y + dy}`;
      if (x + dx < 0 || y + dy < 0 || x + dx > 6 || y + dy > 6 || rock.has(k) || dist.has(k) || d >= 3) continue;
      dist.set(k, d + 1); queue.push([x + dx, y + dy]);
    }
  }
  return (
    <div className="rf-row">
      <Grid cell={(x, y) => {
        const k = `${x},${y}`;
        if (x === hero.x && y === hero.y) return { hero: 'A', label: '3' };
        if (rock.has(k)) return { rock: true, fill: '#d9c8a3' };
        if (dist.has(k)) return { fill: 'rgba(59, 130, 246, .28)', label: dist.get(k), color: '#1d4ed8' };
        return null;
      }} />
      <Legend items={[[BLUE, 'Héros (MOUV 3)'], ['rgba(59, 130, 246, .45)', 'Case atteignable (nombre de pas)'], ['#7c6a55', 'Décor : bloque le passage']]} />
    </div>
  );
}

/** Allonge 1 et 2 au corps à corps. */
function ReachFig() {
  const reach = (r) => (x, y) => {
    if (x === 3 && y === 3) return { hero: 'A' };
    return Math.max(Math.abs(x - 3), Math.abs(y - 3)) <= r ? { fill: 'rgba(220, 38, 38, .22)' } : null;
  };
  return (
    <div className="rf-row">
      <figure><Grid n={7} size={24} cell={reach(1)} /><figcaption>Allonge 1</figcaption></figure>
      <figure><Grid n={7} size={24} cell={reach(2)} /><figcaption>Allonge 2</figcaption></figure>
      <Legend items={[['rgba(220, 38, 38, .4)', 'Cases que le héros peut frapper (diagonales comprises)']]} />
    </div>
  );
}

/** Ligne de vue : un rocher coupe, un buisson (décor bas) laisse voir. */
function SightFig() {
  const S = 30;
  const c = (x, y) => [x * S + S / 2, y * S + S / 2];
  const [ax, ay] = c(0, 3), [b1x, b1y] = c(6, 1), [b2x, b2y] = c(6, 5);
  return (
    <div className="rf-row">
      <Grid cell={(x, y) => {
        if (x === 0 && y === 3) return { hero: 'A', label: '🏹' };
        if ((x === 6 && y === 1) || (x === 6 && y === 5)) return { hero: 'B' };
        if (x === 3 && y === 2) return { rock: true, fill: '#d9c8a3' };
        if (x === 3 && y === 4) return { bush: true };
        return null;
      }}>
        <line x1={ax} y1={ay} x2={b1x} y2={b1y} stroke={RED} strokeWidth="2.5" strokeDasharray="5 4" />
        <text x={3 * S + S / 2} y={1.6 * S} textAnchor="middle" fontSize="18" fill={RED} fontWeight="900">✕</text>
        <line x1={ax} y1={ay} x2={b2x} y2={b2y} stroke={GREEN} strokeWidth="2.5" />
        <text x={5 * S} y={4.6 * S} textAnchor="middle" fontSize="16" fill={GREEN} fontWeight="900">✓</text>
      </Grid>
      <Legend items={[['#d42a1e', 'Rocher : passage et vue (rouge en vue dégagée)'], ['#f0a000', 'Buisson, décor bas : passage seulement (jaune)'], [RED, 'Ennemis']]} />
    </div>
  );
}

const DIE = { miss: '#d8cdb6', hit: '#f3ead6', crit: '#8b5cf6' };
const Die = ({ v, kind, x, y, strike }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="30" height="30" rx="6" fill={DIE[kind]} stroke={kind === 'crit' ? '#5b21b6' : '#8a6a3a'} strokeWidth="1.5" />
    <text x="15" y="21" textAnchor="middle" fontSize={String(v).length > 1 ? 11 : 16} fontWeight="800" fill={kind === 'crit' ? '#fff' : INK}>{v}</text>
    {strike && <line x1="3" y1="27" x2="27" y2="3" stroke={RED} strokeWidth="3" />}
  </g>
);

/** Résolution d'une attaque : 4 dés d'ATT, 2 dés de DEF, 1 armure. */
function DiceFig() {
  return (
    <svg viewBox="0 0 660 210" className="rf-wide" role="img">
      <text x="0" y="18" fontSize="14" fontWeight="700" fill={INK}>1. Attaque (4 dés d'ATT)</text>
      <Die v={2} kind="miss" x={0} y={28} /><Die v={4} kind="hit" x={36} y={28} /><Die v={5} kind="hit" x={72} y={28} /><Die v={6} kind="crit" x={108} y={28} />
      <text x="150" y="48" fontSize="13" fill={INK}>→ 2 touches + 1 critique</text>

      <text x="0" y="90" fontSize="14" fontWeight="700" fill={INK}>2. Défense (2 dés de DEF)</text>
      <Die v={5} kind="hit" x={0} y={100} /><Die v={1} kind="miss" x={36} y={100} />
      <text x="80" y="114" fontSize="13" fill={INK}>→ 1 parade : une touche annulée</text>
      <text x="80" y="130" fontSize="12" fill={INK}>(le critique, lui, passe)</text>

      <text x="0" y="162" fontSize="14" fontWeight="700" fill={INK}>3. Dégâts : 1 touche + 1 critique = 2</text>
      <g transform="translate(0 172)">
        <rect width="90" height="28" rx="6" fill="#64748b" /><text x="45" y="19" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">−1 armure</text>
        <text x="100" y="19" fontSize="16" fill={INK}>puis</text>
        <rect x="136" width="80" height="28" rx="6" fill={RED} /><text x="176" y="19" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">−1 PV</text>
      </g>
      <g transform="translate(420 22)">
        <text fontSize="12" fill={INK} fontWeight="700">Lecture des dés</text>
        <Die v="1-3" kind="miss" x={0} y={10} /><text x="38" y="30" fontSize="12" fill={INK}>raté</text>
        <Die v="4-5" kind="hit" x={0} y={46} /><text x="38" y="66" fontSize="12" fill={INK}>touche (parable)</text>
        <Die v={6} kind="crit" x={0} y={82} /><text x="38" y="102" fontSize="12" fill={INK}>critique : non parable, +1 XP</text>
        <text y="140" fontSize="12" fill={INK}>En défense : chaque 4+</text>
        <text y="156" fontSize="12" fill={INK}>annule une touche.</text>
      </g>
    </svg>
  );
}

/** Tour de jeu : activations alternées, fin de tour. */
function TurnFig() {
  const steps = [['A', 'Héros 1'], ['B', 'Héros 1'], ['A', 'Héros 2'], ['B', 'Héros 2'], ['A', 'Héros 3'], ['B', 'Héros 3']];
  return (
    <svg viewBox="0 0 640 130" className="rf-wide" role="img">
      <rect x="0" y="40" width="74" height="50" rx="8" fill={GOLD} /><text x="37" y="62" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">Début</text>
      <text x="37" y="78" textAnchor="middle" fontSize="11" fill="#fff">{TEAM_PE} PE chacun</text>
      {steps.map(([t, label], i) => (
        <g key={i} transform={`translate(${88 + i * 72} 40)`}>
          <rect width="62" height="50" rx="8" fill={t === 'A' ? BLUE : RED} />
          <text x="31" y="22" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="800">Joueur {t === 'A' ? 1 : 2}</text>
          <text x="31" y="38" textAnchor="middle" fontSize="11" fill="#fff">{label}</text>
          <text x="66" y="30" fontSize="12" fill={INK}>›</text>
        </g>
      ))}
      <rect x="524" y="40" width="112" height="50" rx="8" fill="#6b4f2e" />
      <text x="580" y="60" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">Fin du tour</text>
      <text x="580" y="76" textAnchor="middle" fontSize="10" fill="#fff">malus, nettoyage</text>
      <path d="M580 96 Q580 122 320 122 Q40 122 37 96" fill="none" stroke={INK} strokeWidth="1.5" markerEnd="url(#rf-arrow)" />
      <text x="320" y="116" textAnchor="middle" fontSize="11" fill={INK}>tour suivant (jusqu'au tour {LAST_TDJ})</text>
      <text x="320" y="24" textAnchor="middle" fontSize="12" fill={INK}>Les joueurs alternent, un héros à la fois</text>
      <defs><marker id="rf-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={INK} /></marker></defs>
    </svg>
  );
}

/** Les actions d'une activation, avec leur coût. */
function ActionsFig() {
  const items = [
    [statIconUrl('mouv'), 'Marcher', 'gratuit'], [actionIconUrl('run'), 'Courir', '1 PE'], [actionIconUrl('melee'), 'Corps à corps', '1 PE'],
    [actionIconUrl('ranged'), 'Tir / magie', '1 PE'], [actionIconUrl('heal'), 'Soin', '1 / tour'], [actionIconUrl('disengage'), 'Se désengager', '1 PE'],
    [iconUrl('ui/regle'), 'Compétences', '1 à 5 PE'],
  ];
  return (
    <ul className="rf-actions">
      {items.map(([url, name, cost]) => (
        <li key={name}>{url ? <img src={url} alt="" /> : <span className="rf-dot" />}<b>{name}</b><small>{cost}</small></li>
      ))}
    </ul>
  );
}

/** Paliers d'XP. */
function XpFig() {
  const max = XP_TIERS.at(-1), W = 520;
  const at = (v) => 20 + (v / max) * (W - 40);
  const label = { [XP_TIERS[0]]: 'Rang II', [XP_TIERS[1]]: 'Rang II ou III', [XP_TIERS[2]]: 'Rang II ou III + Maîtrise' };
  return (
    <svg viewBox={`0 0 ${W} 86`} className="rf-wide" role="img">
      <rect x="20" y="34" width={W - 40} height="10" rx="5" fill="#d6bf8f" stroke="#8a6a3a" />
      {Array.from({ length: max + 1 }, (_, v) => <text key={v} x={at(v)} y="62" textAnchor="middle" fontSize="11" fill={INK}>{v}</text>)}
      {XP_TIERS.map((t) => (
        <g key={t}>
          <circle cx={at(t)} cy="39" r="10" fill={GOLD} stroke="#fff" strokeWidth="2" />
          <text x={at(t)} y="43" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="800">★</text>
          <text x={at(t)} y="22" textAnchor="middle" fontSize="11" fill={INK} fontWeight="700">{label[t]}</text>
        </g>
      ))}
      <text x={W / 2} y="82" textAnchor="middle" fontSize="11" fill={INK}>XP du héros</text>
    </svg>
  );
}

/** Parcours de la bannière. */
function BannerFig() {
  const box = (x, label, sub, fill) => (
    <g transform={`translate(${x} 20)`}>
      <rect width="130" height="62" rx="10" fill={fill} />
      <text x="65" y="28" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="800">{label}</text>
      <text x="65" y="46" textAnchor="middle" fontSize="11" fill="#fff">{sub}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 600 170" className="rf-wide" role="img">
      <defs><marker id="rf-arrow2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={INK} /></marker></defs>
      {box(0, '① Prendre', 'base adverse : gratuit', RED)}
      {box(230, '② Porter', `${BANNER_MAX_MOVE} cases max, pas de course`, GOLD)}
      {box(460, '③ Planter', `sur sa base : ${PLANT_COST} PE`, BLUE)}
      <line x1="134" y1="51" x2="224" y2="51" stroke={INK} strokeWidth="2" markerEnd="url(#rf-arrow2)" />
      <line x1="364" y1="51" x2="454" y2="51" stroke={INK} strokeWidth="2" markerEnd="url(#rf-arrow2)" />
      <path d="M295 86 L295 120" stroke={RED} strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#rf-arrow2)" />
      <text x="295" y="140" textAnchor="middle" fontSize="12" fill={RED} fontWeight="700">Sous 50 % de PV ou K.O. : bannière lâchée, porteur Ébranlé</text>
      <text x="295" y="158" textAnchor="middle" fontSize="11" fill={INK}>Le camp volé peut la sauver (1 à 4 PE selon la distance)</text>
      <text x="525" y="104" textAnchor="middle" fontSize="11" fill={INK}>+ bonus d'équipe</text>
    </svg>
  );
}

/** Deux fins possibles. */
function EndFig() {
  return (
    <div className="rf-end">
      <div><b>☠ Élimination</b><span>Tous les héros adverses sont K.O. : victoire immédiate, à n'importe quel tour.</span></div>
      <div><b>★ Aux points</b><span>Fin du tour {LAST_TDJ} : le camp qui a le plus de points gagne.</span></div>
    </div>
  );
}

const FIGURES = { move: MoveFig, reach: ReachFig, sight: SightFig, dice: DiceFig, turn: TurnFig, actions: ActionsFig, xp: XpFig, banner: BannerFig, end: EndFig };

export default function RulesFigure({ name }) {
  const F = FIGURES[name];
  return F ? <F /> : null;
}
