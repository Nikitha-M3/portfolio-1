import { AnimatePresence, motion } from 'framer-motion';
import { Trophy, X, Sparkles } from 'lucide-react';
import { useGame } from '../../hooks/useGame';

export function AchievementToast() {
  const { recentAchievement, dismissAchievement, character } = useGame();
  const color = character?.color ?? '#00f0ff';

  return (
    <AnimatePresence>
      {recentAchievement && (
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 80, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="fixed bottom-5 right-4 sm:right-6 z-[70] max-w-xs w-[calc(100%-2rem)] rounded-xl p-3.5 border backdrop-blur-xl shadow-2xl"
          style={{
            backgroundColor: 'rgba(10, 12, 22, 0.92)',
            borderColor: `${color}80`,
            boxShadow: `0 0 25px ${color}33`,
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: `${color}22`,
                border: `1px solid ${color}66`,
              }}
            >
              <Trophy size={20} style={{ color }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest" style={{ color }}>
                <Sparkles size={11} />
                <span>Achievement Unlocked</span>
              </div>
              <p className="text-sm font-bold text-white truncate mt-0.5">{recentAchievement.title}</p>
              <p className="text-xs text-white/65 leading-snug mt-0.5">{recentAchievement.description}</p>
              <p className="text-[10px] font-mono mt-1" style={{ color }}>
                +{recentAchievement.xp} XP
              </p>
            </div>
            <button
              onClick={dismissAchievement}
              className="text-white/40 hover:text-white transition-colors p-0.5"
              aria-label="Dismiss achievement"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
