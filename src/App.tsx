import { GameProvider } from './hooks/GameProvider';
import { GameRouter } from './components/game/GameRouter';

export default function App() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-black text-white">
        <GameRouter />
      </div>
    </GameProvider>
  );
}
