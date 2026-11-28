import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Volume2, VolumeX, Menu, X, Sun, Moon } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { WorldNav } from '../navigation/WorldNav';
import { RoleIcon } from '../common/RoleIcon';

export function GameHUD() {
  const {
    character,
    sections,
    currentSection,
    setCurrentSection,
    soundEnabled,
    toggleSound,
    theme,
    toggleTheme,
    goHome,
    allCharacters,
    selectWorld,
    selectedWorld,
    playSfx,
  } = useGame();

  const [showMobileNav, setShowMobileNav] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  if (!character || !selectedWorld) return null;

  const isDark = theme === 'dark';

  const navigateTo = (id: string) => {
    playSfx('select');
    setCurrentSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setShowMobileNav(false);
  };

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
        style={{ scaleX: progress, background: `linear-gradient(90deg, ${character.color}, ${isDark ? '#ffffff' : '#09090b'})` }}
      />

      <motion.header
        className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto h-13 sm:h-14 pl-1.5 pr-1.5 sm:pl-2 sm:pr-2 flex items-center justify-between gap-1.5 sm:gap-3 rounded-full border border-black/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-[#0b0b10]/70 backdrop-blur-2xl shadow-[0_20px_50px_-20px_rgba(15,23,42,0.18)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
          {/* Left */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              onClick={goHome}
              className="inline-flex items-center justify-center gap-1.5 h-9 w-9 sm:w-auto sm:h-10 sm:px-3 rounded-full text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-black/[0.04] dark:bg-white/[0.04] hover:bg-black/[0.08] dark:hover:bg-white/[0.08] transition-colors shrink-0 cursor-pointer"
              aria-label="Back to Overview"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">Hub</span>
            </button>

            <div className="flex items-center gap-0.5 p-0.5 sm:p-1 rounded-full bg-black/[0.04] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06]">
              {allCharacters.map((c) => {
                const active = c.id === selectedWorld;
                const shortName =
                  c.id === 'software-tester' ? 'QA' : c.id === 'laravel-developer' ? 'Laravel' : 'Data';
                return (
                  <button
                    key={c.id}
                    onClick={() => selectWorld(c.id)}
                    className="relative flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer"
                    style={{ color: active ? '#07070a' : undefined }}
                  >
                    {active && (
                      <motion.span
                        layoutId="role-pill"
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: c.color }}
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span
                      className={`relative flex items-center gap-1.5 ${
                        active ? '' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                      }`}
                    >
                      <RoleIcon worldId={c.id} size={13} />
                      <span className="hidden sm:inline">{shortName}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop sections */}
          <nav aria-label="Portfolio sections" className="hidden lg:flex items-center gap-0.5">
            {sections.slice(1).map((sec) => {
              const active = currentSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => navigateTo(sec.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="section-pill"
                      className="absolute inset-0 rounded-full bg-black/[0.07] dark:bg-white/[0.08] border border-black/[0.08] dark:border-white/[0.08]"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{sec.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={toggleSound}
              className="w-9 h-9 sm:w-10 sm:h-10 grid place-items-center rounded-full text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label={soundEnabled ? 'Mute UI audio' : 'Enable UI audio'}
              title={soundEnabled ? 'Audio On' : 'Audio Muted'}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="hidden sm:inline-flex items-center h-10 px-4 rounded-full text-xs font-semibold text-[#07070a] cursor-pointer btn-glow"
              style={{ backgroundColor: character.color }}
            >
              Let&apos;s talk
            </button>
            <button
              onClick={() => setShowMobileNav((p) => !p)}
              className="w-10 h-10 grid place-items-center rounded-full text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors lg:hidden cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {showMobileNav ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </motion.header>

      <WorldNav showMobileNav={showMobileNav} onCloseMobileNav={() => setShowMobileNav(false)} />
    </>
  );
}
