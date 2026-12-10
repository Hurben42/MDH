/**
 * Score des deux camps (barème du moteur, scoreBoard) : une ligne par source de points, le détail « n × » puis les
 * points, et le total. Affiché dans la fenêtre de fin de tour et dans celle de fin de partie.
 */
import { LAST_TDJ, scoreBoard } from '../engine/game';
import { TEAM_LABEL } from '../ui/constants';
import './score.css';

export default function ScoreBoard({ game, title = 'Score' }) {
  const board = scoreBoard(game);
  const lead = board.A.total === board.B.total ? null : board.A.total > board.B.total ? 'A' : 'B';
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
