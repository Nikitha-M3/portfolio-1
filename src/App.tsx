import { GameProvider } from './hooks/GameProvider';
import { GameRouter } from './components/game/GameRouter';
import { CursorFX } from './components/common/CursorFX';
import { useGame } from './hooks/useGame';

function GlobalFX() {
  const { character } = useGame();
  return <CursorFX color={character?.color ?? '#a78bfa'} />;
}

export default function App() {
  return (
    <GameProvider>
      <div className="grain min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        <GlobalFX />
        <GameRouter />
      </div>
    </GameProvider>
  );
}
