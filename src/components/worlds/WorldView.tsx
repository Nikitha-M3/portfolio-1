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
  const color = character?.color ?? '#00f0ff';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black px-4">
      <div
        className="w-14 h-14 rounded-full border-4 border-t-transparent animate-spin mb-4"
        style={{ borderColor: `${color}40`, borderTopColor: color }}
      />
      <p
        className="text-xs tracking-[0.25em] uppercase"
        style={{ color, fontFamily: character?.fontFamily ?? 'var(--font-orbitron)' }}
      >
        LOADING {character?.worldName ?? 'WORLD'}...
      </p>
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
    <div className="relative min-h-screen overflow-x-hidden">
      <GameHUD />
      <Suspense fallback={<WorldLoaderFallback />}>{renderWorld()}</Suspense>
    </div>
  );
}
