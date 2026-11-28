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

  // Distinct desktop navigation presentation per world!
  return (
    <>
      <motion.nav
        aria-label="World Section Navigation"
        className="fixed left-3 lg:left-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-2"
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: 'spring' }}
      >
        {sections.map((section, i) => {
          const active = currentSection === section.id;

          if (selectedWorld === 'software-tester') {
            // Cyber Reticle / Tactical Scanner Nav
            return (
              <motion.button
                key={section.id}
                onClick={() => navigateTo(section.id)}
                onMouseEnter={() => playSfx('hover')}
                whileHover={{ x: 6 }}
                className="group relative flex items-center"
              >
                <div
                  className="w-9 h-8 flex items-center justify-center text-[11px] font-mono font-bold transition-all duration-300 border"
                  style={{
                    clipPath: 'polygon(18% 0%, 100% 0%, 100% 78%, 82% 100%, 0% 100%, 0% 22%)',
                    backgroundColor: active ? 'rgba(0, 240, 255, 0.22)' : 'rgba(5, 10, 20, 0.85)',
                    borderColor: active ? '#00f0ff' : 'rgba(0, 240, 255, 0.22)',
                    color: active ? '#00f0ff' : 'rgba(148, 163, 184, 0.7)',
                    boxShadow: active ? '0 0 14px rgba(0, 240, 255, 0.45)' : 'none',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <span
                  className="absolute left-11 px-2.5 py-1 text-[11px] font-mono tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border"
                  style={{
                    backgroundColor: 'rgba(5, 10, 20, 0.95)',
                    borderColor: '#00f0ff66',
                    color: '#00f0ff',
                  }}
                >
                  [{section.label.toUpperCase()}]
                </span>
              </motion.button>
            );
          }

          if (selectedWorld === 'laravel-developer') {
            // Retro Mario World Map Stage Markers
            return (
              <motion.button
                key={section.id}
                onClick={() => navigateTo(section.id)}
                onMouseEnter={() => playSfx('hover')}
                whileHover={{ scale: 1.12 }}
                className="group relative flex items-center"
              >
                <div
                  className="w-9 h-9 rounded-md flex items-center justify-center text-[10px] font-bold transition-all duration-200 border-2"
                  style={{
                    fontFamily: 'var(--font-retro)',
                    backgroundColor: active ? '#ffd700' : '#3a1212',
                    borderColor: active ? '#fff8e7' : '#ff6b35',
                    color: active ? '#1a0707' : '#ffd700',
                    boxShadow: active ? '0 0 16px rgba(255, 215, 0, 0.65)' : '0 3px 0 #000',
                  }}
                >
                  {i + 1}
                </div>
                <span
                  className="absolute left-11 px-3 py-1.5 rounded border-2 text-[9px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    fontFamily: 'var(--font-retro)',
                    backgroundColor: '#2a0c0c',
                    borderColor: '#ffd700',
                    color: '#ffd700',
                  }}
                >
                  W2-{i + 1} {section.label}
                </span>
              </motion.button>
            );
          }

          // Data Scientist — Orbital Constellation Nodes
          return (
            <motion.button
              key={section.id}
              onClick={() => navigateTo(section.id)}
              onMouseEnter={() => playSfx('hover')}
              whileHover={{ x: 5 }}
              className="group relative flex items-center"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 border"
                style={{
                  fontFamily: 'var(--font-orbitron)',
                  backgroundColor: active ? 'rgba(168, 85, 247, 0.3)' : 'rgba(7, 0, 18, 0.85)',
                  borderColor: active ? '#39ff14' : 'rgba(168, 85, 247, 0.35)',
                  color: active ? '#39ff14' : '#c084fc',
                  boxShadow: active ? '0 0 14px rgba(57, 255, 20, 0.5)' : 'none',
                }}
              >
                {i + 1}
              </div>
              <span
                className="absolute left-10 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border"
                style={{
                  fontFamily: 'var(--font-orbitron)',
                  backgroundColor: 'rgba(12, 4, 28, 0.95)',
                  borderColor: '#a855f766',
                  color: '#22d3ee',
                }}
              >
                {section.label}
              </span>
            </motion.button>
          );
        })}
      </motion.nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {showMobileNav && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onCloseMobileNav} />
            <motion.div
              className="relative z-10 w-full max-w-xs rounded-2xl p-5 border max-h-[82vh] overflow-y-auto"
              style={{
                backgroundColor: `${character.bgColor}f5`,
                borderColor: `${character.color}50`,
              }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <h3
                className="text-xs font-bold tracking-wider mb-4 uppercase"
                style={{ color: character.color, fontFamily: character.fontFamily }}
              >
                {character.worldName} // MAP
              </h3>
              <div className="space-y-1">
                {sections.map((section, i) => {
                  const active = currentSection === section.id;
                  return (
                    <button
                      key={section.id}
                      className="w-full flex items-center gap-3 py-2.5 px-3 rounded-lg text-left transition-colors hover:bg-white/10"
                      onClick={() => navigateTo(section.id)}
                      style={{
                        backgroundColor: active ? `${character.color}1f` : 'transparent',
                        color: active ? character.color : 'rgba(255,255,255,0.75)',
                      }}
                    >
                      <span className="text-xs font-bold w-6">{i + 1}.</span>
                      <span className="text-sm flex-1">{section.label}</span>
                      {active && <ChevronRight size={14} style={{ color: character.color }} />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
