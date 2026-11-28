import type { WorldId } from '../types';

export interface WorldTheme {
  id: WorldId;
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  surface: string;
  border: string;
  textMuted: string;
  fontHeading: string;
  fontBody: string;
  cameraPosition: [number, number, number];
  cameraFov: number;
  fogColor: string;
  hudTag: string;
}

export const worldThemes: Record<WorldId, WorldTheme> = {
  'software-tester': {
    id: 'software-tester',
    primary: '#00f0ff',
    secondary: '#0a84ff',
    accent: '#ff007f',
    bg: '#050a14',
    surface: 'rgba(8, 20, 38, 0.78)',
    border: 'rgba(0, 240, 255, 0.28)',
    textMuted: '#94a3b8',
    fontHeading: 'var(--font-orbitron)',
    fontBody: 'var(--font-inter)',
    cameraPosition: [0, 2.2, 8.5],
    cameraFov: 52,
    fogColor: '#050a14',
    hudTag: 'QA-GRID // NODE-01',
  },
  'laravel-developer': {
    id: 'laravel-developer',
    primary: '#ff6b35',
    secondary: '#8b1a1a',
    accent: '#ffd700',
    bg: '#1a0707',
    surface: 'rgba(48, 12, 14, 0.85)',
    border: 'rgba(255, 215, 0, 0.35)',
    textMuted: '#f5d0a9',
    fontHeading: 'var(--font-retro)',
    fontBody: 'var(--font-inter)',
    cameraPosition: [0, 2.5, 9.5],
    cameraFov: 48,
    fogColor: '#1a0707',
    hudTag: 'WORLD 2-1 // CITADEL',
  },
  'data-scientist': {
    id: 'data-scientist',
    primary: '#a855f7',
    secondary: '#22d3ee',
    accent: '#39ff14',
    bg: '#070012',
    surface: 'rgba(18, 6, 36, 0.78)',
    border: 'rgba(168, 85, 247, 0.32)',
    textMuted: '#cbd5e1',
    fontHeading: 'var(--font-orbitron)',
    fontBody: 'var(--font-inter)',
    cameraPosition: [0, 1.8, 9],
    cameraFov: 54,
    fogColor: '#070012',
    hudTag: 'AI-CORE // SECTOR-03',
  },
};
