import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Volume2,
  VolumeX,
  Users,
  Menu,
  X,
  Trophy,
  Maximize,
  Minimize,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { ACHIEVEMENTS_CATALOG } from '../../data/achievements';
import { WorldNav } from '../navigation/WorldNav';
import { worldThemes } from '../../styles/themes';

export function GameHUD() {
  const {
    character,
    sections,
    currentSection,
    soundEnabled,
    toggleSound,
    isFullscreen,
    toggleFullscreen,
    goHome,
    allCharacters,
    selectWorld,
    selectedWorld,
    xp,
    unlockedAchievements,
    visitedWorlds,
    playSfx,
  } = useGame();

  const [showNav, setShowNav] = useState(false);
  const [showCharSwitch, setShowCharSwitch] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  if (!character || !selectedWorld) return null;

  const theme = worldThemes[selectedWorld];
  const currentSectionData = sections.find((s) => s.id === currentSection);
  const sectionIndex = Math.max(0, sections.findIndex((s) => s.id === currentSection));

  // World-specific HUD frame shape & style
  const hudShapeClass =
    selectedWorld === 'software-tester'
      ? 'rounded-sm border-l-4 border-r-4'
      : selectedWorld === 'laravel-developer'
      ? 'rounded-lg border-2 shadow-[0_4px_0_rgba(0,0,0,0.85)]'
      : 'rounded-2xl border backdrop-blur-xl';

  return (
    <>
      {/* Persistent Top HUD */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 py-2.5 pointer-events-none"
        initial={{ y: -70 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 220, damping: 24 }}
      >
        <div
          className={`pointer-events-auto flex items-center justify-between max-w-7xl mx-auto px-3 sm:px-5 py-2 hud-panel ${hudShapeClass}`}
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.border,
            boxShadow: `0 0 24px ${theme.primary}22`,
          }}
        >
          {/* Left: Home + Selected Character & Current World */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              onClick={goHome}
              onMouseEnter={() => playSfx('hover')}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors shrink-0"
              aria-label="Return to Start Screen"
              title="Home Hub"
            >
              <Home size={18} style={{ color: theme.primary }} />
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden border flex items-center justify-center shrink-0"
                style={{
                  borderColor: `${theme.primary}66`,
                  backgroundColor: `${theme.primary}15`,
                }}
              >
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
                />
              </div>
              <div className="min-w-0">
                <p
                  className="text-[11px] sm:text-xs font-bold tracking-wider truncate"
                  style={{ color: theme.primary, fontFamily: theme.fontHeading }}
                >
                  {character.worldName}
                </p>
                <p className="text-[10px] text-white/60 tracking-wider truncate">
                  {character.name} &bull; {currentSectionData?.label ?? 'Start'}
                </p>
              </div>
            </div>
          </div>

          {/* Center: World-Adapted Level Indicator & XP */}
          <div className="hidden sm:flex items-center gap-2">
            <div
              className="text-[10px] sm:text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full border"
              style={{
                fontFamily: theme.fontHeading,
                borderColor: `${theme.primary}55`,
                color: theme.primary,
                backgroundColor: `${theme.primary}12`,
              }}
            >
              {selectedWorld === 'laravel-developer'
                ? `STAGE 2-${sectionIndex + 1} / ${sections.length}`
                : selectedWorld === 'software-tester'
                ? `NODE ${String(sectionIndex + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`
                : `SECTOR ${sectionIndex + 1} / ${sections.length}`}
            </div>
            <div
              className="text-[10px] font-mono px-2.5 py-1 rounded-full border hidden lg:flex items-center gap-1"
              style={{
                borderColor: `${theme.accent}55`,
                color: theme.accent,
                backgroundColor: `${theme.accent}10`,
              }}
            >
              <Sparkles size={11} />
              <span>{xp} XP</span>
            </div>
          </div>

          {/* Right: Achievements, Character Switcher, Sound, Fullscreen, Mobile Menu */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              onClick={() => {
                playSfx('select');
                setShowAchievements((p) => !p);
                setShowCharSwitch(false);
                setShowNav(false);
              }}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-xs"
              aria-label="Achievements"
              title="Achievements & XP"
            >
              <Trophy size={16} style={{ color: theme.accent }} />
              <span className="hidden sm:inline font-mono text-[11px]" style={{ color: theme.accent }}>
                {unlockedAchievements.length}/{ACHIEVEMENTS_CATALOG.length}
              </span>
            </button>

            <button
              onClick={() => {
                playSfx('select');
                setShowCharSwitch((p) => !p);
                setShowAchievements(false);
                setShowNav(false);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors border"
              style={{ borderColor: `${theme.primary}40` }}
              aria-label="Switch Character"
              title="Switch Character & World"
            >
              <Users size={16} style={{ color: theme.primary }} />
              <span
                className="hidden lg:inline text-[10px] font-bold tracking-wider uppercase"
                style={{ color: theme.primary, fontFamily: theme.fontHeading }}
              >
                Switch
              </span>
            </button>

            <button
              onClick={toggleSound}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              title={soundEnabled ? 'Sound ON' : 'Sound OFF'}
            >
              {soundEnabled ? (
                <Volume2 size={17} style={{ color: theme.primary }} />
              ) : (
                <VolumeX size={17} className="text-white/50" />
              )}
            </button>

            <button
              onClick={toggleFullscreen}
              className="hidden sm:flex p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize size={17} style={{ color: theme.primary }} />
              ) : (
                <Maximize size={17} style={{ color: theme.primary }} />
              )}
            </button>

            <button
              onClick={() => {
                playSfx('select');
                setShowNav((p) => !p);
                setShowCharSwitch(false);
                setShowAchievements(false);
              }}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors md:hidden"
              aria-label="Toggle section navigation"
            >
              {showNav ? <X size={18} style={{ color: theme.primary }} /> : <Menu size={18} style={{ color: theme.primary }} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Side & Mobile Navigation */}
      <WorldNav showMobileNav={showNav} onCloseMobileNav={() => setShowNav(false)} />

      {/* Character Switcher Dropdown */}
      <AnimatePresence>
        {showCharSwitch && (
          <motion.div
            className="fixed top-16 right-3 sm:right-6 z-50 w-72 rounded-xl p-4 border backdrop-blur-xl shadow-2xl"
            style={{
              backgroundColor: `${character.bgColor}f5`,
              borderColor: `${theme.primary}55`,
              boxShadow: `0 10px 40px rgba(0,0,0,0.7), 0 0 20px ${theme.primary}25`,
            }}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h4
                className="text-xs font-bold tracking-wider uppercase"
                style={{ color: theme.primary, fontFamily: theme.fontHeading }}
              >
                SWITCH WORLD
              </h4>
              <span className="text-[10px] font-mono text-white/40">
                {visitedWorlds.length}/3 Explored
              </span>
            </div>
            <div className="space-y-1.5">
              {allCharacters.map((c) => {
                const isCurrent = c.id === selectedWorld;
                const visited = visitedWorlds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg transition-all border text-left"
                    onClick={() => {
                      selectWorld(c.id);
                      setShowCharSwitch(false);
                    }}
                    style={{
                      backgroundColor: isCurrent ? `${c.color}20` : 'rgba(255,255,255,0.03)',
                      borderColor: isCurrent ? c.color : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <img src={c.image} alt={c.name} className="w-9 h-10 object-contain shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold truncate" style={{ color: c.color }}>
                        {c.name}
                      </p>
                      <p className="text-[10px] text-white/60 truncate">{c.worldName}</p>
                    </div>
                    {isCurrent ? (
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase"
                        style={{ backgroundColor: c.color, color: '#000' }}
                      >
                        Active
                      </span>
                    ) : visited ? (
                      <CheckCircle2 size={14} style={{ color: c.color }} />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievements Panel */}
      <AnimatePresence>
        {showAchievements && (
          <motion.div
            className="fixed top-16 right-3 sm:right-6 z-50 w-80 max-w-[calc(100vw-1.5rem)] rounded-xl p-4 border backdrop-blur-xl shadow-2xl"
            style={{
              backgroundColor: `${character.bgColor}f5`,
              borderColor: `${theme.accent}55`,
              boxShadow: `0 10px 40px rgba(0,0,0,0.75)`,
            }}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h4
                className="text-xs font-bold tracking-wider uppercase flex items-center gap-1.5"
                style={{ color: theme.accent, fontFamily: theme.fontHeading }}
              >
                <Trophy size={14} /> ACHIEVEMENTS
              </h4>
              <span className="text-xs font-mono" style={{ color: theme.primary }}>
                {xp} XP
              </span>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {ACHIEVEMENTS_CATALOG.map((ach) => {
                const unlocked = unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className="p-2.5 rounded-lg border transition-opacity"
                    style={{
                      backgroundColor: unlocked ? `${theme.accent}14` : 'rgba(255,255,255,0.03)',
                      borderColor: unlocked ? `${theme.accent}60` : 'rgba(255,255,255,0.08)',
                      opacity: unlocked ? 1 : 0.55,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">{ach.title}</span>
                      <span className="text-[10px] font-mono" style={{ color: theme.accent }}>
                        {unlocked ? 'UNLOCKED' : `+${ach.xp} XP`}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/65 mt-0.5">{ach.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
