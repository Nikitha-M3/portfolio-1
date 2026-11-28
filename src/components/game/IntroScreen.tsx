import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Moon, Play, Sun, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WebGLCanvas } from '../common/WebGLCanvas';
import { IntroScene3D } from './IntroScene3D';
import { RoleIcon } from '../common/RoleIcon';
import { CuteCharacterVideo } from '../common/CuteCharacterVideo';
import { worldDataMap } from '../../data';
import type { WorldId } from '../../types';

const EASE = [0.22, 1, 0.36, 1] as const;

const SHORT: Record<WorldId, string> = {
  'software-tester': 'QA',
  'laravel-developer': 'DEV',
  'data-scientist': 'DATA',
};

const CLASS_NAME: Record<WorldId, string> = {
  'software-tester': 'The Bug Hunter',
  'laravel-developer': 'The Code Crafter',
  'data-scientist': 'The Data Wizard',
};

const CHARACTER_VIDEOS: Partial<Record<WorldId, string>> = {
  'software-tester': '/assets/characters/qa-cute-anim.json',
  'laravel-developer': '/assets/characters/laravel-cute-anim.webm',
};

export function IntroScreen() {
  const { allCharacters, selectWorld, soundEnabled, toggleSound, theme, toggleTheme, playSfx } = useGame();
  const reducedMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [lockedId, setLockedId] = useState<WorldId | null>(null);
  const touchStartX = useRef<number | null>(null);

  const active = allCharacters[activeIdx];
  const data = worldDataMap[active.id];
  const color = active.color;
  const isDark = theme === 'dark';

  const focus = useCallback(
    (idx: number) => {
      if (lockedId) return;
      const next = (idx + allCharacters.length) % allCharacters.length;
      setActiveIdx((prev) => {
        if (prev !== next) playSfx('hover');
        return next;
      });
    },
    [allCharacters.length, lockedId, playSfx]
  );

  const start = useCallback(
    (id: WorldId) => {
      if (lockedId) return;
      setLockedId(id);
      window.setTimeout(() => selectWorld(id), reducedMotion ? 0 : 650);
    },
    [lockedId, reducedMotion, selectWorld]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'd') focus(activeIdx + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'a') focus(activeIdx - 1);
      else if (e.key === 'Enter') start(allCharacters[activeIdx].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, allCharacters, focus, start]);

  const stats = data.skills.slice(0, 4);

  return (
    <div className="relative w-full min-h-screen bg-[var(--bg-page)] flex flex-col overflow-hidden select-none transition-colors duration-300">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ background: `radial-gradient(70% 60% at 50% 60%, ${color}${isDark ? '33' : '24'}, transparent 70%)` }}
          transition={{ duration: 0.6 }}
        />
        <div className="aurora-blob w-[560px] h-[560px] -top-40 -left-32" style={{ backgroundColor: '#38bdf8' }} />
        <div className="aurora-blob w-[520px] h-[520px] top-1/3 -right-40" style={{ backgroundColor: '#a78bfa', animationDelay: '-7s' }} />
        <div className="aurora-blob w-[480px] h-[480px] -bottom-48 left-1/3" style={{ backgroundColor: '#f43f5e', animationDelay: '-14s' }} />
        <div className="absolute inset-0 bg-subtle-grid" />
        {/* Perspective floor grid */}
        <div
          className="absolute left-1/2 bottom-0 w-[220%] h-[45%] -translate-x-1/2 origin-bottom opacity-35 dark:opacity-40"
          style={{
            transform: 'translateX(-50%) perspective(600px) rotateX(62deg)',
            backgroundImage: `linear-gradient(${color}55 1px, transparent 1px), linear-gradient(90deg, ${color}55 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
            maskImage: 'linear-gradient(to top, #000 10%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to top, #000 10%, transparent 90%)',
            transition: 'background-image 0.6s',
          }}
        />
      </div>

      <div className="pointer-events-none fixed inset-0 opacity-40 dark:opacity-50">
        <WebGLCanvas camera={{ position: [0, 0, 10], fov: 50 }} fallback={null}>
          <IntroScene3D characters={allCharacters} hoveredWorld={active.id} />
        </WebGLCanvas>
      </div>

      {/* Top bar */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl grid place-items-center bg-zinc-900 text-white dark:bg-white dark:text-[#07070a] font-display font-extrabold text-lg rotate-[-6deg]">
            N
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            niki<span className="font-serif-italic text-zinc-500 dark:text-zinc-400 text-xl">.studio</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-widest text-zinc-700 dark:text-zinc-300 bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            Player 1 · Ready
          </span>
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={toggleSound}
            className="p-2.5 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            aria-label={soundEnabled ? 'Mute UI sounds' : 'Enable UI sounds'}
            title={soundEnabled ? 'UI Audio On' : 'UI Audio Muted'}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
        </div>
      </header>

      {/* Title */}
      <motion.div
        className="relative z-20 text-center mt-5 sm:mt-10 px-4 sm:px-5"
        initial={reducedMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.4em] text-zinc-500 mb-2 sm:mb-3">— Portfolio Game · Stage Select —</p>
        <h1 className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[clamp(1.95rem,7vw,5.5rem)] text-zinc-950 dark:text-zinc-50">
          Choose your{' '}
          <motion.span
            className="font-serif-italic normal-case font-normal tracking-normal"
            animate={{ color }}
            transition={{ duration: 0.5 }}
          >
            character
          </motion.span>
        </h1>
      </motion.div>

      {/* Main */}
      <main className="relative z-20 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Single-Card Game Stage */}
        <div className="lg:col-span-7 relative flex flex-col items-center">
          {/* Manual role selector tabs */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] backdrop-blur-md mb-4">
            {allCharacters.map((c, i) => {
              const isSelected = i === activeIdx;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => focus(i)}
                  className={`relative px-3.5 sm:px-4 py-1.5 rounded-full font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    isSelected ? 'text-[#07070a]' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="intro-role-tab"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: c.color }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    <RoleIcon worldId={c.id} size={12} />
                    <span>{SHORT[c.id]}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="relative w-full max-w-[380px] sm:max-w-[440px] flex items-center justify-center gap-3"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const dx = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) > 40) {
                focus(dx < 0 ? activeIdx + 1 : activeIdx - 1);
              }
            }}
          >
            {/* Desktop side prev arrow */}
            <button
              type="button"
              onClick={() => focus(activeIdx - 1)}
              className="hidden sm:grid w-11 h-11 shrink-0 rounded-full place-items-center bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-colors cursor-pointer"
              aria-label="Previous character"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Single Featured Character Card */}
            <div className="relative w-full h-[360px] sm:h-[470px] lg:h-[510px]">
              <AnimatePresence mode="wait">
                {(() => {
                  const char = active;
                  const isLocked = lockedId === char.id;
                  return (
                    <motion.button
                      key={char.id}
                      type="button"
                      aria-label={`Enter ${char.name} world`}
                      onClick={() => start(char.id)}
                      className="relative w-full h-full cursor-pointer focus:outline-none group text-left"
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: -12 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      {/* Background watermark */}
                      <span
                        className="absolute left-1/2 top-4 -translate-x-1/2 font-display font-extrabold leading-none text-[5.5rem] sm:text-[7rem] lg:text-[7.5rem] transition-all duration-500 select-none pointer-events-none"
                        style={{
                          color: 'transparent',
                          WebkitTextStroke: `1px ${char.color}55`,
                        }}
                      >
                        {SHORT[char.id]}
                      </span>

                      {/* P1 cursor */}
                      <motion.div
                        className="absolute -top-1 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: [0, -6, 0] }}
                        transition={{ y: { repeat: Infinity, duration: 1.2 }, opacity: { duration: 0.2 } }}
                      >
                        <span
                          className="px-2.5 py-0.5 rounded-md font-mono text-[10px] sm:text-xs font-bold text-[#07070a]"
                          style={{ backgroundColor: char.color }}
                        >
                          {isLocked ? 'READY!' : 'P1'}
                        </span>
                        <span className="w-0 h-0 border-x-[6px] border-x-transparent border-t-[7px]" style={{ borderTopColor: char.color }} />
                      </motion.div>

                      {/* Platform */}
                      <div className="absolute left-1/2 bottom-14 sm:bottom-16 -translate-x-1/2 w-[82%] aspect-[4/1] z-0">
                        <div
                          className="absolute inset-0 rounded-[50%] transition-all duration-500"
                          style={{
                            background: `radial-gradient(closest-side, ${char.color}90, transparent)`,
                            filter: 'blur(6px)',
                          }}
                        />
                        <div
                          className="absolute inset-[12%] rounded-[50%] border-2 animate-pulse"
                          style={{ borderColor: char.color }}
                        />
                      </div>

                      {/* Character */}
                      {CHARACTER_VIDEOS[char.id] ? (
                        <motion.div
                          className="absolute left-1/2 bottom-[4.4rem] sm:bottom-20 z-10 h-[64%] sm:h-[70%] w-[92%] sm:w-[95%] flex items-end justify-center origin-bottom pointer-events-none overflow-hidden"
                          style={{ x: '-50%' }}
                          animate={{
                            scale: isLocked ? 1.06 : 1.02,
                            filter: `drop-shadow(0 0 28px ${char.color}88)`,
                            y: !reducedMotion ? [0, -6, 0] : 0,
                          }}
                          transition={{
                            scale: { type: 'spring', stiffness: 260, damping: 20 },
                            filter: { duration: 0.4 },
                            y: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' },
                          }}
                        >
                          <CuteCharacterVideo
                            src={CHARACTER_VIDEOS[char.id]}
                            fallbackImage={char.image}
                            alt={char.name}
                            className="h-full max-w-full"
                          />
                        </motion.div>
                      ) : (
                        <motion.img
                          src={char.image}
                          alt={char.name}
                          draggable={false}
                          className="absolute left-1/2 bottom-[4.4rem] sm:bottom-20 z-10 h-[66%] sm:h-[72%] w-auto max-w-[90%] object-contain origin-bottom"
                          style={{ x: '-50%' }}
                          animate={{
                            scale: isLocked ? 1.08 : 1.03,
                            filter: `drop-shadow(0 0 28px ${char.color}88)`,
                            y: !reducedMotion ? [0, -6, 0] : 0,
                          }}
                          transition={{
                            scale: { type: 'spring', stiffness: 260, damping: 20 },
                            filter: { duration: 0.4 },
                            y: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' },
                          }}
                        />
                      )}

                      {/* Name plate */}
                      <div className="absolute inset-x-3 bottom-3 z-20">
                        <div
                          className="flex items-center justify-between gap-2 px-4 py-2.5 sm:py-3 rounded-2xl border backdrop-blur-md transition-colors duration-500"
                          style={{
                            backgroundColor: char.color,
                            borderColor: char.color,
                            color: '#07070a',
                          }}
                        >
                          <span className="font-display font-bold text-sm sm:text-base truncate">{char.name}</span>
                          <span className="font-mono text-[10px] sm:text-xs font-semibold opacity-80 shrink-0">
                            0{activeIdx + 1} / 0{allCharacters.length}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })()}
              </AnimatePresence>
            </div>

            {/* Desktop side next arrow */}
            <button
              type="button"
              onClick={() => focus(activeIdx + 1)}
              className="hidden sm:grid w-11 h-11 shrink-0 rounded-full place-items-center bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-colors cursor-pointer"
              aria-label="Next character"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Mobile + Dot manual navigation */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              type="button"
              onClick={() => focus(activeIdx - 1)}
              className="sm:hidden w-10 h-10 rounded-full grid place-items-center bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
              aria-label="Previous character"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-1.5">
              {allCharacters.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => focus(i)}
                  aria-label={`Show ${c.name}`}
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === activeIdx ? 32 : 10,
                    backgroundColor: i === activeIdx ? c.color : isDark ? 'rgba(255,255,255,0.18)' : 'rgba(9,9,11,0.18)',
                  }}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => focus(activeIdx + 1)}
              className="sm:hidden w-10 h-10 rounded-full grid place-items-center bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
              aria-label="Next character"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Stats panel */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="rounded-[24px] sm:rounded-[28px] surface-card p-5 sm:p-7"
              style={{ ['--spot-color' as string]: color, borderColor: `${color}40` }}
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg font-mono text-[10px] uppercase tracking-widest text-[#07070a] font-bold"
                  style={{ backgroundColor: color }}
                >
                  <RoleIcon worldId={active.id} size={12} />
                  Class · {SHORT[active.id]}
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  LV{' '}
                  <span className="text-zinc-900 dark:text-zinc-100 font-bold">
                    {String(data.projects.length * 10 + data.skills.length).padStart(2, '0')}
                  </span>
                </span>
              </div>

              <p className="font-serif-italic text-2xl mb-1" style={{ color }}>
                {CLASS_NAME[active.id]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 leading-none mb-3">
                {active.name}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">{data.heroTagline}</p>

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 mb-3">Power stats</p>
              <div className="space-y-3 mb-6">
                {stats.map((s, i) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-zinc-700 dark:text-zinc-300 font-medium">{s.name}</span>
                      <span className="font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">{s.level}</span>
                    </div>
                    <div className="h-2 rounded-sm bg-black/[0.06] dark:bg-white/[0.06] overflow-hidden flex gap-[2px]">
                      {Array.from({ length: 20 }).map((_, seg) => {
                        const on = seg < Math.round(s.level / 5);
                        return (
                          <motion.span
                            key={seg}
                            className="flex-1 h-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: on ? 1 : 0.14 }}
                            transition={{ delay: 0.1 + i * 0.06 + seg * 0.015 }}
                            style={{ backgroundColor: on ? color : isDark ? '#ffffff' : '#09090b' }}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                {[
                  { k: 'Quests', v: data.projects.length },
                  { k: 'Gear', v: data.toolsOrTech.length },
                  { k: 'Badges', v: data.certifications.length },
                ].map((m) => (
                  <div
                    key={m.k}
                    className="rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06] py-2.5"
                  >
                    <p className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100">{m.v}</p>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">{m.k}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => start(active.id)}
                className="btn-glow w-full inline-flex items-center justify-center gap-2 py-4 rounded-2xl font-display text-base font-extrabold uppercase tracking-wider text-[#07070a] cursor-pointer"
                style={{ backgroundColor: color, boxShadow: `0 18px 50px -16px ${color}` }}
              >
                <Play size={18} fill="currentColor" />
                {lockedId ? 'Loading world…' : 'Start game'}
              </button>
              <p className="hidden sm:block text-center font-mono text-[10px] uppercase tracking-widest text-zinc-500 mt-3">
                ← → choose · Enter start
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 pb-5 flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-xs text-zinc-500">
        <span>QA Engineering · Full-Stack Laravel · Data Science</span>
        <span className="font-mono animate-pulse">Insert coin to continue ▮</span>
      </footer>
    </div>
  );
}
