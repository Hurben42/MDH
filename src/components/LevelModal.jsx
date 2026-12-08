/**
 * Annonce du changement de niveau d'une arène à deux niveaux (Nalga) : à chaque tour de jeu, le combat descend dans les
 * profondeurs du marécage ou remonte à la surface. Halo de rayons qui tourne, visuel du niveau, texte épique.
 * Se ferme seule au bout de AUTO_CLOSE_MS (ou d'un clic, Entrée, Échap) ; le plateau bascule à la fermeture.
 */
import { useEffect } from 'react';
import { levelArt } from './sprites';
import './level.css';

const AUTO_CLOSE_MS = 4800;

const TEXTS = {
  1: {
    kicker: 'Les eaux se referment',
    title: 'Les Profondeurs',
    line: 'Le marécage engloutit l\'arène. Sous la vase et les racines noyées, dans le silence des abysses, le combat continue — et les Nalga sont chez eux.',
  },
  0: {
    kicker: 'La surface se déchire',
    title: 'Retour à la surface',
    line: 'Les combattants jaillissent hors des eaux noires. L\'air, la lumière du marais… et le fracas des armes reprend.',
  },
};

export default function LevelModal({ arena, level, tdj, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, AUTO_CLOSE_MS);
    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onClose(); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey, true); };
  }, [onClose]);

  const text = TEXTS[level ? 1 : 0];
  const art = levelArt(arena, level);
  return (
    <div className={`lv-back ${level ? 'deep' : 'surface'}`} onClick={onClose}>
      <div className="lv-modal" role="dialog" aria-modal="true" aria-labelledby="lv-title">
        <div className="lv-stage">
          <span className="lv-rays" />
          <span className="lv-halo" />
          {art.url && <img className={`lv-art ${art.illus ? 'illus' : ''}`} src={art.url} alt="" draggable={false} />}
          {level ? <span className="lv-bubbles" /> : <span className="lv-motes" />}
        </div>
        {/* Flèche animée : elle plonge vers le bas (profondeurs) ou remonte (surface). */}
        <div className={`lv-arrow ${level ? 'down' : 'up'}`} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 64 28" style={{ '--i': i }}><path d="M4 4 L32 24 L60 4" /></svg>
          ))}
        </div>
        <div className="lv-text">
          <small>Tour de jeu {tdj} · {text.kicker}</small>
          <h2 id="lv-title">{text.title}</h2>
          <p>{text.line}</p>
        </div>
        <div className="lv-progress" style={{ '--ms': `${AUTO_CLOSE_MS}ms` }}><i /></div>
      </div>
    </div>
  );
}
