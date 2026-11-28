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
    primary: '#38bdf8',
    secondary: '#0ea5e9',
    accent: '#7dd3fc',
    bg: '#09090b',
    surface: 'rgba(18, 18, 22, 0.78)',
    border: 'rgba(255, 255, 255, 0.08)',
    textMuted: '#a1a1aa',
    fontHeading: 'var(--font-display)',
    fontBody: 'var(--font-sans)',
    cameraPosition: [0, 1.5, 8],
    cameraFov: 50,
    fogColor: '#09090b',
    hudTag: 'QA Engineering',
  },
  'laravel-developer': {
    id: 'laravel-developer',
    primary: '#f43f5e',
    secondary: '#e11d48',
    accent: '#fda4af',
    bg: '#09090b',
    surface: 'rgba(18, 18, 22, 0.78)',
    border: 'rgba(255, 255, 255, 0.08)',
    textMuted: '#a1a1aa',
    fontHeading: 'var(--font-display)',
    fontBody: 'var(--font-sans)',
    cameraPosition: [0, 1.5, 8],
    cameraFov: 50,
    fogColor: '#09090b',
    hudTag: 'Full-Stack Laravel',
  },
  'data-scientist': {
    id: 'data-scientist',
    primary: '#a78bfa',
    secondary: '#8b5cf6',
    accent: '#c4b5fd',
    bg: '#09090b',
    surface: 'rgba(18, 18, 22, 0.78)',
    border: 'rgba(255, 255, 255, 0.08)',
    textMuted: '#a1a1aa',
    fontHeading: 'var(--font-display)',
    fontBody: 'var(--font-sans)',
    cameraPosition: [0, 1.5, 8],
    cameraFov: 50,
    fogColor: '#09090b',
    hudTag: 'Data Science & ML',
  },
};
