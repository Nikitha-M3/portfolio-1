import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../../hooks/useGame';
import { worldDataMap } from '../../data';

export function WorldTransition() {
  const { isTransitioning, transitionTarget } = useGame();
  const targetData = transitionTarget ? worldDataMap[transitionTarget] : null;
  const color = targetData?.character.color ?? '#00f0ff';
  const secondary = targetData?.character.colorSecondary ?? '#a855f7';

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="world-portal-transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden pointer-events-auto"
        >
          {/* Animated warp rings */}
          <motion.div
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [0.4, 1.5, 2.2], opacity: [0.9, 0.6, 0] }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="absolute w-72 h-72 rounded-full border-4"
            style={{ borderColor: color, boxShadow: `0 0 60px ${color}` }}
          />
          <motion.div
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: [0.2, 1.2, 1.8], opacity: [0.8, 0.5, 0] }}
            transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
            className="absolute w-72 h-72 rounded-full border-2"
            style={{ borderColor: secondary }}
          />

          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            className="relative z-10 text-center px-6"
          >
            {targetData ? (
              <>
                <img
                  src={targetData.character.image}
                  alt={targetData.character.name}
                  className="w-20 h-24 object-contain mx-auto mb-4 drop-shadow-2xl"
                />
                <p className="text-[11px] tracking-[0.35em] text-white/60 uppercase mb-2">
                  WARPING TO WORLD
                </p>
                <h2
                  className="text-xl sm:text-3xl font-bold tracking-widest"
                  style={{ color, fontFamily: targetData.character.fontFamily }}
                >
                  {targetData.character.worldName}
                </h2>
              </>
            ) : (
              <h2
                className="text-xl sm:text-2xl font-bold tracking-widest text-cyan-400"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                RETURNING TO SKILLVERSE HUB...
              </h2>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
