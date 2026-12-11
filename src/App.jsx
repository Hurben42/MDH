import { useEffect, useState } from 'react';
import HomeScreen from './components/HomeScreen';
import SelectionScreen from './components/SelectionScreen';
import Arena from './components/Arena';
import MusicControl from './components/MusicControl';
import { RulesPage } from './components/RulesBook';
import Tutorial from './components/Tutorial';
import { hasMusic, playMusic } from './ui/music';
import { setTeamLabels } from './ui/constants';
import { LEVEL_LABEL } from './ai/duel';

function App() {
  // Accueil, puis choix des factions (`picking`), puis l'arène (`players`).
  const [picking, setPicking] = useState(false);
  // Duel contre l'IA : son niveau (null : deux joueurs sur cet écran). L'IA joue le camp B, à droite.
  const [aiLevel, setAiLevel] = useState(null);
  const ai = aiLevel ? { team: 'B', level: aiLevel } : null;
  const play = (level) => {
    setAiLevel(level);
    setTeamLabels(level ? { A: 'Joueur', B: `IA · ${LEVEL_LABEL[level]}` } : null);
    setPicking(true);
  };
  const [players, setPlayers] = useState(null);
  const [rules, setRules] = useState(false);
  const [tutorial, setTutorial] = useState(false);
  // Accueil et choix des factions : musique du menu (l'arène lance la sienne).
  useEffect(() => { if (!players && !tutorial) playMusic('menu'); }, [players, tutorial]);

  return (
    <div className="App">
      {tutorial ? (
        <Tutorial onBack={() => setTutorial(false)} />
      ) : players ? (
        // Fin de partie (« Terminé ») ou abandon : retour à l'accueil du jeu.
        <Arena teamA={players.a} teamB={players.b} ai={ai} onExit={() => { setPlayers(null); setPicking(false); }} />
      ) : (
        <>
          {picking
            ? <SelectionScreen aiTeam={ai?.team} onStartGame={(a, b) => setPlayers({ a, b })} onBack={() => setPicking(false)} />
            : <HomeScreen onPlay={play} onRules={() => setRules(true)} onTutorial={() => { setTeamLabels(null); setTutorial(true); }} />}
          {rules && <RulesPage onBack={() => setRules(false)} />}
          {hasMusic('menu') && <div className="music-corner"><MusicControl /></div>}
        </>
      )}
    </div>
  );
}

export default App;
