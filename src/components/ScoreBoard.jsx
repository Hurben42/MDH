/**
 * Score des deux camps (barème du moteur, scoreBoard) : une ligne par source de points, le détail « n × » puis les
 * points, et le total. Affiché dans la fenêtre de fin de tour et dans celle de fin de partie.
 */
import { LAST_TDJ, scoreBoard } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import './score.css';

/**
 * `versus` (fin de partie) : face-à-face sur toute la largeur, le camp A à gauche, le B à droite, chaque source de
 * points au milieu avec une barre qui part vers le camp qui l'a remportée ; les totaux en grand dans l'en-tête.
 * `big` : version aérée, quand le tableau a tout l'espace (onglet Points de la fin de partie).
 */
export default function ScoreBoard({ game, title = 'Score', versus = false, big = false }) {
  const board = scoreBoard(game);
  const lead = board.A.total === board.B.total ? null : board.A.total > board.B.total ? 'A' : 'B';
  if (versus) {
    // Partie gagnée par K.O. : pas d'étoile au camp qui mène aux points, elle désignerait le mauvais vainqueur.
    const star = game.endReason === 'points' ? lead : null;
    const detail = (team, line) => (line.key === 'damage' ? `${board[team].damage} dégâts` : line.n > 0 ? `${line.n} ×` : '');
    return (
      <div className={`score-vs ${big ? 'big' : ''}`}>
        <header className="sv-head">
          <div className={`sv-side team-A ${star === 'A' ? 'lead' : ''}`}><span>{TEAM_LABEL.A}</span><b>{board.A.total}</b></div>
          <div className="sv-title"><h3>{title}</h3><small>Fin aux points après le tour {LAST_TDJ}</small></div>
          <div className={`sv-side team-B ${star === 'B' ? 'lead' : ''}`}><b>{board.B.total}</b><span>{TEAM_LABEL.B}</span></div>
        </header>
        <ul className="sv-lines">
          {board.A.lines.map((a, i) => {
            const b = board.B.lines[i];
            const max = Math.max(a.pts, b.pts, 1);
            return (
              <li key={a.key} className={a.pts + b.pts ? '' : 'none'}>
                <span className="sv-val team-A"><small>{detail('A', a)}</small><b>{a.pts}</b></span>
                <span className="sv-bar team-A"><i style={{ width: `${(a.pts / max) * 100}%` }} /></span>
                <span className="sv-label">{a.label}</span>
                <span className="sv-bar team-B"><i style={{ width: `${(b.pts / max) * 100}%` }} /></span>
                <span className="sv-val team-B"><b>{b.pts}</b><small>{detail('B', b)}</small></span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
  const cell = (team, line) => (
    <td className={`team-${team} ${line.pts ? '' : 'none'}`}>
      {line.key !== 'damage' && line.n > 0 && <small>{line.n} ×</small>}
      {line.key === 'damage' && <small>{board[team].damage} dégâts</small>}
      <b>{line.pts}</b>
    </td>
  );
  return (
    <div className="score-board">
      <h3>{title}<small>Fin de partie aux points après le tour {LAST_TDJ}</small></h3>
      <table>
        <thead>
          <tr><th />{['A', 'B'].map((t) => <th key={t} className={`team-${t}`}>{TEAM_LABEL[t]}</th>)}</tr>
        </thead>
        <tbody>
          {board.A.lines.map((line, i) => (
            <tr key={line.key}><th>{line.label}</th>{cell('A', line)}{cell('B', board.B.lines[i])}</tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>Total</th>
            {['A', 'B'].map((t) => <td key={t} className={`team-${t} ${lead === t ? 'lead' : ''}`}><b>{board[t].total}</b></td>)}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
