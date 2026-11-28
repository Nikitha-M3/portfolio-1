import type { Achievement } from '../types';

export const ACHIEVEMENTS_CATALOG: Achievement[] = [
  {
    id: 'world-traveler',
    title: 'Portal Jumper',
    description: 'Entered your first Skillverse world.',
    xp: 100,
    world: 'all',
  },
  {
    id: 'multiverse-explorer',
    title: 'Multiverse Explorer',
    description: 'Visited all three character worlds.',
    xp: 300,
    world: 'all',
  },
  {
    id: 'bug-hunter',
    title: 'Bug Neutralizer',
    description: 'Ran a diagnostic scan or completed a QA mission.',
    xp: 150,
    world: 'software-tester',
  },
  {
    id: 'kingdom-builder',
    title: 'Ability Master',
    description: 'Unlocked a Laravel Kingdom ability or inspected a Kingdom.',
    xp: 150,
    world: 'laravel-developer',
  },
  {
    id: 'insight-seeker',
    title: 'Signal Analyst',
    description: 'Inspected Data Universe research telemetry.',
    xp: 150,
    world: 'data-scientist',
  },
  {
    id: 'comms-active',
    title: 'Signal Dispatched',
    description: 'Sent a message through a world contact console.',
    xp: 200,
    world: 'all',
  },
];
