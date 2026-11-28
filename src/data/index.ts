import { softwareTesterData, softwareTesterSections } from './softwareTester';
import { laravelDeveloperData, laravelDeveloperSections } from './laravelDeveloper';
import { dataScientistData, dataScientistSections } from './dataScientist';
import type { WorldId, WorldData, Section, Character } from '../types';

export const worldDataMap: Record<WorldId, WorldData> = {
  'software-tester': softwareTesterData,
  'laravel-developer': laravelDeveloperData,
  'data-scientist': dataScientistData,
};

export const worldSectionsMap: Record<WorldId, Section[]> = {
  'software-tester': softwareTesterSections,
  'laravel-developer': laravelDeveloperSections,
  'data-scientist': dataScientistSections,
};

export const characters: Character[] = [
  softwareTesterData.character,
  laravelDeveloperData.character,
  dataScientistData.character,
];

export { softwareTesterData, laravelDeveloperData, dataScientistData };
export { softwareTesterSections, laravelDeveloperSections, dataScientistSections };
