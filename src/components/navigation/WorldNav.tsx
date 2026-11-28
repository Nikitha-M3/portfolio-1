import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useGame } from '../../hooks/useGame';

interface WorldNavProps {
  showMobileNav: boolean;
  onCloseMobileNav: () => void;
}

export function WorldNav({ showMobileNav, onCloseMobileNav }: WorldNavProps) {
  const { character, selectedWorld, sections, currentSection, setCurrentSection, playSfx } = useGame();

  if (!character || !selectedWorld) return null;

  const navigateTo = (id: string) => {
    playSfx('select');
    setCurrentSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    onCloseMobileNav();
  };

  return (
    <AnimatePresence>
      {showMobileNav && (
        <motion.div
          className="fixed inset-0 z-40 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/40 dark:bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobileNav}
          />
          <motion.div
            className="absolute top-20 left-3 right-3 sm:left-6 sm:right-6 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl border border-black/[0.08] dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c11]/95 backdrop-blur-2xl px-4 py-4 shadow-2xl"
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p className="px-3 pb-2 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              {character.worldName} · Sections
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {sections.map((section) => {
                const active = currentSection === section.id;
                return (
                  <button
                    key={section.id}
                    className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-left text-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-black/[0.07] dark:bg-white/[0.08] text-zinc-950 dark:text-white font-medium'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                    }`}
                    onClick={() => navigateTo(section.id)}
                  >
                    <span>{section.label}</span>
                    {active && <ChevronRight size={14} style={{ color: character.color }} />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
