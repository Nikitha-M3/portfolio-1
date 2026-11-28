import { lazy, Suspense } from 'react';
import { useGame } from '../../hooks/useGame';
import { GameHUD } from '../hud/GameHUD';

const CyberTestingWorld = lazy(() =>
  import('../../worlds/SoftwareTester/CyberTestingWorld').then((m) => ({
    default: m.CyberTestingWorld,
  }))
);

const CodeKingdomWorld = lazy(() =>
  import('../../worlds/LaravelDeveloper/CodeKingdomWorld').then((m) => ({
    default: m.CodeKingdomWorld,
  }))
);

const DataUniverseWorld = lazy(() =>
  import('../../worlds/DataScientist/DataUniverseWorld').then((m) => ({
    default: m.DataUniverseWorld,
  }))
);

function WorldLoaderFallback() {
  const { character } = useGame();
  const color = character?.color ?? '#38bdf8';

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] px-4">
      <div className="flex items-center gap-3">
        <div
          className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: `${color}40`, borderTopColor: color }}
        />
        <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase">
          Loading {character?.worldName ?? 'Portfolio'}...
        </span>
      </div>
    </div>
  );
}

export function WorldView() {
  const { selectedWorld } = useGame();

  const renderWorld = () => {
    switch (selectedWorld) {
      case 'software-tester':
        return <CyberTestingWorld />;
      case 'laravel-developer':
        return <CodeKingdomWorld />;
      case 'data-scientist':
        return <DataUniverseWorld />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)] overflow-x-hidden">
      <GameHUD />
      <Suspense fallback={<WorldLoaderFallback />}>{renderWorld()}</Suspense>
    </div>
  );
}
