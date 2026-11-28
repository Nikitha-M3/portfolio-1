import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WebGLCanvas } from '../common/WebGLCanvas';
import { CuteCharacterVideo } from '../common/CuteCharacterVideo';

const EASE = [0.22, 1, 0.36, 1] as const;

interface HeroAction {
  label: string;
  target: string;
}

interface WorldHeroProps {
  accent: string;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  scene: ReactNode;
  image?: string;
  animatedVideo?: string;
  primary: HeroAction;
  secondary: HeroAction;
  marqueeItems: string[];
  stats: { label: string; value: string }[];
  onEnter: () => void;
}

export function WorldHero({
  accent,
  eyebrow,
  title,
  tagline,
  description,
  scene,
  image,
  animatedVideo,
  primary,
  secondary,
  marqueeItems,
  stats,
  onEnter,
}: WorldHeroProps) {
  const { playSfx } = useGame();
  const reducedMotion = useReducedMotion();

  const words = title.split(' ');
  const head = words.slice(0, -1).join(' ');
  const tail = words[words.length - 1];
  const loop = [...marqueeItems, ...marqueeItems];

  const go = (id: string) => {
    playSfx('select');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const reveal = (delay: number) =>
    reducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay, ease: EASE },
      };

  return (
    <>
      {/* Ambient aurora */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="aurora-blob w-[620px] h-[620px] -top-60 left-1/2 -translate-x-1/2" style={{ backgroundColor: accent, opacity: 0.22 }} />
        <div
          className="aurora-blob w-[420px] h-[420px] top-1/2 -right-40"
          style={{ backgroundColor: accent, opacity: 0.12, animationDelay: '-9s' }}
        />
      </div>

      <motion.section
        id="hero"
        onViewportEnter={onEnter}
        className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-subtle-grid" />
        <div className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-80">
          <WebGLCanvas camera={{ position: [0, 0, 8.5], fov: 50 }} fallback={null}>
            {scene}
          </WebGLCanvas>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full flex-1 flex flex-col lg:flex-row items-center py-6 sm:py-10 gap-6">
          <div className="w-full lg:flex-1 min-w-0 flex flex-col">
            <motion.div
              {...reveal(0)}
              className="inline-flex self-start items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] backdrop-blur-md text-xs text-zinc-700 dark:text-zinc-300 mb-8"
            >
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#07070a]" style={{ backgroundColor: accent }}>
                Track
              </span>
              <span className="font-mono">{eyebrow}</span>
            </motion.div>

            <motion.h1
              {...reveal(0.08)}
              className="font-display font-bold text-zinc-950 dark:text-zinc-50 leading-[0.9] tracking-[-0.05em] text-[clamp(2.4rem,9vw,8.5rem)] mb-6 sm:mb-8"
            >
              {head && <span className="block">{head}</span>}
              <span className="block font-serif-italic font-normal tracking-[-0.02em]" style={{ color: accent }}>
                {tail}
                <span className="text-zinc-950 dark:text-zinc-50 font-display font-bold not-italic">.</span>
              </span>
            </motion.h1>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-end">
              <motion.div {...reveal(0.16)} className="xl:col-span-7">
                <p className="text-xl sm:text-2xl text-zinc-900 dark:text-zinc-100 font-display font-medium leading-snug mb-4 max-w-xl">
                  {tagline}
                </p>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg mb-8">{description}</p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => go(primary.target)}
                    className="btn-glow group inline-flex items-center gap-2 pl-6 pr-2 py-2 rounded-full text-sm font-semibold text-[#07070a] cursor-pointer"
                    style={{ backgroundColor: accent, boxShadow: `0 14px 40px -12px ${accent}` }}
                  >
                    {primary.label}
                    <span className="w-8 h-8 rounded-full bg-[#07070a] grid place-items-center transition-transform group-hover:rotate-45" style={{ color: accent }}>
                      <ArrowUpRight size={16} />
                    </span>
                  </button>
                  <button
                    onClick={() => go(secondary.target)}
                    className="px-6 py-3 rounded-full text-sm font-medium text-zinc-800 dark:text-zinc-100 bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.1] dark:border-white/[0.1] hover:bg-black/[0.08] dark:hover:bg-white/[0.08] hover:border-black/20 dark:hover:border-white/20 backdrop-blur-md transition-colors cursor-pointer"
                  >
                    {secondary.label}
                  </button>
                </div>
              </motion.div>

              <motion.div {...reveal(0.24)} className="xl:col-span-5 grid grid-cols-3 gap-2 sm:gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl surface-card p-3 sm:p-5" style={{ ['--spot-color' as string]: accent }}>
                    <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-zinc-500 mb-1.5 sm:mb-2 truncate">{s.label}</p>
                    <p className="font-display text-sm sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100 leading-tight">{s.value}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {(image || animatedVideo) && (
            <motion.div
              {...reveal(0.2)}
              className="flex relative shrink-0 w-full max-w-[260px] sm:max-w-[320px] lg:max-w-none lg:w-[34%] h-[230px] sm:h-[300px] lg:h-[min(72vh,640px)] items-end justify-center mx-auto lg:mx-0"
            >
              <div
                className="absolute bottom-0 w-[90%] aspect-[4/1] rounded-[50%] blur-md"
                style={{ background: `radial-gradient(closest-side, ${accent}99, transparent)` }}
              />
              <div className="absolute bottom-[3%] w-[70%] aspect-[4/1] rounded-[50%] border-2 animate-pulse" style={{ borderColor: accent }} />
              {animatedVideo ? (
                <motion.div
                  className="relative h-[95%] w-full flex items-end justify-center mb-[4%]"
                  style={{ filter: `drop-shadow(0 0 40px ${accent}66)` }}
                  animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                >
                  <CuteCharacterVideo src={animatedVideo} fallbackImage={image} alt={title} className="h-full" />
                </motion.div>
              ) : (
                <motion.img
                  src={image}
                  alt={title}
                  draggable={false}
                  className="relative h-[95%] w-auto object-contain mb-[4%]"
                  style={{ filter: `drop-shadow(0 0 40px ${accent}66)` }}
                  animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                />
              )}
            </motion.div>
          )}
        </div>

        {/* Marquee + scroll cue */}
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <button
              onClick={() => go('about')}
              className="flex flex-col items-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors cursor-pointer"
              aria-label="Scroll to about"
            >
              Scroll
              <span className="w-8 h-12 rounded-full border border-black/15 dark:border-white/15 grid place-items-start justify-center pt-2">
                <ArrowDown size={12} className="animate-bounce" style={{ color: accent }} />
              </span>
            </button>
          </div>
          <div className="border-y border-black/[0.06] dark:border-white/[0.06] bg-black/[0.02] dark:bg-white/[0.015] backdrop-blur-sm py-3 sm:py-4 marquee-mask overflow-hidden">
            <div className="flex w-max animate-marquee gap-6 sm:gap-10">
              {loop.map((item, i) => (
                <span key={`${item}-${i}`} className="flex items-center gap-6 sm:gap-10 font-display text-lg sm:text-2xl md:text-3xl font-semibold whitespace-nowrap">
                  <span className={i % 2 ? 'text-outline' : 'text-zinc-800 dark:text-zinc-200'}>{item}</span>
                  <span style={{ color: accent }}>✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
