import { createContext, useContext } from 'react';
import type { WorldId, GameState, WorldData, Section, Character, Achievement } from '../types';
import type { SfxType } from '../hooks/useAudio';

export interface GameContextType {
  gameState: GameState;
  setGameState: (state: GameState) => void;
  selectedWorld: WorldId | null;
  selectWorld: (world: WorldId) => void;
  isTransitioning: boolean;
  transitionTarget: WorldId | null;
  currentSection: string;
  setCurrentSection: (section: string) => void;
  worldData: WorldData | null;
  sections: Section[];
  character: Character | null;
  allCharacters: Character[];
  soundEnabled: boolean;
  toggleSound: () => void;
  bgmEnabled: boolean;
  toggleBgm: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  playSfx: (sfx: SfxType) => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  goHome: () => void;
  xp: number;
  addXp: (amount: number) => void;
  unlockedAchievements: string[];
  recentAchievement: Achievement | null;
  unlockAchievement: (id: string) => void;
  dismissAchievement: () => void;
  visitedWorlds: WorldId[];
}

export const GameContext = createContext<GameContextType | null>(null);

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
