import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../../hooks/useGame';
import { IntroScreen } from './IntroScreen';
import { WorldView } from '../worlds/WorldView';
import { WorldTransition } from '../transitions/WorldTransition';
import { CuteCompanion } from '../common/CuteCompanion';

export function GameRouter() {
  const { gameState, selectedWorld } = useGame();

  return (
    <>
      <AnimatePresence mode="wait">
        {(gameState === 'intro' || gameState === 'character-select') && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <IntroScreen />
          </motion.div>
        )}
        {gameState === 'playing' && (
          <motion.div
            key={`playing-${selectedWorld}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <WorldView />
          </motion.div>
        )}
      </AnimatePresence>

      <WorldTransition />
      <CuteCompanion />
    </>
  );
}
