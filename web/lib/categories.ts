import type { NightlifeCategory } from './types';

export interface CategoryDef {
  id: NightlifeCategory;
  label: string;
  emoji: string;
  placesTypes: string[];    // Google Places types
  placesKeyword?: string;   // Optional keyword narrowing
}

export const CATEGORIES: CategoryDef[] = [
  { id: 'bars',       label: 'Bars',        emoji: '🍸', placesTypes: ['bar'] },
  { id: 'clubs',      label: 'Clubs',       emoji: '🎧', placesTypes: ['night_club'] },
  { id: 'late-eats',  label: 'Late Eats',   emoji: '🌮', placesTypes: ['restaurant'], placesKeyword: 'late night' },
  { id: 'live-music', label: 'Live Music',  emoji: '🎸', placesTypes: ['night_club', 'bar'], placesKeyword: 'live music' }
];

export function getCategoryById(id: NightlifeCategory): CategoryDef {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
