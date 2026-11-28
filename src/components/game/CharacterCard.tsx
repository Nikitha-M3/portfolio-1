import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Character } from '../../types';
import { useGame } from '../../hooks/useGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { RoleIcon } from '../common/RoleIcon';
import { worldDataMap } from '../../data';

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
  const data = worldDataMap[character.id];
  const topSkills = data.skills.slice(0, 4).map((s) => s.name);
  const c = character.color;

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
      className="group relative text-left rounded-[28px] surface-card p-6 sm:p-7 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 flex flex-col justify-between overflow-hidden min-h-[400px]"
      style={
        {
          '--spot-color': c,
          borderColor: isSelected ? `${c}88` : undefined,
        } as CSSProperties
      }
      initial={reducedMotion ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 + index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? undefined : { y: -8 }}
      onMouseEnter={() => {
        playSfx('hover');
        onHover?.(true);
      }}
      onMouseLeave={() => onHover?.(false)}
      onClick={onSelect}
    >
      {/* Accent wash rising from the bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(to top, ${c}26, transparent 65%)` }}
      />
      {/* Giant outlined index */}
      <span
        className="pointer-events-none absolute -right-3 -top-6 font-display font-extrabold text-[9rem] leading-none text-outline select-none transition-all duration-500 group-hover:-translate-x-2 group-hover:translate-y-2"
        style={{ WebkitTextStroke: `1px ${c}40` }}
      >
        0{index + 1}
      </span>

      <div className="relative">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
          style={{ backgroundColor: c, color: '#07070a', boxShadow: `0 10px 30px -8px ${c}90` }}
        >
          <RoleIcon worldId={character.id} size={22} />
        </div>

        <p className="font-mono text-[11px] tracking-[0.2em] uppercase mb-2" style={{ color: c }}>
          {character.worldName}
        </p>
        <h3 className="font-display text-3xl font-bold text-zinc-50 mb-3 leading-tight">
          {character.name.split(' ').slice(0, -1).join(' ')}{' '}
          <span className="font-serif-italic font-normal">{character.name.split(' ').slice(-1)}</span>
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">{data.heroTagline}</p>

        <div className="flex flex-wrap gap-1.5 mb-8">
          {topSkills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.05] text-zinc-300 border border-white/[0.08] group-hover:border-white/15 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-200 group-hover:text-white transition-colors">
          Enter world
        </span>
        <span
          className="relative w-11 h-11 rounded-full flex items-center justify-center border border-white/15 text-zinc-200 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:text-[#07070a]"
          style={{ backgroundColor: 'transparent' }}
        >
          <span
            className="absolute w-11 h-11 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500"
            style={{ backgroundColor: c }}
          />
          <ArrowUpRight size={18} className="relative" />
        </span>
      </div>
    </motion.div>
  );
}
