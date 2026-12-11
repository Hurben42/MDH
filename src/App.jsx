import { useEffect, useState } from 'react';
import HomeScreen from './components/HomeScreen';
import SelectionScreen from './components/SelectionScreen';
import Arena from './components/Arena';
import MusicControl from './components/MusicControl';
import { RulesPage } from './components/RulesBook';
import Tutorial from './components/Tutorial';
import { hasMusic, playMusic } from './ui/music';

function App() {
  // Accueil, puis choix des factions (`picking`), puis l'arène (`players`).
  const [picking, setPicking] = useState(false);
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
        <Arena teamA={players.a} teamB={players.b} onExit={() => setPlayers(null)} />
      ) : (
        <>
          {picking
            ? <SelectionScreen onStartGame={(a, b) => setPlayers({ a, b })} onBack={() => setPicking(false)} />
            : <HomeScreen onPlay={() => setPicking(true)} onRules={() => setRules(true)} onTutorial={() => setTutorial(true)} />}
          {rules && <RulesPage onBack={() => setRules(false)} />}
          {hasMusic('menu') && <div className="music-corner"><MusicControl /></div>}
        </>
      )}
    </div>
  );
}

export default App;
