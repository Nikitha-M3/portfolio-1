import { AnimatePresence, motion } from 'framer-motion';
import { useGame } from '../../hooks/useGame';
import { worldDataMap } from '../../data';

export function WorldTransition() {
  const { isTransitioning, transitionTarget } = useGame();
  const targetData = transitionTarget ? worldDataMap[transitionTarget] : null;
  const color = targetData?.character.color ?? '#a78bfa';
  const label = targetData ? targetData.character.worldName : 'Overview';

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          key="wipe-transition"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-auto"
          style={{ backgroundColor: color }}
        >
          <motion.span
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.12, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-italic text-[#07070a] text-5xl sm:text-7xl"
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
