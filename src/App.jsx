import { useState } from 'react';
import SelectionScreen from './components/SelectionScreen';
import Arena from './components/Arena';

function App() {
  const [players, setPlayers] = useState(null);

  return (
    <div className="App">
      {players ? (
        <Arena teamA={players.a} teamB={players.b} onExit={() => setPlayers(null)} />
      ) : (
        <SelectionScreen onStartGame={(a, b) => setPlayers({ a, b })} />
      )}
    </div>
  );
}

export default App;
