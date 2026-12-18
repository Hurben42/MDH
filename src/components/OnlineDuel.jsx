/**
 * Duel en ligne, une fois les deux joueurs réunis : l'avant-partie (faction, initiative, héros, « prêt »), puis la
 * partie, chacun sur son écran. Tout passe par le journal partagé de la partie (src/net/useOnlineLog.js) : l'écran
 * en déduit l'avant-partie (src/net/pregame.js), puis applique les actions de jeu qui suivent.
 * L'hôte est le camp A (à gauche), l'invité le camp B.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import herosData from '../data/HerosData.json';
import { advanceMatch, watchMatch } from '../net/duel';
import { pregame } from '../net/pregame';
import { useOnlineLog } from '../net/useOnlineLog';
import { setTeamLabels } from '../ui/constants';
import SelectionScreen from './SelectionScreen';
import Arena from './Arena';

const raw = (nom) => herosData.HerosData.find((h) => h.nom === nom);

export default function OnlineDuel({ match, onExit }) {
  const { entries, send, error } = useOnlineLog(match.id);
  const team = match.role === 'host' ? 'A' : 'B';
  const pre = useMemo(() => pregame(match, entries), [match, entries]);
  const hostName = match.host.pseudo, guestName = match.guest?.pseudo;
  useEffect(() => { setTeamLabels({ A: hostName, B: guestName ?? 'Adversaire' }); return () => setTeamLabels(null); }, [hostName, guestName]);
  // Les actions de jeu : ce qui suit l'avant-partie dans le journal.
  const gameEntries = useMemo(() => entries.slice(pre.used), [entries, pre.used]);
  // État de la partie sur le serveur : « en cours » dès que le combat commence, « finie » quand il est terminé. Sans
  // cela, quitter en plein combat comptait comme quitter une partie pas encore commencée.
  const playing = pre.phase === 'play';
  useEffect(() => { if (playing) advanceMatch(match.id, 'en_cours').catch(() => {}); }, [playing, match.id]);
  const ended = useRef(false);
  const onEnd = useCallback(() => { ended.current = true; advanceMatch(match.id, 'finie').catch(() => {}); }, [match.id]);
  // L'adversaire quitte en plein combat : la partie est finie pour lui, on le dit ici.
  const [gone, setGone] = useState(false);
  useEffect(() => watchMatch(match.id, (m) => { if (m.status === 'finie' && !ended.current) setGone(true); }), [match.id]);
  const net = useMemo(() => ({ team, seed: match.seed, me: match[match.role].id, entries: gameEntries, send, onEnd }), [team, match, gameEntries, send, onEnd]);
  const preNet = useMemo(() => ({ team, pre, send }), [team, pre, send]);
  const teams = useMemo(() => (pre.phase === 'play' ? {
    a: { faction: pre.factions.A, heroes: pre.rosters.A.map(raw) },
    b: { faction: pre.factions.B, heroes: pre.rosters.B.map(raw) },
    setup: { map: pre.map, initiative: pre.initiative, firstPlayer: pre.firstPlayer },
  } : null), [pre]);

  return (
    <>
      {teams
        ? <Arena teamA={teams.a} teamB={teams.b} setup={teams.setup} net={net} onExit={onExit} />
        : <SelectionScreen net={preNet} onBack={onExit} onStartGame={() => {}} />}
      {error && <p className="ol-error ol-toast" role="alert">{error}</p>}
      {gone && !error && <p className="ol-error ol-toast" role="alert">Votre adversaire a quitté la partie.</p>}
    </>
  );
}
