import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { Character } from '../../types';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  character: Character;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onHover?: (hovered: boolean) => void;
}

export function CharacterCard({ character, index, isSelected, onSelect, onHover }: Props) {
  const { playSfx } = useGame();
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className="relative group cursor-pointer focus:outline-none"
      initial={{ opacity: 0, y: 40 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isSelected ? 1.07 : 1,
      }}
      transition={{ delay: 0.2 + index * 0.12, duration: 0.55, type: 'spring' }}
      whileHover={reducedMotion ? undefined : { y: -10, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      onMouseEnter={() => {
        playSfx('hover');
        onHover?.(true);
      }}
      onMouseLeave={() => onHover?.(false)}
      onClick={() => {
        playSfx('select');
        onSelect();
      }}
    >
      {/* Dynamic aura glow */}
      <div
        className="absolute -inset-1 rounded-2xl opacity-20 group-hover:opacity-75 transition-opacity duration-500 blur-xl"
        style={{ backgroundColor: character.color }}
      />

      {/* Selection burst pulse */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0.9, opacity: 1 }}
          animate={{ scale: 1.18, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute -inset-2 rounded-2xl border-2 pointer-events-none"
          style={{ borderColor: character.color }}
        />
      )}

      {/* Card body */}
      <div
        className="relative rounded-2xl overflow-hidden border-2 transition-all duration-300 backdrop-blur-md"
        style={{
          backgroundColor: `${character.bgColor}e8`,
          borderColor: isSelected ? character.color : `${character.color}55`,
          boxShadow: isSelected
            ? `0 0 36px ${character.color}66`
            : `0 10px 30px rgba(0,0,0,0.6)`,
        }}
      >
        {/* Top world tag */}
        <div
          className="px-4 py-2 flex items-center justify-between border-b text-[10px] font-bold tracking-widest uppercase"
          style={{
            borderColor: `${character.color}30`,
            backgroundColor: `${character.color}12`,
            color: character.color,
            fontFamily: character.fontFamily,
          }}
        >
          <span>PLAYER 0{index + 1}</span>
          <span className="flex items-center gap-1">
            <Sparkles size={11} /> READY
          </span>
        </div>

        {/* Character 2.5D showcase stage */}
        <div className="relative h-48 sm:h-52 flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-30 group-hover:opacity-55 transition-opacity"
            style={{
              background: `radial-gradient(circle at 50% 72%, ${character.color}55, transparent 68%)`,
            }}
          />
          {/* Retro floor pedestal shadow */}
          <div
            className="absolute bottom-5 w-28 h-5 rounded-full blur-sm opacity-60 group-hover:scale-110 transition-transform"
            style={{ backgroundColor: character.color }}
          />
          <motion.img
            src={character.image}
            alt={character.name}
            className="relative z-10 h-40 sm:h-44 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.8)]"
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, -7, 0],
                  }
            }
            transition={{ duration: 2.8 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Character details */}
        <div className="p-5 text-center border-t" style={{ borderColor: `${character.color}22` }}>
          <h3
            className="text-base sm:text-lg font-bold tracking-wider mb-1"
            style={{ color: character.color, fontFamily: character.fontFamily }}
          >
            {character.name}
          </h3>
          <p className="text-xs font-semibold text-white/85 tracking-wide mb-1">
            {character.title}
          </p>
          <p className="text-[11px] text-white/55 mb-4">
            {character.skillCategory}
          </p>

          <div
            className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase border transition-all group-hover:brightness-125"
            style={{
              borderColor: `${character.color}80`,
              color: '#000',
              backgroundColor: character.color,
            }}
          >
            <span>ENTER {character.worldName}</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
