import { en, type TranslationDictionary } from './en';
import { fr } from './fr';
import type { Direction, LanguageCode } from '../types';

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en,
  fr,
};

/**
 * Prepared architecture for future Arabic ('ar') RTL support.
 */
export function getLanguageDirection(_lang: LanguageCode): Direction {
  return 'ltr';
}
