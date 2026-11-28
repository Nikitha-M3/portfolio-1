import { useState, useCallback, useEffect, type ReactNode } from 'react';
import type { WorldId, GameState, Achievement } from '../types';
import { worldDataMap, worldSectionsMap, characters } from '../data';
import { ACHIEVEMENTS_CATALOG } from '../data/achievements';
import { useAudio } from './useAudio';
import { GameContext } from './gameContext';

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [selectedWorld, setSelectedWorld] = useState<WorldId | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<WorldId | null>(null);
  const [currentSection, setCurrentSection] = useState('hero');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('niki-sound');
    return saved === null ? true : saved === 'true';
  });
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('niki-bgm');
    return saved === null ? true : saved === 'true';
  });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('niki-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [xp, setXp] = useState(0);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);
  const [recentAchievement, setRecentAchievement] = useState<Achievement | null>(null);
  const [visitedWorlds, setVisitedWorlds] = useState<WorldId[]>([]);

  const audioMode = gameState === 'playing' && selectedWorld ? selectedWorld : 'intro';
  const { playSfx, unlockAudio } = useAudio(soundEnabled, bgmEnabled, audioMode);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const addXp = useCallback((amount: number) => {
    setXp((prev) => prev + amount);
  }, []);

  const unlockAchievement = useCallback(
    (id: string) => {
      setUnlockedAchievements((prev) => {
        if (prev.includes(id)) return prev;
        const found = ACHIEVEMENTS_CATALOG.find((a) => a.id === id);
        if (found) {
          setRecentAchievement(found);
          setXp((curr) => curr + found.xp);
          playSfx('unlock');
        }
        return [...prev, id];
      });
    },
    [playSfx]
  );

  const dismissAchievement = useCallback(() => {
    setRecentAchievement(null);
  }, []);

  useEffect(() => {
    if (!recentAchievement) return;
    const t = window.setTimeout(() => setRecentAchievement(null), 3200);
    return () => window.clearTimeout(t);
  }, [recentAchievement]);

  const selectWorld = useCallback(
    (world: WorldId) => {
      if (world === selectedWorld && gameState === 'playing') return;
      unlockAudio();
      playSfx('transition');
      setTransitionTarget(world);
      setIsTransitioning(true);

      window.setTimeout(() => {
        setSelectedWorld(world);
        setCurrentSection('hero');
        setGameState('playing');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

        setVisitedWorlds((prev) => {
          const next = prev.includes(world) ? prev : [...prev, world];
          if (next.length === 1) {
            unlockAchievement('world-traveler');
          } else if (next.length >= 3) {
            unlockAchievement('multiverse-explorer');
          }
          return next;
        });

        window.setTimeout(() => {
          setIsTransitioning(false);
          setTransitionTarget(null);
        }, 180);
      }, 180);
    },
    [selectedWorld, gameState, playSfx, unlockAudio, unlockAchievement]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    root.style.colorScheme = theme;
    window.localStorage.setItem('niki-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    playSfx('select');
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [playSfx]);

  useEffect(() => {
    window.localStorage.setItem('niki-sound', String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    window.localStorage.setItem('niki-bgm', String(bgmEnabled));
  }, [bgmEnabled]);

  const toggleSound = useCallback(() => {
    unlockAudio();
    setSoundEnabled((prev) => !prev);
  }, [unlockAudio]);

  const toggleBgm = useCallback(() => {
    unlockAudio();
    playSfx('select');
    setBgmEnabled((prev) => !prev);
  }, [unlockAudio, playSfx]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  }, []);

  const goHome = useCallback(() => {
    unlockAudio();
    playSfx('transition');
    setIsTransitioning(true);
    setTransitionTarget(null);
    window.setTimeout(() => {
      setGameState('intro');
      setSelectedWorld(null);
      setCurrentSection('hero');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 150);
    }, 160);
  }, [playSfx]);

  const worldData = selectedWorld ? worldDataMap[selectedWorld] : null;
  const sections = selectedWorld ? worldSectionsMap[selectedWorld] : [];
  const character = worldData?.character ?? null;

  return (
    <GameContext.Provider
      value={{
        gameState,
        setGameState,
        selectedWorld,
        selectWorld,
        isTransitioning,
        transitionTarget,
        currentSection,
        setCurrentSection,
        worldData,
        sections,
        character,
        allCharacters: characters,
        soundEnabled,
        toggleSound,
        bgmEnabled,
        toggleBgm,
        theme,
        toggleTheme,
        playSfx,
        isFullscreen,
        toggleFullscreen,
        goHome,
        xp,
        addXp,
        unlockedAchievements,
        recentAchievement,
        unlockAchievement,
        dismissAchievement,
        visitedWorlds,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
