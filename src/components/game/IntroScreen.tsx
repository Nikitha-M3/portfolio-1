import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Maximize, Minimize, Gamepad2, Sparkles, ArrowLeft } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WebGLCanvas } from '../common/WebGLCanvas';
import { IntroScene3D } from './IntroScene3D';
import { CharacterCard } from './CharacterCard';
import type { WorldId } from '../../types';

function IntroWebGLFallback() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.16),rgba(168,85,247,0.12),#02040a_75%)]">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,240,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.18) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}

export function IntroScreen() {
  const {
    allCharacters,
    selectWorld,
    soundEnabled,
    toggleSound,
    isFullscreen,
    toggleFullscreen,
    playSfx,
  } = useGame();

  const [showCards, setShowCards] = useState(false);
  const [hoveredWorld, setHoveredWorld] = useState<WorldId | null>(null);
  const [selectedCardId, setSelectedCardId] = useState<WorldId | null>(null);
  const reducedMotion = useReducedMotion();

  const handleSelectCharacter = (id: WorldId) => {
    setSelectedCardId(id);
    window.setTimeout(() => {
      selectWorld(id);
    }, 280);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-black flex flex-col justify-between">
      {/* 3D Background Canvas with WebGL fallback */}
      <div className="absolute inset-0">
        <WebGLCanvas camera={{ position: [0, 0.6, 13.5], fov: 55 }} fallback={<IntroWebGLFallback />}>
          <IntroScene3D
            characters={allCharacters}
            showCards={showCards}
            hoveredWorld={hoveredWorld}
          />
        </WebGLCanvas>
      </div>

      {/* Top Arcade Header Bar */}
      <div className="relative z-30 flex items-center justify-between px-4 sm:px-6 pt-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-cyan-400/25">
          <Gamepad2 size={16} className="text-cyan-400" />
          <span
            className="text-[10px] sm:text-xs font-bold tracking-widest text-cyan-300"
            style={{ fontFamily: 'var(--font-orbitron)' }}
          >
            ARCADE OS v3.0
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleSound}
            className="flex items-center gap-2 px-3 py-2 bg-black/60 backdrop-blur-md border border-white/20 rounded-lg hover:border-cyan-400/60 transition-colors text-xs"
            aria-label={soundEnabled ? 'Turn sound off' : 'Turn sound on'}
          >
            {soundEnabled ? (
              <>
                <Volume2 size={17} className="text-cyan-400" />
                <span className="hidden sm:inline font-mono text-cyan-300">SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX size={17} className="text-white/60" />
                <span className="hidden sm:inline font-mono text-white/60">SOUND OFF</span>
              </>
            )}
          </button>

          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-3 py-2 bg-black/60 backdrop-blur-md border border-white/20 rounded-lg hover:border-purple-400/60 transition-colors text-xs"
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? (
              <Minimize size={17} className="text-purple-300" />
            ) : (
              <Maximize size={17} className="text-white/80" />
            )}
          </button>
        </div>
      </div>

      {/* Main Center Stage */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-8">
        <AnimatePresence mode="wait">
          {!showCards ? (
            <motion.div
              key="title-stage"
              className="text-center max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -35 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                initial={reducedMotion ? false : { scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, type: 'spring', bounce: 0.35 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/40 bg-purple-950/40 backdrop-blur-md mb-5">
                  <Sparkles size={13} className="text-amber-400" />
                  <span
                    className="text-[10px] tracking-[0.25em] uppercase text-purple-200"
                    style={{ fontFamily: 'var(--font-retro)' }}
                  >
                    INTERACTIVE 3D PORTFOLIO
                  </span>
                </div>

                <h1
                  className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-5 tracking-[0.14em] leading-none"
                  style={{ fontFamily: 'var(--font-orbitron)' }}
                >
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(0,240,255,0.45)]">
                    SKILLVERSE
                  </span>
                </h1>
              </motion.div>

              <motion.p
                className="text-[11px] sm:text-xs md:text-sm tracking-[0.26em] text-white/80 mb-10 uppercase leading-relaxed"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                style={{ fontFamily: 'var(--font-retro)' }}
              >
                THREE SKILLS. THREE WORLDS. ONE JOURNEY.
              </motion.p>

              <motion.button
                className="px-8 sm:px-12 py-4 text-sm sm:text-lg font-bold tracking-[0.2em] border-2 rounded-xl relative overflow-hidden group shadow-[0_0_30px_rgba(0,240,255,0.3)] bg-black/50 backdrop-blur-md cursor-pointer"
                style={{
                  fontFamily: 'var(--font-orbitron)',
                  borderColor: '#00f0ff',
                  color: '#00f0ff',
                }}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => playSfx('hover')}
                onClick={() => {
                  playSfx('select');
                  setShowCards(true);
                }}
              >
                <span className="relative z-10">START GAME</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-orange-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="character-select-stage"
              className="w-full max-w-6xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.h2
                className="text-center text-xl sm:text-3xl font-bold mb-2 tracking-wider text-white"
                style={{ fontFamily: 'var(--font-orbitron)' }}
                initial={{ y: -15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                SELECT YOUR CHARACTER
              </motion.h2>
              <motion.p
                className="text-center text-white/60 mb-8 text-[10px] sm:text-xs tracking-wider"
                style={{ fontFamily: 'var(--font-retro)' }}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
              >
                CHOOSE A WORLD TO LAUNCH YOUR PORTFOLIO EXPERIENCE
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-2">
                {allCharacters.map((char, i) => (
                  <CharacterCard
                    key={char.id}
                    character={char}
                    index={i}
                    isSelected={selectedCardId === char.id}
                    onHover={(hovered) => setHoveredWorld(hovered ? char.id : null)}
                    onSelect={() => handleSelectCharacter(char.id)}
                  />
                ))}
              </div>

              <motion.button
                className="flex items-center gap-2 mx-auto mt-8 px-4 py-2 rounded-lg border border-white/15 bg-black/50 text-white/60 hover:text-white hover:border-white/40 text-xs tracking-widest uppercase transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-retro)' }}
                onClick={() => {
                  playSfx('select');
                  setShowCards(false);
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <ArrowLeft size={14} /> Back to Title
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Retro Status Bar */}
      <div className="relative z-20 pb-4 px-4 text-center">
        <p className="text-[10px] sm:text-xs font-mono text-white/45 tracking-widest">
          INSERT COIN // AUDIO DEFAULTS TO OFF UNTIL ENABLED
        </p>
      </div>

      {/* Scanlines Overlay */}
      <div className="absolute inset-0 pointer-events-none scanlines z-30" />
    </div>
  );
}
