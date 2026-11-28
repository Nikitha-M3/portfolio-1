import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles, X } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CuteCharacterVideo } from './CuteCharacterVideo';

const CUTE_LINES = [
  "Hi! I'm Niki ✨",
  'Ready to build! 💻',
  'Zero bugs allowed! 🐞',
  'Sending good vibes 💖',
  "Let's ship something cute! 🚀",
];

/**
 * Floating cute animated companion in the bottom-right corner.
 * Uses the transparent character video with interactive speech bubbles and sparkles.
 */
export function CuteCompanion() {
  const { character, selectedWorld, playSfx } = useGame();
  const reducedMotion = useReducedMotion();
  const [minimized, setMinimized] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const accent = character?.color ?? '#f43f5e';
  const isQA = selectedWorld === 'software-tester';
  const videoSrc =
    selectedWorld === 'laravel-developer'
      ? '/assets/characters/laravel-cute-anim.webm'
      : isQA
        ? '/assets/characters/qa-cute-anim.json'
        : '/assets/characters/niki-cute-anim.webm';
  const fallbackImg = isQA ? '/assets/characters/software-tester.png' : '/assets/characters/laravel-developer.png';

  useEffect(() => {
    if (minimized) return;
    const id = window.setInterval(() => {
      setLineIdx((prev) => (prev + 1) % CUTE_LINES.length);
    }, 9000);
    return () => window.clearInterval(id);
  }, [minimized]);

  const handleTap = () => {
    playSfx('hover');
    setLineIdx((prev) => (prev + 1) % CUTE_LINES.length);
    setBurstKey((k) => k + 1);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40 pointer-events-none select-none pb-[env(safe-area-inset-bottom)]">
      <AnimatePresence mode="wait">
        {minimized ? (
          <motion.button
            key="mini-pill"
            type="button"
            onClick={() => {
              playSfx('select');
              setMinimized(false);
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-black/10 dark:border-white/15 bg-white/85 dark:bg-[#111118]/85 backdrop-blur-xl shadow-lg text-xs font-display font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
            style={{ boxShadow: `0 10px 30px -10px ${accent}88` }}
            aria-label="Show Niki companion"
          >
            <Sparkles size={14} style={{ color: accent }} />
            <span>Niki</span>
          </motion.button>
        ) : (
          <motion.div
            key="buddy"
            initial={reducedMotion ? false : { y: 30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative flex flex-col items-end"
          >
            {/* Cute speech bubble */}
            <div className="pointer-events-auto relative mb-1 mr-1 sm:mr-2 flex items-center gap-1.5 rounded-2xl rounded-br-sm border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#14141d]/90 backdrop-blur-xl px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-lg">
              <AnimatePresence mode="wait">
                <motion.span
                  key={lineIdx}
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="text-[10px] sm:text-xs font-medium text-zinc-800 dark:text-zinc-100 whitespace-nowrap max-w-[155px] sm:max-w-none truncate"
                >
                  {CUTE_LINES[lineIdx]}
                </motion.span>
              </AnimatePresence>
              <button
                type="button"
                onClick={() => setMinimized(true)}
                className="p-0.5 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                aria-label="Minimize companion"
              >
                <X size={12} />
              </button>
            </div>

            {/* Character stage */}
            <motion.button
              type="button"
              onClick={handleTap}
              whileHover={reducedMotion ? undefined : { scale: 1.05, y: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.96 }}
              className="pointer-events-auto relative w-16 h-24 sm:w-28 sm:h-44 flex items-end justify-center cursor-pointer focus:outline-none"
              aria-label="Niki animated buddy — click for a cute message"
            >
              {/* Soft glow pedestal */}
              <div
                className="absolute bottom-1 w-20 h-5 rounded-full blur-md opacity-70"
                style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }}
              />

              {/* Tap heart burst */}
              <AnimatePresence>
                {burstKey > 0 && !reducedMotion && (
                  <motion.div
                    key={burstKey}
                    initial={{ opacity: 1, y: 0, scale: 0.6 }}
                    animate={{ opacity: 0, y: -46, scale: 1.25 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                    className="absolute top-2 right-2 pointer-events-none"
                    style={{ color: accent }}
                  >
                    <Heart size={16} fill="currentColor" />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="h-full w-full flex items-end justify-center"
                style={{ filter: `drop-shadow(0 8px 20px ${accent}55)` }}
                animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              >
                <CuteCharacterVideo
                  key={videoSrc}
                  src={videoSrc}
                  fallbackImage={fallbackImg}
                  alt="Niki animated companion"
                  className="h-full"
                />
              </motion.div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
